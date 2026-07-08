import { Link } from "react-router-dom"
import "./Aboutdetails2.css"


function Aboutdetails2(){

return(



<div className="about-page">


<section className="wishlist-section">


<div className="wishlist-content">

<h2 className="text-danger">❤️ Save Your Favourite Homes</h2>


<p className="text-danger">
Found a home you love? Add it to your wishlist and
compare your favourite rental properties easily.
</p>


<button className="bg-danger">
View Wishlist
</button>


</div>


</section>

<section className="blog-section">

<span>&nbsp;</span>
<h2 className="text-danger">Latest Home Tips & Blogs</h2>


<p className="blog-desc text-danger">
Explore useful tips and guides for finding your perfect rental home.
</p>
<span>&nbsp;</span>
<div className="blog-container">

<div className="blog-card">

<h3 className="text-danger">
<i className="fa-solid fa-house"></i> How To Choose A Perfect Rental Home?
</h3>

<p className="text-danger">
Learn important things to check before selecting
your dream rental house.
</p>
<span>&nbsp;</span>



</div>

<div className="blog-card ">

<h3 className="text-danger">
<i className="fa-solid fa-file-contract"></i> Rental Agreement Tips
</h3>

<p className="text-danger">
Know the important details before signing
your rental agreement.
</p>
<span>&nbsp;</span>





</div>

<div className="blog-card">

<h3 className="text-danger">
<i className="fa-solid fa-map-pin"></i> Best Location To Live
</h3>

<p className="text-danger">
Find peaceful and convenient locations
for comfortable living.
</p>
<span>&nbsp;</span>



</div>


</div>


</section>

<section className="offer-banner ">


<h2 className="text-danger">
<i className="fa-solid fa-house"></i> Find Your Dream Home Today
</h2>


<p className="text-danger">
Get the best rental options with Anandham Homes.
Start your home search with easy and trusted service.
</p>



<Link to="/houses" className="btn btn-danger btn-lg ">Explore House</Link>


</section>



</div>


)

}


export default Aboutdetails2