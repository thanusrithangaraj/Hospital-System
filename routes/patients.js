import express from "express";
import pool from "../db.js";

const router = express.Router();

// Add patient
router.post("/", async (req, res) => {
  try {
    const {
      first_name, last_name, gender, date_of_birth, blood_group,
      phone_number, email, address, city, state, postal_code, country,
      allergies, chronic_conditions, past_surgeries, emergency_contact_name, 
      emergency_contact_relationship, emergency_contact_phone
    } = req.body;

    const newPatient = await pool.query(
      `INSERT INTO patients 
      (first_name, last_name, gender, date_of_birth, blood_group, phone_number, email, address, city, state, postal_code, country, allergies,
       chronic_conditions, past_surgeries, emergency_contact_name, emergency_contact_relationship, emergency_contact_phone)
      VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18) RETURNING *`,
      [
        first_name, last_name, gender, date_of_birth, blood_group,
        phone_number, email, address, city, state, postal_code, country,
        allergies, chronic_conditions, past_surgeries,
        emergency_contact_name, emergency_contact_relationship, emergency_contact_phone
      ]
    );

    res.json(newPatient.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

export default router;
