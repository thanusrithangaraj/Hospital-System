// routes/patientHistory.js
import express from "express";
import db from "../db.js";

const router = express.Router();

// Helper to normalize different driver return shapes (pg vs mysql2)
function rowsFrom(res) {
  if (!res) return [];
  if (Array.isArray(res) && Array.isArray(res[0])) return res[0]; // mysql2: [rows, fields]
  if (Array.isArray(res)) return res;                              // custom wrappers
  if (res.rows) return res.rows;                                   // pg: { rows }
  return [];
}

// routes/patientHistory.js
router.get("/api/patient-full-history", async (req, res) => {
  try {
    const patientRes = await db.query(
      `SELECT patient_id, first_name, last_name, gender, blood_group, allergies,
              chronic_conditions, past_surgeries, registration_date
       FROM patients
       ORDER BY patient_id`
    );
    const patientRows = rowsFrom(patientRes);

    const patients = [];

    for (const p of patientRows) {
      // fetch visits + prescriptions for each patient
      const historyRes = await db.query(
        `SELECT 
            v.visit_id,
            v.visit_date,
            v.visit_type,
            v.diagnosis,
            v.other_comments,
            v.prescription_id,
            pr.medicine_name,
            pr.total_quantity,
            pr.comments AS prescription_comments,
            pr.morning,
            pr.afternoon,
            pr.night
         FROM patient_visit v
         LEFT JOIN prescription pr ON pr.prescription_id = v.prescription_id
         WHERE v.patient_id = $1
         ORDER BY v.visit_date DESC, pr.medicine_name`,
        [p.patient_id]
      );
      const historyRows = rowsFrom(historyRes);

      const visitMap = {};
      const visits = [];
      for (const r of historyRows) {
        if (!visitMap[r.visit_id]) {
          visitMap[r.visit_id] = {
            visit_id: r.visit_id,
            visit_date: r.visit_date,
            visit_type: r.visit_type,
            diagnosis: r.diagnosis,
            other_comments: r.other_comments,
            prescription_id: r.prescription_id,
            prescriptions: [],
          };
          visits.push(visitMap[r.visit_id]);
        }
        if (r.prescription_id && r.medicine_name) {
          visitMap[r.visit_id].prescriptions.push({
            prescription_id: r.prescription_id,
            medicine_name: r.medicine_name,
            total_quantity: r.total_quantity,
            comments: r.prescription_comments,
            morning: r.morning,
            afternoon: r.afternoon,
            night: r.night,
          });
        }
      }

      patients.push({ ...p, visits });
    }

    res.json({ patients });
  } catch (err) {
    console.error("Error fetching full history:", err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});


// GET patient by barcode
router.get("/barcode/:barcode", async (req, res) => {
  const { barcode } = req.params;

  try {
    const result = await db.query(
      `SELECT patient_id, first_name, last_name, barcode_number 
       FROM patients 
       WHERE barcode_number = $1`,
      [barcode]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json(result.rows[0]); // return JSON
  } catch (err) {
    console.error("Error fetching patient:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;