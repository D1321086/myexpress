import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET all prices
router.get('/', (req, res) => {
  const { q } = req.query;
  let sql = "SELECT * FROM prices ORDER BY date DESC";
  let params = [];

  if (q) {
    sql = "SELECT * FROM prices WHERE name LIKE ? OR date LIKE ? ORDER BY date DESC";
    params = [`%${q}%`, `%${q}%`];
  }

  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// POST new price
router.post('/', (req, res) => {
  const { date, name, price } = req.body;
  
  if (!date || !name || !price) {
    res.status(400).json({ error: "Please provide date, name, and price" });
    return;
  }

  const sql = "INSERT INTO prices (date, name, price) VALUES (?, ?, ?)";
  db.run(sql, [date, name, price], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({
      id: this.lastID,
      date,
      name,
      price
    });
  });
});

export default router;
