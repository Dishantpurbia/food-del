import React, { useEffect, useState } from 'react'
import "./List.css"
import axios from 'axios'
import {toast} from "react-toastify"

const List = ({url}) => {

  const [list,setlist] = useState([]);

  const fetchlist = async()=>{
    const response = await axios.get(`${url}/api/food/find`);
    if(response.data.success){
      setlist(response.data.data);
    }
    else{
      toast.error("error");
    }
    }
    useEffect(()=>{
      fetchlist()
    },[]);

    const deletefood = async(id)=>{
      const deletedfood = await axios.delete(`${url}/api/food/delete/${id}`);
      if(deletedfood.data.success){
        toast.success(deletedfood.data.message)
         await fetchlist();
      }
      else{
        toast.error(deletedfood.data.message)
      }
    }

  return (
    <div className='list add flex-col'>
      <p className='heading'>All food list</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item,index)=>{
          return(
            <div key={index} className="list-table-format">
              <img src={`${url}/image/`+item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <p onClick={()=>deletefood(item._id)} className='deletebutton'>X</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List
