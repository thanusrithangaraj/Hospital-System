import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Patientvisitform() {
  const [searchId, setSearchId] = useState("");
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/patient-full-history/${searchId}`
      );
      if (res.data && res.data.patient) {
        setPatient(res.data.patient);
        setError("");
      } else {
        setPatient(null);
        setError("No patient found with this ID");
      }
    } catch (err) {
      console.error("Error fetching patient:", err);
      setPatient(null);
      setError("Error fetching patient data");
    }
  };

  return (
    <div className="container mt-4">
      <h1>Search Patient</h1>
      {/* Search Box */}
      <div className="d-flex justify-content-center mb-4">
        <div className="card shadow p-3" style={{ maxWidth: "500px", width: "100%" }}>
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              type="text"
              className="form-control me-2"
              placeholder="Enter Patient ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>
      </div>



      {error && <p className="text-danger">{error}</p>}

      {patient && (
        <div className="row">
          {/* Left: 70% — Visit History */}
          <div className="col-md-8">
            <div className="card shadow p-4">
              <h3 className="text-center mb-3">Visit History</h3>

              {(!patient.visits || patient.visits.length === 0) ? (
                <p className="text-muted">No visits recorded</p>
              ) : (
                patient.visits.map((v) => (
                  <div key={v.visit_id} className="mb-4">
                    <div className="border rounded p-3 bg-light">
                      <div className="d-flex justify-content-between flex-wrap">
                        <h6 className="mb-2">
                          {new Date(v.visit_date).toLocaleDateString()} —{" "}
                          {v.visit_type}
                        </h6>
                        {v.prescription_id && (
                          <span className="badge text-bg-secondary">
                            Rx #{v.prescription_id}
                          </span>
                        )}
                      </div>
                      <p className="mb-1">
                        <strong>Diagnosis:</strong> {v.diagnosis}
                      </p>
                      <p className="mb-2">
                        <strong>Comments:</strong> {v.other_comments || "-"}
                      </p>

                      {/* Medicines */}
                      {v.prescriptions && v.prescriptions.length > 0 && (
                        <>
                          <h6 className="mt-3">Prescribed Medicines</h6>
                          <table className="table table-sm table-bordered mb-0">
                            <thead className="table-light">
                              <tr>
                                <th>Medicine</th>
                                <th>Total Qty</th>
                                <th>Comments</th>
                                <th>Timing</th>
                              </tr>
                            </thead>
                            <tbody>
                              {v.prescriptions.map((p, idx) => (
                                <tr key={`${v.visit_id}-${idx}`}>
                                  <td>{p.medicine_name}</td>
                                  <td>{p.total_quantity}</td>
                                  <td>{p.comments || "-"}</td>
                                  <td>
                                    {p.morning ? "Morning " : ""}
                                    {p.afternoon ? "Afternoon " : ""}
                                    {p.night ? "Night" : ""}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right: 30% — Patient Details */}
          <div className="col-md-4">
            <div className="card shadow p-4">
              <h3 className="text-center mb-3">Patient Details</h3>
              <ul className="list-group">
                <li className="list-group-item">
                  <strong>Name:</strong> {patient.first_name} {patient.last_name}
                </li>
                <li className="list-group-item">
                  <strong>Gender:</strong> {patient.gender || "-"}
                </li>
                <li className="list-group-item">
                  <strong>Blood Group:</strong> {patient.blood_group || "-"}
                </li>
                <li className="list-group-item">
                  <strong>Allergies:</strong> {patient.allergies || "-"}
                </li>
                <li className="list-group-item">
                  <strong>Chronic Conditions:</strong>{" "}
                  {patient.chronic_conditions || "-"}
                </li>
                <li className="list-group-item">
                  <strong>Past Surgeries:</strong>{" "}
                  {patient.past_surgeries || "-"}
                </li>
                <li className="list-group-item">
                  <strong>Registration Date:</strong>{" "}
                  {patient.registration_date
                    ? new Date(patient.registration_date).toLocaleDateString()
                    : "-"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
