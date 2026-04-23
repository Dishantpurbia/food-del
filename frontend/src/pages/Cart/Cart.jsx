import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext';
import './Cart.css'
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const { cartitem, food_list, removetocard, gettotal,url } = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-item">
        <div className="cart-item-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartitem[item._id] > 0) {
            return (
              <div>
                <div className="cart-item-title cart-item-item">
                  <img src={url+"/image/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{item.price}</p>
                  <p>{cartitem[item._id]}</p>
                  <p>{item.price * cartitem[item._id]}</p>
                  <p className='cross'  onClick={() => removetocard(item._id)}>x</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-detail">
              <p>Subtotal</p>
              <p>{gettotal()}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>${2}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <p>total</p>
              <p>{gettotal()+2}</p>
            </div>
          </div>
          <button onClick={() => navigate('/PlaceOrder')} > PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-promocoe">
          <div>
            <p> If you have any promo code, Enter here </p>
          </div>
          <div className="promocode-input">
            <input type="text" placeholder='promo code' />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
