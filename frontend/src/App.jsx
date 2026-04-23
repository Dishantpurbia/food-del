import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route ,Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import Popup from './components/Popup/Popup'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import MyOrders from './pages/MyOrders/MyOrders'

const App = () => {
  const [showlogin,setshowlogin] = useState(false)
  return (
    <>
    <ToastContainer/>
    {showlogin?<Popup setshowlogin={setshowlogin}/>:<></>}
     <div className='app'>
      <Navbar setshowlogin = {setshowlogin} />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/PlaceOrder' element={<PlaceOrder/>}/>
        <Route path='/MyOrders' element={<MyOrders/>}/>
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
