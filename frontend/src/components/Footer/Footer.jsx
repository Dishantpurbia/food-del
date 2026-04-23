import React from 'react'
import { assets } from '../../assets/assets'
import './Footer.css'

const Footer = () => {
  return (
    <div>
      <div className="footer" id='footer'>
        <div className="footer-content">
            <div className="footer-leftcontent">
                <img src={assets.logo} alt="" />
                <p>Loprem Ipsum is simply dummy test of the printing and typesetting industry.Lorem Ipsum has been industry's standard dummy test ever since the 1500s.When unknown printer took a gallary of type and scrambled it to make a type specimen book.</p>
                <div className="footer-icon">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="foooter-centercontent">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div className="footer-rightcontent">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+1-212-343-2345</li>
                    <li>contact@tomato.com</li>
                </ul>
            </div>
        </div>
        <hr />
      </div>
    </div>
  )
}

export default Footer
