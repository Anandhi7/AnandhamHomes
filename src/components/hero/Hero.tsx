

import himage1 from '../../assets/houses/anandham1.png'
import himage2 from '../../assets/houses/hhh1.png'
import himage from '../../assets/houses/hhh2.jpg'


function Hero(){
    return(

<>

    <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={himage1} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={himage2} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={himage} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>




</>



    )
}export default Hero