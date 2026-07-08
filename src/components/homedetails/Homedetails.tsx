import h1 from '../../assets/houses/h2.jpg'
import h2 from '../../assets/houses/h3.jpg'
import h3 from '../../assets/houses/hh1.png'
import { Link } from "react-router-dom"



function Homedetails() {
  return (
    <>

      
        <div className="container mt-5">

        <h1 className="text-center">
          Featured Rental Houses
        </h1>

        <div className="row mt-4">

          <div className="col-md-4">

            <div className="card house-card">

              <img  src={h1} className="card-img-top" />

         <div className="card-body">

                <h4>
                  Harmony House
                </h4>

                <p>
                  Modern house with peaceful environment.
                </p>

               
                <Link to="/contact" className="btn btn-primary btn-lg ">View More</Link>

              </div>

            </div>

          </div>

       <div className="col-md-4">

            <div className="card house-card">

              <img src={h2} className="card-img-top"/>


              <div className="card-body">

                <h4>
                  Golden Horizon
                </h4>

                <p>
                  Spacious rooms with modern facilities.
                </p>

                
                <Link to="/contact" className="btn btn-primary btn-lg ">View More</Link>


              </div>

            </div>

          </div>


          <div className="col-md-4">

            <div className="card house-card">

              <img  src={h3} className="card-img-top"/>


              <div className="card-body">

                <h4>
                  Serene Villa
                </h4>

                <p>
                  Luxury villa with comfortable living.
                </p>

                <Link to="/contact" className="btn btn-primary btn-lg ">View More</Link>

             </div>

            </div>

          </div>
     </div>
</div>

<span>&nbsp;</span>
<h1 className='text-primary'>Welcome to Anandham Homes</h1>

<p>
 ⭐Discover a place where comfort meets convenience. 
  Anandham Homes brings you beautifully designed rental houses 
  that make every moment feel like home. From peaceful locations 
  to modern living spaces, we help you find the perfect house 
  that matches your lifestyle, budget, and dreams.⭐
</p>

<p>
  ⭐Whether you are looking for a cozy 1 BHK, spacious family home, 
  or a fully furnished apartment, Anandham Homes offers trusted 
  rental solutions with comfort, safety, and happiness.⭐
</p>

</>
  )
}


export default Homedetails