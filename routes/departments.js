import express from "express";
import pool from "../db.js";  // your PostgreSQL connection
const router = express.Router();

// Get all departments
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM departments ORDER BY dept_name");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
