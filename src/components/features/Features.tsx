import { Link } from "react-router-dom";
function Features(){

    return(
  <>      

<div className="bg-light">

         <div className="container px-4 py-5">
    <h2 className=" fw-bolder pb-2 border-bottom">Rental House Features</h2>
    <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
        <div className="col d-flex flex-column align-items-start gap-2">
            <h2 className="fw-bold text-body-emphasis">Awesome Rental House Features</h2>
            <p className="fst-italic text-body-secondary">
                Find your perfect home with our comfortable and well-designed rental houses. We provide spacious living areas, modern facilities, safe surroundings, and affordable rental options to make your stay peaceful and convenient.
            </p>
            <div className="text-center">
            <Link to="/houses" className="btn btn-primary">Visit Now</Link>
            </div>
</div>
        
        <div className="col">
            <div className="row row-cols-1 row-cols-sm-2 g-4">
                <div className="col d-flex flex-column gap-2">
                    <div
                        className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                    >
                        
                    </div>
                    <h4 className="fw-semibold mb-0 text-body-emphasis">Prime Location</h4>
                    <p className=" fst-italic text-body-secondary">Our rental houses are located in convenient areas with easy access to schools, hospitals, shopping centers, and transportation facilities.</p>
                </div>
                <div className="col d-flex flex-column gap-2">
                    <div
                        className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                    >
                       
                    </div>
                    <h4 className="fw-semibold mb-0 text-body-emphasis">Modern Facilities</h4>
                    <p className=" fst-italic text-body-secondary">Homes are designed with essential features like spacious rooms, proper ventilation, parking facilities, and a comfortable living environment.</p>
                </div>
                <div className="col d-flex flex-column gap-2">
                    <div
                        className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                    >
                       
                    </div>
                    <h4 className="fw-semibold mb-0 text-body-emphasis">Safety & Security</h4>
                    <p className="fst-italic text-body-secondary">Provides a safe place to live with secure surroundings, gated access, and a peaceful neighborhood.</p>
                </div>
                <div className="col d-flex flex-column gap-2">
                    <div
                        className="feature-icon-small d-inline-flex align-items-center justify-content-center text-bg-primary bg-gradient fs-4 rounded-3"
                    >
                        
                    </div>
                    <h4 className="fw-semibold mb-0 text-body-emphasis">Affordable Pricing</h4>
                    <p className=" fst-italic text-body-secondary">Offers budget-friendly rental options with flexible choices to suit different family needs and lifestyles.</p>
                </div>
            </div>
        </div>
    </div>
</div>

</div>    



</>









    )
}export default Features