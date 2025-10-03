const express = require("express");
const router = express.Router();
const db = require("../config/db.js");
// Post Data
router.post("/save", (req, res) => {
  const { name, email, amount, message , donation_date} = req.body;
  console.log(req.body);
  
  if (!name || !email || !amount || !donation_date) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const query = "INSERT INTO donations (name, email, amount, message, donation_date) VALUES (?, ?, ?, ?,?)";
  db.query(query, [name, email, amount, message, donation_date || ""], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: "Database error" });
    }
    return res.json({ success: true, id: result.insertId });
  });
});

// GET all donation data
router.get("/alldonationdata", (req, res) => {
  const sql = "SELECT * FROM donations ORDER BY id ASC";  
  //  console.log(sql);
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching donations:", err);
      return res.status(500).json({ error: "Database query failed" });
    }
    res.json({ success: true, data: results });
  });
});

module.exports = router;
