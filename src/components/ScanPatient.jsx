import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function PatientSearch() {
  const [barcode, setBarcode] = useState("");
  const [patientData, setPatientData] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  // Auto-focus input
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  // Fetch patient details
  const searchPatient = async (code) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/patients/barcode/${code}`
      );
      setPatientData(res.data);
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setPatientData(null);
      setError("Patient not found or server error");
    }
  };

  // Handle scanner Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchPatient(barcode);
      setBarcode("");
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Search Patient Barcode Number</h3>

      {/* Barcode input */}
      <div className="d-flex justify-content-center mb-3">
        <input
          ref={inputRef}
          type="text"
          className="form-control w-25"   // reduced width from w-50 to w-25
          placeholder="Scan barcode here"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {error && <p className="text-danger text-center">{error}</p>}

      {patientData && (
        <>
 {/* Patient Info + Barcode */}
<div className="row">
  {/* Patient Info */}
  <div className="col-md-8">
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Patient Details</h5>
        <table className="table table-borderless mb-0">
          <tbody>
            <tr>
              {/* Left side */}
              <td>
                <p><strong>Name:</strong> {patientData.patient.first_name}{" "}
                  {patientData.patient.last_name}</p>
                <p><strong>Allergies:</strong> {patientData.patient.allergies || "None"}</p>
                <p><strong>Chronic Conditions:</strong> {patientData.patient.chronic_conditions || "None"}</p>
                <p><strong>Surgery:</strong> {patientData.patient.past_surgeries || "None"}</p>
              </td>

              {/* Right side */}
              <td className="text-end align-top">
                <p><strong>Registration Date:</strong> {patientData.patient.registration_date}</p>
                <p><strong>Patient ID:</strong> {patientData.patient.patient_id}</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  {/* Barcode */}
  <div className="col-md-4">
    <div className="card text-center shadow-sm">
      <div className="card-body">
        <h6>Patient Barcode</h6>
        <img
          src={`http://localhost:5000/api/barcode/${patientData.patient.patient_id}`}
          alt="Patient Barcode"
          className="img-fluid border p-2 bg-white"
        />
      </div>
    </div>
  </div>
</div>


          {/* Patient Visits */}
          <div className="card mt-3 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Patient Visits</h5>

              {patientData.visits.length === 0 ? (
                <p>No visits found</p>
              ) : (
                <table className="table table-striped table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Visit Date</th>
                      <th>Visit Type</th>
                      <th>Diagnosis</th>
                      <th>Comments</th>
                      <th>Prescriptions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patientData.visits.map((visit) => (
                      <React.Fragment key={visit.visit_id}>
                        {/* Visit Row */}
                        <tr>
                          <td>{visit.visit_date}</td>
                          <td>{visit.visit_type}</td>
                          <td>{visit.diagnosis}</td>
                          <td>{visit.other_comments || "None"}</td>
                          <td>
                            {visit.prescriptions.length === 0
                              ? "No prescriptions"
                              : `${visit.prescriptions.length} prescribed`}
                          </td>
                        </tr>

                        {/* Prescriptions Row */}
                        {visit.prescriptions.length > 0 && (
                          <tr className="bg-light">
                            <td colSpan="5">
                              <table className="table table-bordered mb-0">
                                <thead className="table-secondary">
                                  <tr>
                                    <th>Medicine</th>
                                    <th>Quantity</th>
                                    <th>Dosage</th>
                                    <th>Comments</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {visit.prescriptions.map((p, idx) => (
                                    <tr key={idx}>
                                      <td>{p.medicine_name}</td>
                                      <td>{p.total_quantity}</td>
                                      <td>
                                        {p.morning ? "Morning " : ""}
                                        {p.afternoon ? "Afternoon " : ""}
                                        {p.night ? "Night" : ""}
                                      </td>
                                      <td>{p.comments || "None"}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
