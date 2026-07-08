import { Link } from "react-router-dom";
import logo from '../../assets/houses/logo.jpg'

import "./Homie.css";
function Homie(){



  return (
    <>
    

      

    
    
    <div className="bg-danger-subtle">
    <div className="container">
      <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom">

        <Link
          to="/"
          className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-decoration-none"
        >
          <img src={logo} className="bi me-2 " width="100" height="70" aria-hidden="true"/>
          <span className="fs-3 fw-bold text-danger">Anandam Homes</span>
        </Link>

        <ul className="nav nav-pills">
          <li className="nav-item">
            <Link to="/" className="nav-link fs-4 text-danger">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-link fs-4 text-danger">
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/houses" className="nav-link fs-4 text-danger">
              Houses
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/contact" className="nav-link fs-4 text-danger">
              Contact
            </Link>
          </li>
        </ul>
      </header>
    </div>
    </div>
 

   


      <div className="header-right">

        <div className="search-box">
          <input 
          type="text"
          placeholder="Search houses..."
          />

          <i className="fa fa-search"></i>
        </div>


        <button className="login-btn">
          Login
        </button>


        <div className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

</>
    
  )
}


export default Homie