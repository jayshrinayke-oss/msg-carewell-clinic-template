
import Home from "./pages/Home.jsx";
import BookAppointment from "./pages/BookAppointment.jsx";
import { Routes, Route } from "react-router-dom";
import About from "./pages/About.jsx";
import DoctorProfile from "./pages/DoctorProfile.jsx";
import Doctors from "./pages/Doctors.jsx";
import Departments from "./pages/Departments.jsx";
import DepartmentDetail from "./pages/DepartmentDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import NotFound from "./pages/NotFound.jsx";

import "./App.css";
console.log("CareWell App is running");

function handleClick() {
  alert("welcome to CareWell Clinic");
}

function App() {
  return(
    <div className="App">
      
       <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
       <Route path="/departments" element={<Departments />} />
       <Route path="/departments/:id" element={<DepartmentDetail />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
    
  )
  

}

export default App;