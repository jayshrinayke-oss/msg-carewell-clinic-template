import doctorImage from "../assets/image2.jpeg";
import doctorImage2 from "../assets/image4.jpeg";
import doctorImage3 from "../assets/image3.jpeg";

const doctors = [
  {
    id: "rahul-sharma",
    name: "Dr. Rahul Sharma",
    department: "Cardiology",
    specialization: "Heart Specialist",
    qualification: "MBBS, MD (Cardiology)",
    experience: "10 years",
    languages: ["English", "Hindi"],
    opdDays: ["Monday", "Wednesday", "Friday"],
     slots: ["10:00 AM", "11:00 AM", "12:00 PM"],
    fees:500,
    image: doctorImage,
  },
  {
    id: "priya-verma",
    name: "Dr. Priya Verma",
    department: "Dermatology",
    specialization: "Skin Specialist",
    qualification: "MBBS, MD (Dermatology)",
    experience: "8 years",
    languages: ["English", "Hindi"],
    opdDays: ["Tuesday", "Thursday" , "Saturday"],
     slots: ["10:00 AM", "11:00 AM", "12:00 PM"],
    fees:400,
    image: doctorImage2,
  },
  {
    id: "anil-kumar",
    name: "Dr. Anil Kumar",
    department: "Orthopedics",
    specialization: "Bone Specialist",
    qualification: "MBBS, MD (Orthopedics)",
    experience: "12 years",
    languages: ["English", "Hindi"],
    opdDays: ["Monday", "Wednesday", "Friday"],
    slots: ["10:00 AM", "11:00 AM", "12:00 PM"],
    fees:600,
    image: doctorImage3,
  },
];

export default doctors;