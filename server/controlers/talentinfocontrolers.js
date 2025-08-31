
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import mysql from "mysql";

const saltRounds = 10;

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: 'talentlink'
});

db.connect((error) => {
  if (error) {
    console.log(error);
  } else {
    console.log("Database connected");
  }
});


export const addcv = (req, res) => {
  const { photo, name, job, email, password, phone } = req.body;

  if (!photo || !name || !job || !email || !password || !phone) {
    return res
      .status(400)
      .json({ error: "photo, name, job, email, password & phone are all required" });
  }

  bcrypt.hash(password.toString(), saltRounds, (err, hashedPassword) => {
    if (err) {
      console.error("Password hashing error:", err);
      return res.status(500).json({ error: "Password hashing failed" });
    }

    const sql = `
      INSERT INTO users (photo, name, job, email, password, phone)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const vals = [photo, name, job, email, hashedPassword, phone];

    db.query(sql, vals, (err, result) => {
      if (err) {
        console.error("CV INSERT ERROR:", err);
        return res.status(500).json({ error: err.message });
      }

      console.log("CV added for user:", email);
      return res.json({ status: "success" });
    });
  });
};

export const getcv = (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("CV FETCH ERROR:", err);
      return res.status(500).json({ error: "Failed to fetch CVs" });
    }
    return res.json({ status: "success", data: result });
  });
};

export const searchcv = (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: "Search query is required" });
  }

  const sql = `
    SELECT * FROM users
    WHERE name LIKE ? OR job LIKE ? OR email LIKE ?
  `;
  const searchPattern = `%${query}%`;
  const vals = [searchPattern, searchPattern, searchPattern];

  db.query(sql, vals, (err, result) => {
    if (err) {
      console.error("CV SEARCH ERROR:", err);
      return res.status(500).json({ error: "Failed to search CVs" });
    }
    return res.json({ status: "success", data: result });
  });
}