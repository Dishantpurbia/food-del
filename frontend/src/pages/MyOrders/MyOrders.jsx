import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';

const MyOrders = () => {

    const { url, token } = useContext(StoreContext);

    const [data, setdata] = useState([]);

    const fetchdata = async () => {
        const response = await axios.post(url + "/api/order/myorders", {}, { headers: { authorization: `Bearer ${token}` } });
        setdata(response.data.data);
        console.log(response.data.data);
    }

    useEffect(() => {
        if (token) {
            fetchdata();
        }
    }, [token])

    return (
        <div className='myorders'>
            <h1>MyOrders</h1>
            <div className="container">
                {data.map((order, index) => {
                    return (
                        <div key={index} className="parent">
                            <img src={assets.parcel_icon} alt="" />
                            <p>{order.items.map((item, index) => {
                                if (index === order.items.length - 1) {
                                    return item.name + "X" + item.quantity
                                } else {
                                    return item.name + "X" + item.quantity + ","
                                }
                            })}</p>
                            <p>{order.amount}</p>
                            <p><span>&#x25cf;</span><b>{order.status}</b></p>
                            <p>Items: {order.items.length}</p>
                            <button onClick={fetchdata()}>Track Order</button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default MyOrders
