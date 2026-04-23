import React, { useContext, useState } from 'react'
import axios from "axios";
import { StoreContext } from '../../context/StoreContext';
import './PlaceOrder.css'

const PlaceOrder = () => {
  const { gettotal, token, cartitem, food_list, url } = useContext(StoreContext);
  console.log({
  gettotal,
  token,
  cartitem,
  food_list,
  url
});

  const [data, setdata] = useState({
    first_name: "",
    last_name: "",
    email_address: "",
    street: "",
    city: "",
    state: "",
    zip_code: "",
    country: "",
    phone: "",
  })

  const onchangehandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setdata(data => ({ ...data, [name]: value }));
  }

  const onsubmithanderler = async (event) => {
    event.preventDefault();
    let orderitem = [];
    food_list.forEach((item) => {
      if (cartitem[item._id] > 0) {
        orderitem.push({
          ...item,
          quantity: cartitem[item._id]
        });
      }
    });

    let orderdata = {
      address: data,
      items: orderitem,
      amount: gettotal() + 2
    }

      try {
        let response = await axios.post(url + "/api/order/placeorder", orderdata, { headers: { authorization:`Bearer ${token}` } });
        if (response.data.success) {
          const order = response.data.order;
          const options = {
            key: "rzp_test_SergazHtYdaTzA",
            amount: order.amount,
            currency: "INR",
            order_id: order.id,
            handler: async function (response) {
              const verifyres = await axios.post(url + "/api/order/verify", response, { headers: { authorization: `Bearer ${token}` } });
            if (verifyres.data.success) {
              alert("Payment successful");
            } else {
              alert("Payment failed");
            }
          }
        }
        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (error) {
      console.log(error);
    }
  }


  return (
    <form onSubmit={onsubmithanderler} className='place-order'>
      <div className="place-right">
        <p className='title'> Delivery Information </p>
        <div className="multi-title">
          <input type="text" name='first_name' onChange={onchangehandler} value={data.first_name} placeholder='First Name' />
          <input type="text" name='last_name' onChange={onchangehandler} value={data.last_name} placeholder='Last Name' />
        </div>
        <input type="text" name='email_address' onChange={onchangehandler} value={data.email_address} placeholder='Email Address' />
        <input type="text" name='street' onChange={onchangehandler} value={data.street} placeholder='Street' />
        <div className="multi-title">
          <input type="text" name='city' onChange={onchangehandler} value={data.city} placeholder='City' />
          <input type="text" name='state' onChange={onchangehandler} value={data.state} placeholder='State' />
        </div>
        <div className="multi-title">
          <input type="text" name='zip_code' onChange={onchangehandler} value={data.zip_code} placeholder='Zip code' />
          <input type="text" name='country' onChange={onchangehandler} value={data.country} placeholder='Country' />
        </div>
        <input type="text" name='phone' onChange={onchangehandler} value={data.phone} placeholder='Phone' />
      </div>
      <div className="place-left">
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
              <p>{gettotal() + 2}</p>
            </div>
          </div>
          <button type='submit'> PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}
export default PlaceOrder
