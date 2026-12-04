import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        CareWell Clinic
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/departments">Departments</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/blog">Health Blog</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/book-appointment" className="nav-button">
          Book Appointment
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;