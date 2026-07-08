import { Link } from "react-router-dom"
import "./Filterbox.css";

function Filterbox() {
  return (
    <div className="home">

    


      <span>&nbsp;</span>
      <div className="filter-box">

        <h2>Search Your Rental Home</h2>

        <div className="filter-container">

          
          <div className="filter-item">
            <label>Location</label>
            <select>
              <option>Select Location</option>
              <option>Chennai</option>
              <option>Bangalore</option>
              <option>Coimbatore</option>
              <option>Chikmagalur</option>
            </select>
          </div>


          
          <div className="filter-item">
            <label>BHK</label>
            <select>
              <option>Select BHK</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
              <option>4 BHK</option>
            </select>
          </div>


          <div className="filter-item">
            <label>Rent</label>
            <select>
              <option>Select Rent</option>
              <option>₹5000 - ₹10000</option>
              <option>₹10000 - ₹20000</option>
              <option>₹20000 - ₹30000</option>
              <option>Above ₹30000</option>
            </select>
          </div>


        
          <div className="filter-item">
            <label>Furnished Type</label>
            <select>
              <option>Select Type</option>
              <option>Fully Furnished</option>
              <option>Semi Furnished</option>
              <option>Unfurnished</option>
            </select>
          </div>


          
          <div className="filter-item">
            <label>Vastu Facing</label>
            <select>
              <option>Select Facing</option>
              <option>East Facing</option>
              <option>West Facing</option>
              <option>North Facing</option>
              <option>South Facing</option>
            </select>
          </div>


          
          <div className="filter-item">
            <label>Floor</label>
            <select>
              <option>Select Floor</option>
              <option>Ground Floor</option>
              <option>1st Floor</option>
              <option>2nd Floor</option>
              <option>3rd Floor+</option>
            </select>
          </div>

          <Link to="/houses" className="btn btn-primary btn-lg ">Search House</Link>

       </div>

      </div>

</div>
  );
}

export default Filterbox