import abimg from '../../assets/houses/hmm1.png'
import "./Aboutdetails3.css";

function Aboutdetails3() {
  return (
    <div>
      <span>&nbsp;</span>
<img src={abimg} className="d-block w-100" alt="..."/>
        
      <section className="mission-section">
        
    <span> &nbsp;</span>
        <div className="container">
          <div className="row">

            <div className="col-md-6 ">
              <div className="about-card bg-danger">
                <h2 className="text-dark"><i className="fa-solid fa-bullseye"></i> Our Mission</h2>
                <p className="text-dark">
                  Our mission is to make house renting simple, fast and
                  reliable. We help tenants find homes on
                  their budget, location and lifestyle.
                </p>
              </div>
            </div>


            <div className="col-md-6">
              <div className="about-card bg-danger">
                <h2 className="text-dark"><i className="fa-solid fa-earth-americas"></i> Our Vision</h2>
                <p className="text-dark">
                  Our vision is to create a trusted rental platform where
                  everyone can easily discover their dream home without
                  stress.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


<section className="stats-section bg-danger">

        <div className="container ">

          <h2 className="title text-dark">
            Our Achievements
          </h2>


          <div className="row">


            <div className="col-md-3">
              <div className="stat-card bg-danger-subtle">
                <h1 className="text-danger">500+</h1>
                <p>Houses Listed</p>
              </div>
            </div>


            <div className="col-md-3">
              <div className="stat-card bg-danger-subtle">
                <h1 className="text-danger">300+</h1>
                <p>Happy Tenants</p>
              </div>
            </div>


            <div className="col-md-3">
              <div className="stat-card bg-danger-subtle">
                <h1 className="text-danger">50+</h1>
                <p>Locations</p>
              </div>
            </div>


            <div className="col-md-3">
              <div className="stat-card bg-danger-subtle">
                <h1 className="text-danger">24/7</h1>
                <p>Support</p>
              </div>
            </div>


          </div>

        </div>

      </section>

<section className="values-section bg-danger">

        <div className="container">

          <h2 className="title text-dark">
            Our Values
          </h2>


          <div className="row">


            <div className="col-md-3">
              <div className="value-card bg-danger-subtle">
                <span><i className="fa-solid fa-lock"></i></span>
                <h4 className="text-danger">Trust</h4>
                <p>Safe and verified services</p>
              </div>
            </div>



            <div className="col-md-3">
              <div className="value-card bg-danger-subtle">
                <span><i className="fa-solid fa-star"></i></span>
                <h4 className="text-danger">Quality</h4>
                <p>Providing best homes for users</p>
              </div>
            </div>



            <div className="col-md-3">
              <div className="value-card bg-danger-subtle">
                <span><i className="fa-solid fa-handshake"></i></span>
                <h4 className="text-danger">Support</h4>
                <p>Always helping our customers</p>
              </div>
            </div>



            <div className="col-md-3">
              <div className="value-card bg-danger-subtle">
                <span><i className="fa-solid fa-house"></i></span>
                <h4 className="text-danger">Comfort</h4>
                <p>Finding your perfect home</p>
              </div>
            </div>


          </div>


        </div>

      </section>



    </div>
  );
}


export default Aboutdetails3