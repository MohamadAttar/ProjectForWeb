import mysql from "mysql2/promise";

export const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",          // default in XAMPP is empty unless you changed it
  database: "myapp",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
});


import { db } from "./db.js";

app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [result] = await db.query(
      "INSERT INTO users (email, password) VALUES (?, ?)",
      [email, password]
    );

    res.json({ ok: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "DB error" });
  }
});
