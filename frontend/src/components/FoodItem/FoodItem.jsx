import React, { useContext } from 'react'
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';


const FoodItem = ({id,name,image,description,price}) => {

  const {addtocart,removetocard,cartitem,url} = useContext(StoreContext);

  return (
    <div className='food-item'>
      <div className="food-item-container">
        <div className="food-item-img-container">
            <img className='food-item-img' src={url+"/image/"+image} alt="" />
            {!cartitem[id]
            ?<img className='add' onClick={() => addtocart(id)} src={assets.add_icon_green} alt="" />
            :<div className='itemcounter'>
              <img onClick={()=> removetocard(id)} src={assets.remove_icon_red} alt="" />
              <p>{cartitem[id]}</p>
              <img onClick={() => addtocart(id)} src={assets.add_icon_green} alt="" /> 
            </div>
            }
        </div>
        <div className="food-item-name-rating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  )
}

export default FoodItem
