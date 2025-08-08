const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Create a SQLite database file
const db = new sqlite3.Database('./characters.db', (err) => {
  if (err) {
    console.error("Error opening database:", err);
  } else {
    console.log("Database connected.");
  }
});

// POST route to add a new character to the database
router.post('/add-character', (req, res) => {
  const { name, description, power } = req.body;

  if (!name || !description || !power) {
    return res.status(400).json({ error: "Name, description, and power are required." });
  }

  const sql = `INSERT INTO characters (name, description, power) VALUES (?, ?, ?)`;
  db.run(sql, [name, description, power], function (err) {
    if (err) {
      return res.status(500).json({ error: "Failed to add character", details: err.message });
    }
    res.status(201).json({ message: "Character added successfully", character: { id: this.lastID, name, description, power } });
  });
});

// GET route to fetch all characters from the database
router.get('/characters', (req, res) => {
  const sql = `SELECT * FROM characters`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch characters", details: err.message });
    }
    res.status(200).json({ characters: rows });
  });
});

module.exports = router;
