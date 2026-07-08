/*import house1 from "../../assets/houses/house14.png";
import house2 from "../../assets/houses/house3.jpg";
import house3 from "../../assets/houses/house4.jpg";
import house4 from "../../assets/houses/house5.jpg";
import house5 from "../../assets/houses/house6.jpg";
import house6 from "../../assets/houses/house7.jpg";
import house7 from "../../assets/houses/hou1.png";
import house8 from "../../assets/houses/house16.png";
import house9 from "../../assets/houses/hh2.png";
import house10 from "../../assets/houses/house11.jpg";
import house11 from "../../assets/houses/house11.jpg";
import house12 from "../../assets/houses/house12.jpg";

import { Link } from "react-router-dom"

function Card() {
  return (
    <>
    

<div className="d-sm-flex justify-content-md-between pb-5 ">

    <div className="card" style={{width: "18rem"}}>
  <img src={house1} className="card-img-top" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Blissful Cottage</h5>
    <p className="card-text">A cozy cottage filled with warmth, joy, and relaxing moments.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house2} className="card-img-top" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Golden Horizon</h5>
    <p className="card-text">A modern home offering new beginnings and a hopeful lifestyle</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house3} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Tranquil Nest</h5>
    <p className="card-text">A calm and comfortable place designed for peaceful living.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>
</div>

<div className="d-sm-flex justify-content-md-between pb-5">
<div className="card" style={{width: "18rem"}}>
  <img src={house4} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Eternal Heights</h5>
    <p className="card-text">A premium residence that reflects elegance, strength, and lasting beauty.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house5} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Bloom Residence</h5>
    <p className="card-text">A lovely home where life, happiness, and positive energy grow.</p>
  <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house6} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Fortune Haven</h5>
    <p className="card-text">A welcoming house that symbolizes comfort, luck, and prosperity.</p>
  <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>
</div>

<div className="d-sm-flex justify-content-md-between pb-5">
<div className="card" style={{width: "18rem"}}>
  <img src={house7} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Serene Villa</h5>
    <p className="card-text">A stylish villa providing a quiet and refreshing living experience.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house8} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Sunrise Manor</h5>
    <p className="card-text">A charming residence that brings fresh starts and positive vibes.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house9} className="card-img-top house-img" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Grace Haven</h5>
    <p className="card-text">A beautiful home combining elegance, comfort, and simplicity.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
  </div>
</div>
</div>

<div className="d-sm-flex justify-content-md-between pb-5">
<div className="card" style={{width: "18rem"}}>
  <img src={house10} className="card-img-top " alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Evergreen Home</h5>
    <p className="card-text">A lasting and refreshing home surrounded by comfort and harmony</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
 
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house11} className="card-img-top " alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Celestial Villa</h5>
    <p className="card-text">A luxurious villa inspired by beauty, peace, and heavenly comfort.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
 
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={house12} className="card-img-top" alt="..."/>
  <div className="card-body bg-danger">
    <h5 className="card-title">Peaceful Horizons</h5>
    <p className="card-text">A relaxing home offering a calm lifestyle with endless possibilities.</p>
    <Link to="/contact" className="btn btn-primary">Book Now</Link>
 
  </div>
</div>
</div>





</>
  )
}

export default <Card>*/
import { Link } from "react-router-dom";
import houses from "../../data/houses.json";

import house1 from "../../assets/houses/house14.png";
import house2 from "../../assets/houses/house3.jpg";
import house3 from "../../assets/houses/house4.jpg";
import house4 from "../../assets/houses/house5.jpg";
import house5 from "../../assets/houses/house6.jpg";
import house6 from "../../assets/houses/house7.jpg";
import house7 from "../../assets/houses/hou1.png";
import house8 from "../../assets/houses/house16.png";
import house9 from "../../assets/houses/hh2.png";
import house10 from "../../assets/houses/house11.jpg";
import house12 from "../../assets/houses/house12.jpg";


const images:any = {
  "house14.png": house1,
  "house3.jpg": house2,
  "house4.jpg": house3,
  "house5.jpg": house4,
  "house6.jpg": house5,
  "house7.jpg": house6,
  "hou1.png": house7,
  "house16.png": house8,
  "hh2.png": house9,
  "house11.jpg": house10,
  "house12.jpg": house12
};


function Card(){

return(

<div className="container">

<div className="row g-4">

{
houses.map((house)=>(

<div 
className="col-lg-4 col-md-6"
key={house.id}
>

<div className="card shadow">

<img 
src={images[house.image]}
className="card-img-top"
alt={house.name}
/>


<div className="card-body bg-danger text-white">

<h5 className="card-title">
{house.name}
</h5>


<p className="card-text">
{house.description}
</p>


<Link 
to="/contact"
className="btn btn-warning"
>
Book Now
</Link>


</div>

</div>


</div>

))

}

</div>

</div>

)

}


export default Card