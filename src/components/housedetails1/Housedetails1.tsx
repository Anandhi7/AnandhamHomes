import home1 from '../../assets/houses/home1.jpg'
import { Link } from "react-router-dom"
function Housedetails1(){
   
   return(
<>

<div className="container mt-5">

  <div className="row">

    <div className="col-md-6">
            <img src={home1} className="img-fluid rounded shadow" alt="house"/>
    </div>


          <div className="col-md-6">

            <h1 className="text-danger">
              Harmony House 🏡
            </h1>

            <p className="lead">
              Comfortable and modern rental home located in a peaceful
              neighborhood.
            </p>


            <h3 className="text-success">
              ₹25,000 / Month
            </h3>

           <Link to="/contact" className="btn btn-danger btn-lg ">Contact Owner</Link>
<span>&nbsp;</span>
          <Link to="/contact" className="btn btn-danger btn-lg "> Book Visit </Link>

          </div>

        </div>



      

       <div className="mt-5">

          <h2 className="text-danger">
            About This House
          </h2>

          <p className="text-danger">
            Welcome to Harmony House, a spacious and well-designed rental
            home perfect for families and working professionals.
            This house provides a peaceful environment with modern facilities.
          </p>

        </div>




        

        <div className="card mt-4 shadow">

          <div className="card-body bg-danger">

            <h2>
              Property Details <i className="fa-regular fa-house"></i>
            </h2>

            <div className="row">

              <div className="col-md-6">

                <p> House Type : Independent House<i className="fa-regular fa-house"></i></p>

                <p><i className="fa-solid fa-map-pin"></i> Location : Chennai</p>

                <p><i className="fa-solid fa-bed"></i> Bedrooms : 3</p>

                <p><i className="fa-solid fa-shower"></i> Bathrooms : 2</p>

              </div>


              <div className="col-md-6">
<span>&nbsp;</span>

                <p><i className="fa-solid fa-chart-area"></i> Area : 1500 sq.ft</p>

                <p><i className="fa-solid fa-house-user"></i> Floor : Ground Floor</p>

                <p><i className="fa-solid fa-square-check"></i> Availability : Available Now</p>

              </div>


            </div>

          </div>

        </div>

<div className="mt-5">

          <h2 className="text-danger">
            Facilities & Amenities 
          </h2>

<span> &nbsp;</span>
          <div className="row">


            <div className="col-md-3">
              <div className="card p-3 text-center text-danger">
                 Parking
              </div>
            </div>


            <div className="col-md-3">
              <div className="card p-3 text-center text-danger">
                24/7 Water
              </div>
            </div>


            <div className="col-md-3">
              <div className="card p-3 text-center text-danger">
                 Security
              </div>
            </div>


            <div className="col-md-3">
              <div className="card p-3 text-center text-danger">
                 Balcony
              </div>
            </div>


          </div>


        </div>
                

        <div className="mt-5 mb-5">

          <h2 className="text-danger">
            Similar Houses 
          </h2>

<span> &nbsp;</span>
          <div className="row">


            <div className="col-md-4">

              <div className="card">

                <div className="card-body">

                  <h4 className="text-danger">
                    Prosperity Villa
                  </h4>

                  <p className="text-danger">
                    Modern family rental house
                  </p>

                </div>

              </div>

            </div>



            <div className="col-md-4">

              <div className="card">

                <div className="card-body">

                  <h4 className="text-danger">
                    Tranquil Nest
                  </h4>

                  <p className="text-danger">
                    Peaceful living space
                  </p>

                </div>

              </div>

            </div>



            <div className="col-md-4">

              <div className="card">

                <div className="card-body">

                  <h4 className="text-danger">
                    Golden Horizon
                  </h4>

                  <p className="text-danger">
                    Comfortable rental home
                  </p>

                </div>

              </div>

            </div>


          </div>


        </div>



      </div>



</>
   )
}
export default Housedetails1