import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'db', 'sqlite.db');

const db = new (sqlite3.verbose()).Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Successfully opened the database at:', dbPath);
    
    // Initialize table
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        name TEXT NOT NULL,
        price REAL NOT NULL
      )`, (err) => {
        if (err) {
          console.error('Error creating table:', err.message);
        } else {
          // Seed data if empty (Spec A6 - 台灣電費歷年調漲數據)
          db.get("SELECT COUNT(*) as count FROM prices", (err, row) => {
            if (row && row.count === 0) {
              const stmt = db.prepare("INSERT INTO prices (date, name, price) VALUES (?, ?, ?)");
              stmt.run("2018-04-01", "平均電價 (調幅 3%)", 2.6253);
              stmt.run("2022-07-01", "平均電價 (調幅 8.4%)", 2.8458);
              stmt.run("2023-04-01", "平均電價 (調幅 11%)", 3.1154);
              stmt.run("2024-04-01", "平均電價 (調幅 11%)", 3.4518);
              stmt.finalize();
              console.log('Electricity history seed data inserted.');
            }
          });
        }
      });
    });
  }
});

export default db;
