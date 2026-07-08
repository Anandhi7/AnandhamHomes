import contactimg1 from '../../assets/houses/contact.jpg'

function Ownerdetails(){
    return(

<>


<div className="contact-page">

<div className="container mt-5">

<h1 className="contact-title text-danger">
Contact Us <i className="fa-solid fa-phone"></i>
</h1>

<p className="contact-sub text-danger">
Find your dream rental house? Contact us today and get your perfect home.
</p>


<div className="row mt-5 align-items-center">

<div className="col-md-6">

<img src={contactimg1} alt="rental house"/>

</div>

<div className="col-md-6">


<div className="contact-box">


<h2 className="text-danger">
Get In Touch <i className="fa-solid fa-phone"></i>
</h2>


<p className="text-danger">
<i className="fa-regular fa-house"></i> <b>RentedHouse</b>
</p>


<p className="text-danger">
<i className="fa-solid fa-location-pin"></i> Location:
Chennai, Tamil Nadu
</p>


<p className="text-danger">
<i className="fa-solid fa-headset"></i> Phone:
+91 98765 43210
</p>


<p className="text-danger">
<i className="fa-solid fa-envelope"></i> Email:
rentedhouse@gmail.com
</p>


<p className="text-danger">
<i className="fa-regular fa-alarm-clock"></i> Working Hours:
9 AM - 6 PM
</p>



<button type="button" className="btn btn-danger">Send Message</button>


</div>


</div>


</div>


<div className="form-box mt-5">


<h2 className="text-danger">
Send Your Enquiry <i className="fa-regular fa-envelope"></i>
</h2>

<div className="">
<input type="text" placeholder="Your Name" className="form-control mb-3"/>
</div>


<input type="email"
placeholder="Your Email"
className="form-control mb-3"
/>


<textarea placeholder="Your Message" className="form-control mb-3"></textarea>


<button type="button" className="btn btn-danger">Enquire Now</button>

</div>
</div>
</div>

</>



    )
}export default Ownerdetails