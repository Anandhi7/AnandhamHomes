import "./Home.css";
import { Link } from "react-router-dom"


function Homepage() {
  return (
    <div>

      
      <section className="hero">
           <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
          <div className="container">

            

            <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
              <span className="navbar-toggler-icon"></span>
            </button>
            </div>
            </nav>


          <div className="hero-content">

          <h1>
            Find Your Perfect <br/>
            Rental Home
          </h1>


          <p>
            Comfortable homes, peaceful living and 
            trusted rental spaces with Anandham Homes.
          </p>


         
          <Link to="/houses" className="btn btn-primary btn-lg ">Explore Houses</Link>


        </div>


      </section>


<section className="features container">

        <h2>
          Why Choose Anandham Homes?
        </h2>


        <div className="row mt-5 d-flex">


          <div className="col-md-5">

            <div className="card px-2">
              <h6><i className="fa-regular fa-house"></i> Quality Homes</h6>
              <p>
                Beautiful and comfortable rental houses.
              </p>
            </div>

          </div>



          <div className="col-md-5">

            <div className="card">
              <h3>📍 Best Locations</h3>
              <p>
                Houses available in convenient locations.
              </p>
            </div>

          </div>
<span> &nbsp;</span>



          <div className="col-md-5">

            <div className="card">
              <h3>🔑 Easy Rental</h3>
              <p>
                Simple and trusted rental process.
              </p>
            </div>

          </div>
          

            <div className="col-md-5">

            <div className="card">
              <h3>🔒 Safe Living</h3>
              <p>
                Secure and peaceful environment.
              </p>
            </div>

          </div>
<span> &nbsp;</span>

            <div className="col-md-5">

            <div className="card">
              <h3>🤝Trusted Support</h3>
              <p>
                We provide reliable help and guidance throughout your rental journey.
              </p>
            </div>

          </div>
          
            <div className="col-md-5">

            <div className="card">
              <h3>⚡Quick Response</h3>
              <p>
                Fast support and quick replies.
              </p>
            </div>

          </div>
       






        </div>

      </section>


    </div>
  )
}


export default Homepage