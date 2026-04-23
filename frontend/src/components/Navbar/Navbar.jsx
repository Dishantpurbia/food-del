import React, { useState,useContext, useEffect } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from "react-router-dom";


const Navbar = ({ setshowlogin }) => {
  const { token,settoken } = useContext(StoreContext);
  const [menu, setmenu] = useState("home");
  const navigate = useNavigate();
  
  const logout = ()=> {
    settoken("");
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className='navbar'>
      <Link to="/"><img src={assets.logo} alt="" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={() => setmenu("home")} className={menu === "home" ? "active" : ""}> home </Link>
        <a href='#explore-menu' onClick={() => setmenu("menu")} className={menu === "menu" ? "active" : ""}> menu </a>
        <a href='#app-download' onClick={() => setmenu("mobile app")} className={menu === "mobile app" ? "active" : ""}> mobile app </a>
        <a href='#footer' onClick={() => setmenu("contact us")} className={menu === "contact us" ? "active" : ""}> contact us </a>
      </ul>
      <div className="right-navbar">
        <img src={assets.search_icon} alt="" />
        <div className="search-icon">
          <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link>
          <div className="dot"></div>
        </div>
        {!token ? <button onClick={() => setshowlogin(true)}> sign in</button> :
          <div className="profile_parent">
            <img src={assets.profile_icon} alt="" />
            <ul className="profile_child">
              <li onClick={()=>navigate("/MyOrders")} ><img src={assets.bag_icon} alt="" /><p>Order</p></li>
              <hr />
              <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
            </ul>
          </div>
        }
      </div>
    </div>
  )
}

export default Navbar
