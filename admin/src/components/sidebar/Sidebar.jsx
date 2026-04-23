import "./Sidebar.css";
import { assets } from '../../assets/assets';
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar_options">
        <NavLink to="/add" className="side_option">
          <img src={assets.add_icon} alt="" />
          <p> Add item</p>
        </NavLink>
        <NavLink to="/list" className="side_option">
          <img src={assets.order_icon} alt="" />
          <p> List item </p>
        </NavLink>
        <NavLink to="/order" className="side_option">
          <img src={assets.order_icon} alt="" />
          <p> Orders </p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
