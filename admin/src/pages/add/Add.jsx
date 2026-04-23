import React, { useState } from 'react'
import "./Add.css"
import { assets } from '../../assets/assets'
import axios from "axios"
import { toast } from 'react-toastify'

const Add = ({url}) => {
  
  const [image,setimage] = useState(null);
  const [data,setdata] = useState({
    name: "",
    description: "",
    category: "Salad",
    price:""
  })

  const onchangehandler = (event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setdata(data=>({...data,[name]:value}))
  }

  const onsubmithandler =  async(event)=>{
    event.preventDefault();
    const formdata = new FormData();
    formdata.append("name",data.name);
    formdata.append("description",data.description);
    formdata.append("price",Number(data.price));
    formdata.append("category",data.category);
    formdata.append("image",image);
    const response =  await axios.post(`${url}/api/food/add`,formdata);
    if (response.data.success) {
      setdata({
        name: "",
        description: "",
        category: "Salad",
        price:""
      })
      setimage(false);
      toast.success(response.data.message)
    } 
    else{
      toast.error(response.data.message);
    }
  }

  return (
    <div className='add'>
      <form className="flex-col" onSubmit={onsubmithandler}>
        <div className="add_img flex-col">
            <p>Upload image</p>
            <label htmlFor="image" >
                <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
            </label>
            <input type="file" id='image' onChange={(e)=>setimage(e.target.files[0])} hidden required />
        </div>
        <div className="add_name flex-col">
            <p>Product name</p>
            <input type="text" name='name' placeholder='Type here' onChange={onchangehandler} value={data.name} />
        </div>
        <div className="add_description flex-col">
            <p>Produt description</p>
            <textarea name="description" placeholder='Write content here' rows={6} onChange={onchangehandler} value={data.description} ></textarea>
        </div>
        <div className="add_category_price">
            <div className="add-category flex-col">
                <p>Product category</p>
                <select name="category" onChange={onchangehandler} value={data.category} >
                    <option value="Salad">Salad</option>
                    <option value="Pasta">Pasta</option>
                    <option value="Noodles">Noodles</option>
                    <option value="Pure veg">Pure veg</option>
                    <option value="Cake">Cake</option>
                    <option value="Rolls">Rolls</option>
                    <option value="Deserts">Deserts</option>
                </select>
            </div>
            <div className="add_price flex-col">
                <p>Price</p>
                <input type="number" name='price' placeholder='$20' onChange={onchangehandler} value={data.price} />
            </div>
        </div>
        <button> ADD</button>
      </form>
    </div>
  )
}
export default Add
