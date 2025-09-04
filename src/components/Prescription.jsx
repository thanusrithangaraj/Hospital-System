import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Prescription() {
  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Prescription Form</h2>
        <form>
          <div className="mb-3">
            <label className="form-label">Medicine Name</label>
            <input type="text" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Total Quantity</label>
            <input type="number" className="form-control" />
          </div>

          <div className="mb-3">
            <label className="form-label">Comments</label>
            <textarea className="form-control"></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label d-block">Dosage Timing</label>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="morning" />
              <label className="form-check-label" htmlFor="morning">Morning</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="afternoon" />
              <label className="form-check-label" htmlFor="afternoon">Afternoon</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="night" />
              <label className="form-check-label" htmlFor="night">Night</label>
            </div>
          </div>

          {/* Centered smaller button */}
          <div className="d-flex justify-content-center">
            <button type="submit" className="btn btn-primary px-4">
              Save Prescription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
