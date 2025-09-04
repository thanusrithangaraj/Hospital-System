import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/patient-full-history/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);

  try {
    // 1. Patient details
    const patientResult = await db.query(
      `SELECT * FROM public.patients WHERE patient_id = $1`,
      [id]
    );
    const patient = patientResult.rows[0];
    if (!patient) {
      return res.json({ patient: null });
    }

    // 2. Visit history
    const visitsQuery = `
      SELECT 
        visit_id,
        visit_date,
        visit_type,
        diagnosis,
        prescription_id,
        other_comments
      FROM public.patient_visit
      WHERE patient_id = $1
      ORDER BY visit_date DESC
    `;
    const visitsResult = await db.query(visitsQuery, [id]);
    const visits = visitsResult.rows;

    // 3. For each visit, fetch prescriptions (using prescription_id)
    for (let v of visits) {
      if (v.prescription_id) {
        const presResult = await db.query(
          `SELECT 
              prescription_id,
              medicine_name,
              total_quantity,
              comments,
              morning,
              afternoon,
              night
           FROM public.prescription
           WHERE prescription_id = $1`,
          [v.prescription_id]
        );
        v.prescriptions = presResult.rows;
      } else {
        v.prescriptions = [];
      }
    }

    // 4. Attach visits to patient
    patient.visits = visits;

    res.json({ patient });
  } catch (err) {
    console.error("Error fetching patient history:", err);
    res.status(500).json({ error: "Failed to fetch patient history" });
  }
});

export default router;