
import "./Home2.css";
import h1 from '../../assets/houses/h2.jpg'
import h2 from '../../assets/houses/h3.jpg'
import h3 from '../../assets/houses/hh1.png'
import { Link } from "react-router-dom"




function Home2(){

return(
    <>
 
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


         
          <Link to="/houses" className="btn btn-danger btn-lg ">Explore Houses</Link>


        </div>


      </section>

<section className="container-fluid py-5">


<h1 className="text-center mb-5 text-danger">
Why Choose Anandham Homes?
</h1>


<div className="row g-4 bg-white">


<div className="col-md-3">

<div className="choose-card text-danger">

<i className="fa-solid fa-house"></i>

<h4>Quality Homes</h4>

<p>
Beautiful and well maintained houses.
</p>

</div>

</div>



<div className="col-md-3">

<div className="choose-card text-danger">

<i className="fa-solid fa-location-dot"></i>

<h4>Best Location</h4>

<p>
Nearby schools,
shops and transport.
</p>

</div>

</div>



<div className="col-md-3">

<div className="choose-card text-danger ">

<i className="fa-solid fa-shield"></i>

<h4>Safe Living</h4>

<p>
Secure places with trusted owners.
</p>

</div>

</div>



<div className="col-md-3">

<div className="choose-card text-danger">

<i className="fa-solid fa-headset"></i>

<h4>Quick Support</h4>

<p>
24/7 support for rental assistance.
</p>

</div>

</div>


</div>


</section>


<section className="filter-section container-fluid bg-danger-subtle">


<h2 className="text-center mb-4 text-danger">
Find Your Dream Home
</h2>


<div className="row g-3">


<div className="col-md-3">

<select className="form-select text-danger">

<option>Location</option>
<option>Chennai</option>
<option>Bangalore</option>
<option>Chikmagalur</option>

</select>

</div>


<div className="col-md-3">

<select className="form-select text-danger">

<option>BHK Type</option>
<option>1 BHK</option>
<option>2 BHK</option>
<option>3 BHK</option>

</select>

</div>


<div className="col-md-3">

<select className="form-select text-danger">

<option>Monthly Rent</option>
<option>5000-10000</option>
<option>10000-20000</option>

</select>

</div>



<div className="col-md-3">

<select className="form-select text-danger">

<option>Furnished Type</option>
<option>Fully Furnished</option>
<option>Semi Furnished</option>
<option>UnFurnished</option>


</select>

</div>



<div className="col-md-3">

<select className="form-select text-danger">

<option>Vastu Facing</option>
<option>East</option>
<option>West</option>
<option>North</option>
<option>South</option>

</select>

</div>



<div className="col-md-3">

<select className="form-select text-danger">

<option>Family Preference</option>
<option>Family</option>
<option>Bachelor</option>

</select>

</div>



<div className="col-md-3">

<select className="form-select text-danger">

<option>Food Preference</option>
<option>Veg</option>
<option>Non Veg</option>

</select>

</div>



<div className="col-md-3">

<select className="form-select text-danger">

<option>Floor</option>
<option>Ground Floor</option>
<option>1st Floor</option>

</select>

</div>



</div>


<Link to="/houses" className="btn btn-dark mt-4 bg-danger">
Search House
</Link>



</section>





<section className="container-fluid py-5 ">


<h2 className="text-center mb-5 text-danger">
Featured Houses
</h2>
<div className="row mt-4">

          <div className="col-md-4 justify-content-md-between pb-4">

            <div className="card house-card bg-danger">

              <img  src={h1} className="card-img-top" />

         <div className="card-body">

                <h4>
                  Harmony House
                </h4>

                <p>
                  Modern house with peaceful environment.
                </p>

               
                <Link to="/houses" className="btn btn-warning btn-lg ">View More</Link>

              </div>

            </div>

          </div>

       <div className="col-md-4">

            <div className="card house-card bg-danger">

              <img src={h2} className="card-img-top"/>


              <div className="card-body mt-4">

                <h4>
                  Golden Horizon
                </h4>

                <p>
                  Spacious rooms with modern facilities.
                </p>

                
                <Link to="/houses" className="btn btn-warning btn-lg ">View More</Link>


              </div>

            </div>

          </div>


          <div className="col-md-4 ">

            <div className="card house-card bg-danger justify-content-md-between pb-4">

              <img  src={h3} className="card-img-top"/>


              <div className="card-body">

                <h4>
                  Serene Villa
                </h4>

                <p>
                  Luxury villa with comfortable living.
                </p>

                <Link to="/houses" className="btn btn-warning btn-lg ">View More</Link>

             </div>

            </div>

          </div>
          </div>
          </section>
    
     



<span>&nbsp;</span>
<h1 className='text-danger'>Welcome to Anandham Homes</h1>
<span>&nbsp;</span>
<p>
 Discover a place where comfort meets convenience. 
  Anandham Homes brings you beautifully designed rental houses 
  that make every moment feel like home. From peaceful locations 
  to modern living spaces, we help you find the perfect house 
  that matches your lifestyle, budget, and dreams.
</p>

<p>
  Whether you are looking for a cozy 1 BHK, spacious family home, 
  or a fully furnished apartment, Anandham Homes offers trusted 
  rental solutions with comfort, safety, and happiness.
</p>


<section className="how bg-danger">


<h2>
How Anandham Homes Works?
</h2>


<div className="row text-center mt-5">


<div className="col-md-4">

<i className="fa-solid fa-magnifying-glass"></i>

<h4>Search</h4>

<p>
Choose location and house type.
</p>

</div>



<div className="col-md-4">

<i className="fa-solid fa-phone"></i>

<h4>Contact Owner</h4>

<p>
Connect with verified owners.
</p>

</div>



<div className="col-md-4">

<i className="fa-solid fa-key"></i>

<h4>Move In</h4>

<p>
Get your dream home easily.
</p>

</div>


</div>

</section>


<section className="container-fluid py-5">


<h2 className="text-center text-danger">
Customer Reviews
</h2>


<div className="row mt-5">


<div className="col-md-4 text-danger">


<div className="review">

<i className="fa-solid fa-user"></i>

<h5>Banu</h5>

<p>
"Anandham Homes helped me find
a peaceful and safe home quickly.
Excellent service!"
</p>

</div>


</div>



<div className="col-md-4 text-danger">


<div className="review">

<i className="fa-solid fa-user"></i>

<h5>Manisha</h5>

<p>
"Easy search process and trusted
owners. Highly recommended."
</p>

</div>


</div>



<div className="col-md-4 text-danger">


<div className="review">

<i className="fa-solid fa-user"></i>

<h5>Anupriya</h5>

<p>
"Best rental platform with quick
response and support."
</p>

</div>


</div>



</div>

</section>




</>


)

}

export default Home2