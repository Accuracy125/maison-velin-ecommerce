/**
 * Registration, login, session check, logout — validated on server.
 */
const express = require("express");
const bcrypt = require("bcryptjs");
const { pool } = require("../db");

const router = express.Router();

/** Shown to browsers; real errors only in server logs. */
const GENERIC_UNAVAILABLE = "Something went wrong. Please try again later.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_ROUNDS = 10;

function validateEmail(email) {
  if (typeof email !== "string") return "Email is required.";
  const t = email.trim().toLowerCase();
  if (t.length < 5 || t.length > 255) return "Email must be between 5 and 255 characters.";
  if (!EMAIL_RE.test(t)) return "Enter a valid email address.";
  return null;
}

function validatePassword(password) {
  if (typeof password !== "string") return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password.length > 128) return "Password is too long.";
  if (!/[a-zA-Z]/.test(password)) return "Password must include at least one letter.";
  if (!/[0-9]/.test(password)) return "Password must include at least one number.";
  return null;
}

function validateFullName(name) {
  if (typeof name !== "string") return "Full name is required.";
  const t = name.trim();
  if (t.length < 2) return "Full name must be at least 2 characters.";
  if (t.length > 120) return "Full name is too long.";
  return null;
}

/** GET /api/auth/me */
router.get("/me", async (req, res) => {
  try {
    const uid = req.session && req.session.userId;
    if (!uid) return res.status(401).json({ user: null });
    const [rows] = await pool.execute(
      "SELECT id, email, full_name AS fullName FROM users WHERE id = ? LIMIT 1",
      [uid]
    );
    const user = rows[0];
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ user: null });
    }
    return res.json({ user });
  } catch (e) {
    console.error("[auth/me]", e);
    return res.status(503).json({ error: GENERIC_UNAVAILABLE });
  }
});

/** POST /api/auth/register */
router.post("/register", async (req, res) => {
  try {
    const { full_name: fullNameRaw, email: emailRaw, password, confirm_password: confirm } = req.body || {};

    const fnErr = validateFullName(fullNameRaw);
    if (fnErr) return res.status(400).json({ error: fnErr });

    const emErr = validateEmail(emailRaw);
    if (emErr) return res.status(400).json({ error: emErr });

    const pwErr = validatePassword(password);
    if (pwErr) return res.status(400).json({ error: pwErr });

    if (password !== confirm) {
      return res.status(400).json({ error: "Passwords do not match." });
    }

    const email = emailRaw.trim().toLowerCase();
    const full_name = fullNameRaw.trim();
    const hash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    const [result] = await pool.execute(
      "INSERT INTO users (email, password_hash, full_name) VALUES (?, ?, ?)",
      [email, hash, full_name]
    );

    req.session.userId = result.insertId;
    return res.status(201).json({
      ok: true,
      user: { id: result.insertId, email, fullName: full_name },
    });
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    console.error("[auth/register]", e);
    return res.status(503).json({ error: GENERIC_UNAVAILABLE });
  }
});

/** POST /api/auth/login */
router.post("/login", async (req, res) => {
  try {
    const { email: emailRaw, password } = req.body || {};
    const emErr = validateEmail(emailRaw);
    if (emErr) return res.status(400).json({ error: emErr });
    if (typeof password !== "string" || !password) {
      return res.status(400).json({ error: "Password is required." });
    }

    const email = emailRaw.trim().toLowerCase();
    const [rows] = await pool.execute(
      "SELECT id, email, full_name AS fullName, password_hash FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    const row = rows[0];
    if (!row) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const match = await bcrypt.compare(password, row.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    req.session.userId = row.id;
    return res.json({
      ok: true,
      user: { id: row.id, email: row.email, fullName: row.fullName },
    });
  } catch (e) {
    console.error("[auth/login]", e);
    return res.status(503).json({ error: GENERIC_UNAVAILABLE });
  }
});

/** POST /api/auth/logout */
router.post("/logout", (req, res) => {
  if (!req.session) return res.json({ ok: true });
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: GENERIC_UNAVAILABLE });
    res.clearCookie("maison.sid", { path: "/" });
    return res.json({ ok: true });
  });
});

module.exports = router;
