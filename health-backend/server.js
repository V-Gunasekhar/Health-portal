import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';

const app = express();

// 1. MIDDLEWARE (Must be before routes)
app.use(cors()); 
app.use(express.json()); 

// 2. DATABASE CONNECTION
const db = mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'Guna@0040',
    database: 'healthPortal' 
});

db.connect((err) => {
    if (err) {
        console.error('❌ Connection Error Detail:', err.message);
        return;
    }
    console.log('✅ Connected to MySQL: healthPortal');
});

// ==========================================

// ==========================================

// GET Route: This sends data TO the React frontend
app.get('/api/appointments', (req, res) => {
    const sql = "SELECT * FROM appointments";
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
});

// POST Route: This receives data FROM the React form
app.post('/api/book', (req, res) => {
    const { doctor, date } = req.body;
    const sql = "INSERT INTO appointments (doctor, date) VALUES (?, ?)";
    db.query(sql, [doctor, date], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.json({ message: "Success", id: result.insertId });
    });
});

// DELETE Route: This deletes ALL appointments (Use with caution!)
app.delete('/api/appointments', (req, res) => {
  db.query("DELETE FROM appointments", (err) => {
    if (err) return res.status(500).send(err);
    res.send("Deleted all records");
  });
});
//delete a single appointment by ID
// 4. DELETE: Remove a specific appointment by ID
app.delete('/api/appointments/:id', (req, res) => {
  const appointmentId = req.params.id; // Captures the ID from the URL
  const sql = "DELETE FROM appointments WHERE id = ?";

  db.query(sql, [appointmentId], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Failed to delete appointment" });
    }

    // Check if any row was actually deleted
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({ message: "Appointment deleted successfully" });
  });
});

// ==========================================

// 4. START SERVER (Always at the very bottom)
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
