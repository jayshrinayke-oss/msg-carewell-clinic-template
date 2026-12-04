import './BookAppointment.css';
import {useState, useRef} from 'react';
import {useLocation} from 'react-router-dom';
import doctors from "../data/doctors.js";

function BookAppointment(){

  const location = useLocation();
  const doctorId = location.state?.doctorId;
   const department = location.state?.department;

  const [formData, setFormData] = useState({
    department:  department || '',
    doctor:  doctorId || '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: ''
  });

  const [step, setStep] = useState(1);
  const [showSummary, setShowSummary] =useState(false);
   const formRef = useRef(null);
function handleInputChange(event) {
  const { name, value } = event.target;

  setFormData(prevState => ({
    ...prevState,
    [name]: value,
   ...(name === "department" && { doctor: "", time: "" }),
   ...(name === "doctor" && { time: "" }),
   ...(name === "date" && { time: "" }) 
  }));
}

  function handleNext(){
    if(!formRef.current.checkValidity()){
        formRef.current.reportValidity();
        return;
    }
    if (step === 3 && !isDoctorAvailable) {
  alert("Doctor is not available on this day. Please select another date.");
  return;
}
    setStep(step + 1);
  }

  function handleBck(){
    setStep(step - 1);
  }

 function handleSubmit(event) {
  event.preventDefault();

  if (
    !formData.department ||
    !formData.doctor ||
    !formData.date ||
    !formData.time ||
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.phone.trim()
  ) {
    alert("Please fill all appointment details!");
    return;
  }

  alert("Appointment booked successfully!");
  setFormData({
    department: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: ''
  })
  setStep(1);
  setShowSummary(false);
}

   

   const selectedDoctor = doctors.find(doctor => doctor.id === formData.doctor);
 
   const today = new Date();
const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
const selectedDay = formData.date
  ? new Date(formData.date + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "long"
    })
  : "";
  const isDoctorAvailable = selectedDoctor?.opdDays?.includes(selectedDay);

    return (
        <div className="book-appointment">
            
            <h1>Book Appointment</h1>

           {showSummary && (
         <>
    <h2>Appointment Summary</h2>
    <p>Department: {formData.department.charAt(0).toUpperCase() + formData.department.slice(1)}</p>
    <p>Doctor: {selectedDoctor ? selectedDoctor.name : formData.doctor}</p>
    <p>Specialization: {selectedDoctor?.specialization}</p>
    <p>Qualification: {selectedDoctor?.qualification}</p>
    <p>Experience: {selectedDoctor?.experience}</p>
    <p>Consultation Fees: ₹{selectedDoctor?.fees}</p>
    <p>OPD Days: {selectedDoctor?.opdDays?.join(", ")}</p>
   <p>Languages: {selectedDoctor?.languages?.join(", ")}</p>
    <p>Date: {new Date(formData.date + "T00:00:00").toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric"
  })}</p>
    <p>Time: {formData.time}</p>
    <p>Patient Name: {formData.name}</p>
    <p>Patient Email: {formData.email}</p>
    <p>Patient Phone: {formData.phone}</p>

    <button type="button" onClick={() => setShowSummary(false)}>Back to Edit</button>
  

     <button type="button" onClick={(event) => handleSubmit(event)}>Confirm Appointment</button>
      </>
            )}
            <p>Welcome to the Book Appointment page!</p>

         { !showSummary && (
            

            <form ref={formRef} onSubmit={handleSubmit}>
               

                {step === 1 && (
                    <>
            <label htmlFor="department">Select Department:</label>
            <select required id="department" name="department" value={formData.department} onChange={handleInputChange}>
               <option value="">-- Select --</option>
                <option value="cardiology">Cardiology</option>
                <option value="dermatology">Dermatology</option>
                <option value="orthopedics">Orthopedics</option>
                <option value="neurology">Neurology</option>
            </select>

            </>
            )}
        
             {step === 2 && (
  <>
    <label htmlFor="doctor">Select Doctor:</label>

    <select
      required
      id="doctor"
      name="doctor"
      value={formData.doctor}
      onChange={handleInputChange}
    >
      <option value="">-- Select --</option>

      {doctors
  .filter(doctor => doctor.department.toLowerCase() === formData.department)
  .map(doctor => (
    <option key={doctor.id} value={doctor.id}>
      {doctor.name}
    </option>
  ))}
    </select>
  </>
)}
        
              {step === 3 && (
                <>
            <label htmlFor="date">Select Date:</label>
            <input required type="date" id="date" name="date" value={formData.date} onChange={handleInputChange} min={minDate} />
             <p>Minimum date: {minDate}</p>

              {formData.date && !isDoctorAvailable && (
             <p className="error-message"> Doctor is not available on this day. Please select another date. </p>
)}
           <label htmlFor="time">Select Time:</label>

   <select required id="time" name="time" value={formData.time} onChange={handleInputChange}>
  <option value="">-- Select Time --</option>

    {isDoctorAvailable && selectedDoctor?.slots?.map(slot => (
  <option key={slot} value={slot}> {slot} </option>
))}
</select>
                </>
              )}

              {step === 4 && (
                <>
            <label htmlFor="name">Patient Name:</label>
            <input required type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} />

            <label htmlFor="email">Patient Email:</label>
            <input required type="email" id="email" name="email" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" value={formData.email} onChange={handleInputChange} />

            <label htmlFor="phone">Patient Phone:</label>
            <input required type="tel" id="phone" name="phone" pattern="[0-9]{10}"  maxLength="10"  title="Please enter a 10-digit mobile number" value={formData.phone} onChange={handleInputChange} />

           
               
              <button type="button" onClick={() =>{
                if(!formRef.current.checkValidity()){
                    formRef.current.reportValidity();
                    return;
              }
                 setShowSummary(true)}}>Review Appointment</button>
              </>
              )}
                
                {step >1 &&(
                  <button type="button"  className="next-btn" onClick={handleBck}>Back</button>
                )}


             {step < 4 && (
                  <button type="button"   className="next-btn" onClick={handleNext}>Next</button>
                    )}

         
            </form>
         )}
        </div>
    );
}
export default BookAppointment;