import{Link} from "react-router-dom"

function Footer(){

    return(
        <>

<div className="container"> 
    <footer className="py-3 my-4"> 
        <ul className="nav justify-content-center border-bottom pb-3 mb-3">
             <li className="nav-item"><Link to="/"className="nav-link px-2 text-body-secondary"  />Home</li>
              <span>&nbsp;</span>
              <li className="nav-item"><Link to="/about" className="nav-link px-2 text-body-secondary" />About</li> 
              <span>&nbsp;</span>
             <li className="nav-item"><Link to="/service" className="nav-link px-2 text-body-secondary"  />Service</li>
               <span>&nbsp;</span> 
              <li className="nav-item"><Link to="/contact"className="nav-link px-2 text-body-secondary" />Contact</li> 
              </ul>
              <p className="text-center text-body-secondary">© 2026 Company, Inc</p> 
              </footer> 
              </div>


        </>
    )
}export default Footer