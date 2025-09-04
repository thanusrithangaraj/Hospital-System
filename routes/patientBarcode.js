import express from "express";
import db from "../db.js";

const router = express.Router();

// Get patient details + visits + prescriptions by barcode
router.get("/barcode/:barcode", async (req, res) => {
  const { barcode } = req.params;
  try {
    // 1. Fetch patient
    const patientResult = await db.query(
      "SELECT * FROM patients WHERE barcode_number = $1",
      [barcode]
    );

    if (patientResult.rows.length === 0) {
      return res.status(404).json({ message: "Patient not found" });
    }
    const patient = patientResult.rows[0];

    // 2. Fetch visits for this patient
    const visitsResult = await db.query(
      "SELECT * FROM patient_visit WHERE patient_id = $1 ORDER BY visit_date DESC",
      [patient.patient_id]
    );
    const visits = visitsResult.rows;

    // 3. For each visit, fetch prescriptions
    for (let visit of visits) {
      const prescriptionResult = await db.query(
        "SELECT * FROM prescription WHERE prescription_id = $1",
        [visit.prescription_id]
      );
      visit.prescriptions = prescriptionResult.rows;
    }

    res.json({
      patient,
      visits,
    });
  } catch (err) {
    console.error("Error fetching patient full details:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
