import "./Nav.css"
import logo from "../rasm/logo.svg"
import { SlArrowDown } from "react-icons/sl";
import { CiSearch } from "react-icons/ci";
import { MdOutlineModeNight } from "react-icons/md";

const Nav = () => {
  return (
    <nav className="nav_bar">
      <div className="nav_left">
        <div className="nav_bar_logo">
          <img src={logo} alt="Logo" />
        </div>
        <ul className="nav_bar_items">
          <li className="bar_item">
            <a href="#">Tutorials <SlArrowDown className="arrow_icon" /></a>
          </li>
          <li className="bar_item">
            <a href="#">Exercises <SlArrowDown className="arrow_icon" /></a>
          </li>
          <li className="bar_item">
            <a href="#">Certificates <SlArrowDown className="arrow_icon" /></a>
          </li>
          <li className="bar_item">
            <a href="#">Services <SlArrowDown className="arrow_icon" /></a>
          </li>
        </ul>
      </div>

      <div className="nav_center">
        <div className="nav_bar_search">
          <input type="text" placeholder="Search..." />
          <CiSearch className="search_icon" />
        </div>
      </div>

      <div className="nav_right">
        <div className="theme_toggle">
          <MdOutlineModeNight />
        </div>
        <div className="nav_extra_links">
          <a href="#" className="nav_link">bootcamp</a>
          <a href="#" className="nav_link">Spaces</a>
          <a href="#" className="nav_link">teachers</a>
          <a href="#" className="nav_link">upgrade</a>
          <a href="#" className="nav_link">Get Certified</a>
        </div>
        <div className="nav_auth">
          <button className="btn_signup">Sign Up</button>
          <button className="btn_login">Log in</button>
        </div>
      </div>
    </nav>
  )
}

export default Nav