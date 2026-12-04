import { useState } from "react";
import doctors from "../data/doctors.js";
import { Link } from "react-router-dom";
import "./Doctors.css";

function Doctors() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
const filteredDoctors = doctors.filter((doctor) => {
  const matchesSearch = doctor.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesDepartment =
    department === "All" || doctor.department === department;

  return matchesSearch && matchesDepartment;
});
  return (
    <div className="doctors-page">
      <h1>Our Doctors</h1>
      <p>Meet our experienced healthcare professionals.</p>
      <input type="text" placeholder="Search doctor by name..."  value={search} onChange={(e) => setSearch(e.target.value)}/>
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
  <option value="All">All Departments</option>
  <option value="Cardiology">Cardiology</option>
  <option value="Dermatology">Dermatology</option>
  <option value="Orthopedics">Orthopedics</option>
</select>

<div className="doctors-grid">
  {filteredDoctors.map((doctor) => (
    <div className="doctor-card" key={doctor.id}>
      <img src={doctor.image} alt={doctor.name} />

      <h2>{doctor.name}</h2>
      <p>{doctor.department}</p>
      <p>{doctor.specialization}</p>
      <p>{doctor.qualification}</p>
      <p>Experience: {doctor.experience}</p>
      <p>Consultation Fee: ₹{doctor.fees}</p>

      <Link to={`/doctor/${doctor.id}`}>
        View Profile
      </Link>
    </div>
  ))}
</div>
    </div>
  );
}

export default Doctors;