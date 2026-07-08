function Houselistingpage(){

 return(


<>


<div className="container mt-5 ">


<h1 className="listing-title">
Find Your Perfect Rental House
</h1>


<p className="listing-text">
Explore comfortable, affordable and modern rental houses with
excellent facilities and convenient locations.
</p>



<div className="filter-box">

<h3>
Search Your Dream Home 🔍
</h3>


<div className="row">


<div className="col-md-4 mb-3">

<select className="form-control">

<option>Choose Location</option>
<option>Chennai</option>
<option>Bangalore</option>
<option>chikmagalur</option>

</select>

</div>



<div className="col-md-4 mb-3">

<select className="form-control">

<option>House Type</option>
<option>1BHK</option>
<option>2BHK</option>
<option>3BHK</option>

</select>

</div>



<div className="col-md-4 mb-3">

<select className="form-control">

<option>Rent Range</option>
<option>5000 - 10000</option>
<option>10000 - 20000</option>
<option>20000+</option>

</select>

</div>


</div>


<button className="search-btn">
Search House
</button>


</div>

<div className="row mt-5">

<div className="col-md-4">

<div className="house-card">

<h3>
🏠 Modern 2BHK House
</h3>

<p>📍 Chennai</p>

<p>🛏 Bedrooms : 2</p>

<p>📐 Area : 1000 sq.ft</p>

<p className="price">
💰 ₹15,000 / Month
</p>

<p>
⭐ Parking | Water | Power Backup
</p>


<button>
View Details
</button>


</div>

</div>

<div className="col-md-4">

<div className="house-card">


<h3>
🏡 Luxury 3BHK Apartment
</h3>


<p>📍 Bangalore</p>

<p>🛏 Bedrooms : 3</p>

<p>📐 Area : 1500 sq.ft</p>

<p className="price">
💰 ₹25,000 / Month
</p>

<p>
⭐ Lift | Security | Parking
</p>


<button>
View Details
</button>


</div>

</div>

<div className="col-md-4">

<div className="house-card">


<h3>
🏘 Family House
</h3>


<p>📍 chikmagalur</p>

<p>🛏 Bedrooms : 2</p>

<p>📐 Area : 900 sq.ft</p>


<p className="price">
💰 ₹10,000 / Month
</p>


<p>
⭐ Garden | Water Supply
</p>


<button>
View Details
</button>


</div>

</div>


</div>

<div className="why-section">

<h2>
Why Choose Our Rental Houses?
</h2>

<div className="row">


<div className="col-md-3">

<div className="feature">

<h4>🏠 Verified</h4>

<p>
Safe and verified properties for comfortable living.
</p>

</div>

</div>



<div className="col-md-3">

<div className="feature">

<h4>💰 Affordable</h4>

<p>
Budget friendly houses with flexible rent options.
</p>

</div>

</div>



<div className="col-md-3">

<div className="feature">

<h4>📍 Location</h4>

<p>
Houses near schools, hospitals and transport.
</p>

</div>

</div>

<div className="col-md-3">

<div className="feature">

<h4>🤝 Easy Booking</h4>

<p>
Quick and simple process to book your home.
</p>

</div>

</div>


</div>


</div>


</div>



</>

  )
    
}export default Houselistingpage