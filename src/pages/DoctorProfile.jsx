import { useParams } from "react-router-dom";
import doctors from "../data/doctors.js";
import { Link } from "react-router-dom";


function DoctorProfile() {
  const { id } = useParams();

 const doctor = doctors.find((doctor) => doctor.id === id);

  return (
    <div className="doctor-profile">
     {doctor ? (
  <div className="profile-header">

    <img src={doctor.image} alt={doctor.name} />

    <div className="profile-info">
      <h1>{doctor.name}</h1>
      <h3>{doctor.department}</h3>
      <p>{doctor.specialization}</p>

      <p><strong>Qualification:</strong> {doctor.qualification}</p>
       <p><strong>Experience:</strong> {doctor.experience}</p>
       <p><strong>Languages:</strong> {doctor.languages.join(", ")}</p>
        <p><strong>OPD Days:</strong> {doctor.opdDays.join(", ")}</p>
        <p><strong>Available Time:</strong> {doctor.slots.join(", ")}</p>
       <p><strong>Consultation Fee:</strong> ₹{doctor.fees}</p>
      <Link to="/book-appointment"   state={{ doctorId: doctor.id, department: doctor.department.toLowerCase() }}  className="profile-book-btn">Book Appointment</Link>
    </div>

  </div>
) : (
  <h2>Doctor not found</h2>
)}
    </div>
  );
}

export default DoctorProfile;