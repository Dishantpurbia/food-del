import React from 'react'
import './Popup.css'
import { useState,useContext } from 'react'
import { assets } from '../../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';

const Popup = ({ setshowlogin }) => {
    
    const {settoken,url} = useContext(StoreContext);
    const [currstatus, setcurrstatus] = useState("Sign Up")
    const [data, setdata] = useState({
        name: "",
        email: "",
        password: ""
    });

    const onchangehandler = (event) => {
        const name = event.target.name;
        const value = event.target.value
        setdata(data=> ({ ...data, [name]: value }));
    }

    const onsubminthandler = async (event) => {
        event.preventDefault();
        try {
            if (currstatus === "Sign Up") {
                
                const registerresponse = await axios.post(url+`/api/register`, data);

                if (registerresponse.data.success) {
                    setdata({
                        name: "",
                        email: "",
                        password: ""
                    })
                    localStorage.setItem("token",registerresponse.data.token);
                    settoken(registerresponse.data.token);
                    setshowlogin(false);
                    toast.success(registerresponse.data.message)
                }
                else {
                    toast.error(registerresponse.data.message);
                }
            }
            else {
                const loginresponse = await axios.post(`${url}/api/login`, data);

                if (loginresponse.data.success) {
                    setdata({
                        name: "",
                        email: "",
                        password: ""
                    })
                    localStorage.setItem("token",loginresponse.data.token);
                    settoken(loginresponse.data.token);
                    setshowlogin(false);
                    toast.success(loginresponse.data.message);
                }
                else {
                    toast.error(loginresponse.data.message);
                }
            }

        } catch (error) {
            console.log(error);
            toast.error("something went wrong");
        }
    }

    return (
        <div className='login-popup'>
            <form onSubmit={onsubminthandler} className="popup-container">
                <div className="popup-title">
                    <h2>{currstatus}</h2>
                    <img onClick={() => setshowlogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="popup-inputes">
                    {currstatus === "Login" ? <></> : <input type="text" onChange={onchangehandler} name='name' value={data.name} placeholder='Your name' required />}
                    <input type="email" onChange={onchangehandler} value={data.email} name='email' placeholder='Your email' required />
                    <input type="password" onChange={onchangehandler} value={data.password} name='password' placeholder='Password' required />
                </div>
                <button>{currstatus === "Sign Up" ? "Create Account" : "Login"}</button>
                <div className="popup-condition">
                    <input type="checkbox" />
                    <p>By continuing, i agree to term of use and provacy policy. </p>
                </div>
                {currstatus === "Login" ? <p>Create new account? <span onClick={() => setcurrstatus("Sign Up")}>Click here</span></p>
                    : <p>Already have  an account? <span onClick={() => setcurrstatus("Login")}>Login here</span></p>}
            </form>
        </div>
    )
}
export default Popup
