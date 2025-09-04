import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Patients() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",
    blood_group: "",
    phone_number: "",
    email: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    allergies: "",
    chronic_conditions: "",
    past_surgeries: "",
    emergency_contact_name: "",
    emergency_contact_relationship: "",
    emergency_contact_phone: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/patients", formData);
      alert("Patient added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding patient");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Register Patient</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        
        {/* First Column */}
        <div className="col-md-6">
          <input className="form-control mb-2" type="text" name="first_name" placeholder="First Name" onChange={handleChange} required />
          <input className="form-control mb-2" type="text" name="last_name" placeholder="Last Name" onChange={handleChange} required />
          <select className="form-control mb-2" name="gender" onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input className="form-control mb-2" type="text" name="date_of_birth" placeholder="Date of Birth" onChange={handleChange} required />
          <input className="form-control mb-2" type="text" name="phone_number" placeholder="Phone Number" onChange={handleChange} required />
          <input className="form-control mb-2" type="email" name="email" placeholder="Email" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="address" placeholder="Address" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="city" placeholder="City" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="state" placeholder="State" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="country" placeholder="Country" onChange={handleChange} />
        </div>

        {/* Second Column */}
        <div className="col-md-6">
          <input className="form-control mb-2" type="text" name="postal_code" placeholder="Postal Code" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="blood_group" placeholder="Blood Group" onChange={handleChange} />
          <textarea className="form-control mb-2" name="allergies" placeholder="Allergies" onChange={handleChange}></textarea>
          <textarea className="form-control mb-2" name="chronic_conditions" placeholder="Chronic Conditions" onChange={handleChange}></textarea>
          <textarea className="form-control mb-2" name="past_surgeries" placeholder="Past Surgeries" onChange={handleChange}></textarea>

          <input className="form-control mb-2" type="text" name="emergency_contact_name" placeholder="Emergency Contact Name" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="emergency_contact_relationship" placeholder="Relationship" onChange={handleChange} />
          <input className="form-control mb-2" type="text" name="emergency_contact_phone" placeholder="Emergency Contact Phone" onChange={handleChange} />
        </div>

        {/* Submit Button Full Width */}
        <div className="col-12">
          <button type="submit" className="btn btn-primary w-100">Submit</button>
        </div>
      </form>
    </div>
  );
}