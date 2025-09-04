import express from "express";
import db from "../db.js"; // DB connection

const router = express.Router();

router.post("/", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = $1 AND password = $2";
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.error("Error in login query:", err);
      return res.status(500).json({ success: false, message: "Server error" });
    }

    if (result.rows.length > 0) {
      const user = result.rows[0];
      let role = "doctor"; // default

      // ✅ Hardcode role based on username
      if (user.username === "admin") role = "admin";
      if (user.username === "doctor") role = "doctor";

      return res.json({
        success: true,
        role: role,
        message: "Login successful",
      });
    } else {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }
  });
});

export default router;
