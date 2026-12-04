
import { Link } from "react-router-dom";
import departments from "../data/departments.js";


function Departments() {
  return (
    <div className="departments-page">
      <h1>Our Departments</h1>
      <p>Explore our specialized healthcare departments.</p>

      <div className="departments-grid">
        {departments.map((department) => (
          <div className="department-card" key={department.id}>
            <h2>{department.name}</h2>
            <p>{department.description}</p>

            <Link to={`/departments/${department.id}`}>
              View Department
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;
