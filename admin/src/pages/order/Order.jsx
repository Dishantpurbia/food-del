import React from 'react'
import "./Order.css"
import { useState, useContext } from 'react'
import axios from 'axios';
import { StoreContext } from '../../../../frontend/src/context/StoreContext'
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { assets } from '../../assets/assets';

const Order = ({url}) => {

  
  const [data, setdata] = useState([]);

  const fetchdata = async () => {
    const response = await axios.get(url + "/api/order/allorders");
    if (response.data.success) {
      setdata(response.data.data);
      console.log(response.data.data);
    } else {
      toast.error("error");
    }
  }

  const seclecthandler = async (event, orderid) => {
    try {
      const value = event.target.value;
      const response = await axios.post(url + "/api/order/status", {
        orderid,
        status: value
      }
      );

      if (response.data.success) {
        setdata(prev =>
          prev.map(order =>
            order._id === orderid
              ? { ...order, status: value }
              : order
          )
        );
      }
    } catch (error) {
      toast.error("error")
    }
  }

  useEffect(() => {
    fetchdata();
  }, [])

  return (
    <div className='orders add'>
      <h1>All Orders</h1>
      {data.map((order, index) => {
        return (
          <div key={index} className="parent">
            <img src={assets.parcel_icon} alt="" />
            <div className="items-d">
              <div className='items'>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + "X" + item.quantity
                  } else {
                    return item.name + "X" + item.quantity + ","
                  }
                })}
              </div>
              <p className='name'>{order.address.first_name} {order.address.last_name}</p>
              <div className="adress">
                <p>{order.address.street}</p>
                <p>{order.address.city}, {order.address.state}, {order.address.country}, {order.address.zip_code}</p>
              </div>
              <p className=''>{order.address.phone}</p>
            </div>
            <p className='itemq'>Items: {order.items.length}</p>
            <p className='itema'>{order.amount}</p>
            <select onChange={(event) => seclecthandler(event, order._id)} value={order.status} id="">
              <option value="Food Processing"> Food Processing </option>
              <option value="Out of delivery">Out of delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        )
      })}
    </div>
  )
}

export default Order
