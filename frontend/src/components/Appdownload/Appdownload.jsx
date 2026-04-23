import React from 'react'
import './Appdownload.css'
import { assets } from '../../assets/assets'

const Appdownload = () => {
  return (
    <div>
      <div className="app-download" id='app-download'>
        <p> For Better Exprience Download <br /> Tomato App</p>
        <div className="app-downlaod-platform">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Appdownload
