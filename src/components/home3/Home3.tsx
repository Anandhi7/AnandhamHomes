import { Link } from "react-router-dom"
import './Home3.css'
function Home3(){
    return(
<>
<section className="home-banner">


<div className="banner-content">


<h2>
Your New Home Is Waiting For You
</h2>


<p>
Start your happy living journey with Anandham Homes
</p>



<Link to="/houses" className="btn btn-danger btn-lg ">Explore House</Link>



</div>


</section>
</>
    )
}export default Home3
