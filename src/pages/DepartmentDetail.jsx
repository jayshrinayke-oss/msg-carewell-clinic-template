
import { useParams, Link } from "react-router-dom";
import departments from "../data/departments.js";
import doctors from "../data/doctors.js";
import "./DepartmentDetail.css";

function DepartmentDetail() {
  const { id } = useParams();

  const department = departments.find(
    (item) => item.id === id
  );

  if (!department) {
    return <h2>Department not found</h2>;
  }

  const departmentDoctors = doctors.filter(
    (doctor) => department.doctorIds.includes(doctor.id)
  );

  return (
    <div className="department-detail">
      <h1>{department.name}</h1>
      <p>{department.description}</p>

      <h2>Conditions We Treat</h2>
      <ul>
        {department.conditions.map((condition) => (
          <li key={condition}>{condition}</li>
        ))}
      </ul>

     
<h2>Our Doctors</h2>

{departmentDoctors.map((doctor) => (
  <div className="department-doctor-card" key={doctor.id}>

    <div className="department-doctor-image">
      <img src={doctor.image} alt={doctor.name} />
    </div>

    <div className="department-doctor-info">
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p><strong>Qualification:</strong> {doctor.qualification}</p>
      <p><strong>Experience:</strong> {doctor.experience}</p>
      <p><strong>OPD Days:</strong> {doctor.opdDays.join(", ")}</p>
      <p><strong>Available Slots:</strong> {doctor.slots.join(", ")}</p>
      <p><strong>Consultation Fee:</strong> ₹{doctor.fees}</p>

      <Link to={`/doctor/${doctor.id}`}>View Doctor Profile</Link>
    </div>

  </div>
))}

      <Link to="/departments">Back to Departments</Link>
    </div>
  );
}

export default DepartmentDetail;
