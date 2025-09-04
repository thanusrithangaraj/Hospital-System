// App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Departments from "./components/Departments";
import Patients from "./components/Patients";
import Login from "./components/Login";
import Patientvisitform from "./components/Patientvisitform";
import Prescription from "./components/Prescription";
import ScanPatient from "./components/ScanPatient";
import "bootstrap/dist/css/bootstrap.min.css";

function Doctors() { return <h2 className="p-4">Meet Our Doctors</h2>; }
function Appointments() { return <h2 className="p-4">Book an Appointment</h2>; }
function Contact() { return <h2 className="p-4">Contact Us</h2>; }

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/"; // hide on login page

  return (
    <>
      {!hideNavbar && <Navbar />}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/patient-visit" element={<Patientvisitform />} />
          <Route path="/prescription" element={<Prescription />} />
          <Route path="/scan-patient" element={<ScanPatient />} />

        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </Router>
  );
}
