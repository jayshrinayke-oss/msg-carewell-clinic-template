import clinicImage from "../assets/image1.jpeg";
import doctorImage from "../assets/image2.jpeg";
import doctorImage2 from "../assets/image4.jpeg";
import doctorImage3 from "../assets/image3.jpeg";

import React from "react";
import "../App.css";
import {useNavigate }from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import doctors from "../data/doctors.js";

function Home() {

    const navigate = useNavigate();
   const [searchTerm, setSearchTerm] = useState("");
    const doctorCardRef = useRef(null);

  
    
   const filteredDoctors = doctors.filter((doctor) =>
  doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  doctor.department.toLowerCase().includes(searchTerm.toLowerCase())
);

  function handleSearch() {
  if (filteredDoctors.length > 0) {
    doctorCardRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}


useEffect(() => {
  if (searchTerm && filteredDoctors.length > 0) {
    doctorCardRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}, [searchTerm]);

  return (
    <div>
    
             <main>
               <section className ="hero">
                 <div className="hero-content">
                 <h1>Your Health, Our Priority</h1>
                 <p>“At CareWell Clinic, we are committed to providing compassionate care and quality healthcare services. Our experienced medical team focuses on your health, comfort, and well-being.”</p>
               
               <input type="search" placeholder="Search for doctors, departments..."    onChange={(e) => setSearchTerm(e.target.value)}/>
               
               <button onClick={() => navigate("/book-appointment")}>Book Appointment</button>
               </div>
     
               <div className="hero-image">
                <img src={clinicImage} alt="CareWell Clinic" />
               </div>
               </section>


               <div className="emergency-strip">
               <p>Need urgent medical assistance?</p>
                <h3>Call Us: +91 98765 43210</h3>
                 </div>
     
               <div className="about-section"   id ="about">
                 <h1>About CareWell Clinic</h1>
                <p>CareWell Clinic is committed to providing quality healthcare and compassionate medical services. Our experienced healthcare team focuses on understanding each patient's needs and providing personalized care. We aim to create a comfortable and welcoming environment where patients feel safe, respected, and cared for. At CareWell Clinic, your health and well-being are our top priorities.</p>
               </div>
     
               <div className="doctors-section" id="doctors">
                 <h1>Our Doctors</h1>
                 <p>Meet our team of experienced and compassionate healthcare professionals dedicated to providing the best care for you and your family.</p>
               
                <div className="doctors-grid">
                  {filteredDoctors.length === 0 && (
              <p className="no-results">
                No doctors found.
                </p>
             )}
               {filteredDoctors.map((doctor) => (
               <div className="doctor-card" key={doctor.name} ref={filteredDoctors[0]?.name === doctor.name ? doctorCardRef : null}>
                 <h3>{doctor.name}</h3>

                <img src={doctor.image} alt={doctor.name} />

           <p>{doctor.department}</p>
      <p>{doctor.specialization}</p>


              <button onClick={() => navigate(`/doctor/${doctor.id}`)}>
  View Profile
</button> 

      <button onClick={() => navigate("/book-appointment")}>
        Book Consultation
      </button>
    </div>
  ))}
</div>
     
               </div>


               <div className="patient-reviews-section" id="reviews">
                 <h1>Patient Reviews</h1>
                 <p>Read what our patients have to say about their experiences at CareWell Clinic.</p>
                 
                 <div className="reviews-grid">
                    <div className="review-card">

                      
                      <h3>Rahul Verma</h3>
                <p>"The clinic is clean, and the staff is very helpful."</p>
                 <p>⭐⭐⭐⭐⭐</p>
                   </div>

                    <div className="review-card">
                      <h3>Priya Sharma</h3>
                      <p>"The doctors were very caring and professional."</p>
                      <p>⭐⭐⭐⭐⭐</p>
                    </div>

           
          </div>
     </div>    


                <div className="why-choose-us-section" id="why-choose-us">
               <h1>Why Choose CareWell Clinic?</h1>
               <p>We are dedicated to providing quality healthcare with compassion and care.</p>
                
                  <div className="features-grid">
                           <div className="feature-card">
                          <h3>Experienced Doctors</h3>
                  <p>Our skilled doctors provide trusted and professional medical care.</p>
               </div>

               <div className="feature-card">
                  <h3>Modern Medical Facilities</h3>
                    <p>We use modern facilities to support quality healthcare services.</p>
                    </div>

                    <div className="feature-card">
                       <h3>Patient-Centered Care</h3>
               <p>We focus on every patient's comfort, safety, and well-being.</p>
                  </div>
                     </div>
                  </div>


                <div className="departments-section" id="departments">
                 <h1>Our Departments</h1>
                 <p>We offer a wide range of medical services through our specialized departments, ensuring comprehensive care for all your healthcare needs.</p>
                 
                 <div className="departments-grid">
                   <div className="department-card">
                     <h3>Cardiology</h3>
                     <p>Heart health and cardiovascular care.</p>
                   </div>
                   
                   <div className="department-card">
                     <h3>Dermatology</h3>
                     <p>Skin care and treatment for various skin conditions.</p>
                   </div>
     
                   <div className="department-card">
                     <h3>Orthopedics</h3>
                     <p>Bone and joint care, including surgeries and rehabilitation.</p>
                   </div>
     
                   <div className="department-card">
                     <h3>Neurology</h3>
                     <p>Brain and nervous system care, including diagnosis and treatment of neurological disorders.</p>
                   </div>
                 </div>
                </div>
     
                <div className="contact-section" id="contact">
                 <h1>Contact Us</h1>
                 <p>We are here to assist you. Reach out to us for any inquiries, appointments, or support.</p>
                 <div className="contact-info">
                   <p><strong>Address:</strong> CareWell Clinic, Bhopal</p>
                   <p><strong>Phone:</strong> +91 98765 43210</p>
                   <p><strong>Email:</strong> info@carewellclinic.com</p>
                 </div>
     
                 <div className="contact-form">
                   <form>
                     <label htmlFor="name">Name:</label>
                     <input type="text" id="name" name="name" />
     
                     <label htmlFor="email">Email:</label>
                     <input type="email" id="email" name="email" />
     
                     <label htmlFor="message">Message:</label>
                     <textarea id="message" name="message"></textarea>
     
                     <button type="submit">Send Message</button>
                   </form>
                 </div>
                </div>
     
             </main>
     
           </div>
  );
}
export default Home;