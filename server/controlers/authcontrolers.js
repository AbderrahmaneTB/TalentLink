import mysql from "mysql";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import sendEmail from "../utils/sendmail.js";
import { BASE_URL } from "../config/env.js"; 

const salt = 10;
const FRONTEND_URL = 'http://localhost:3001'; 

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "authtalent",
});

db.connect(err => {
  if (err) console.error("DB connection error:", err);
  else console.log("✅ Connected to MySQL");
});


export const signup = (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "All fields are required" });

  bcrypt.hash(password, salt, (err, hashed) => {
    if (err) return res.status(500).json({ error: "Hashing failed" });

    const token = crypto.randomBytes(32).toString("hex");

    db.query(
      `INSERT INTO pending_users (name, email, password, token) VALUES (?, ?, ?, ?)`,
      [name, email, hashed, token],
      async (err) => {
        if (err) return res.status(409).json({ error: "Email already in use" });

        const verifyLink = `${BASE_URL}/auth/verify/${token}`;
        try {
          await sendEmail(
            email,
            "Verify your email",
            `Hi ${name},\n\nPlease click this link to verify your account:\n${verifyLink}`
          );
          return res.status(200).json({
            status: "pending",
            message: "Check your email to verify your account",
          });
        } catch (e) {
          console.error("Email error:", e);
          return res.status(500).json({ error: "Failed to send verification email" });
        }
      }
    );
  });
};


export const verifyEmail = (req, res) => {
  const { token } = req.params;

  db.query(
    "SELECT id, name, email, password FROM pending_users WHERE token = ?",
    [token],
    (err, rows) => {
      if (err || rows.length === 0) {
        return res.redirect(`${FRONTEND_URL}/auth/verify-fail`);
      }

      const pu = rows[0];
      db.query(
        `INSERT INTO usersinfo (name, email, password, verified) VALUES (?, ?, ?, 1)`,
        [pu.name, pu.email, pu.password],
        (err) => {
          if (err) {
            console.error("User insert error:", err);
            return res.redirect(`${FRONTEND_URL}/auth/verify-fail`);
          }

          db.query("DELETE FROM pending_users WHERE id = ?", [pu.id]);
          return res.redirect(`http://localhost:8081/home`);
        }
      );
    }
  );
};


export const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email & password are required" });

  db.query("SELECT * FROM usersinfo WHERE email = ?", [email], (err, data) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (data.length === 0) return res.status(404).json({ error: "Email not found" });

    const user = data[0];
    if (!user.verified) return res.status(403).json({ error: "Please verify your email" });

    bcrypt.compare(password, user.password, (err, match) => {
      if (err) return res.status(500).json({ error: "Password check failed" });
      if (!match) return res.status(401).json({ error: "Incorrect password" });

      const token = jwt.sign({ name: user.name }, "jwt-secret-key-abdo", { expiresIn: "1d" });
      res.cookie("token", token);
      return res.json({ status: "success" });
    });
  });
};

export const logout = (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  };

  res.clearCookie('token', cookieOptions);
  return res.status(200).json({ status: 'success' });
};

export const getuser = (req, res) => {
  db.query("SELECT * FROM usersinfo WHERE name = ?", [req.name], (err, data) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (data.length === 0) return res.status(404).json({ error: "User not found" });

    return res.json({ status: "success", data: data[0] });
  });
};
