/**
 * Serves the static site from the project root and exposes /api/auth/* for MySQL-backed accounts.
 */
require("dotenv").config();
const path = require("path");
const express = require("express");
const session = require("express-session");
const authRoutes = require("./routes/auth");

const ROOT = path.join(__dirname, "..");
const PORT = Number(process.env.PORT) || 3000;

if (process.env.DB_PASSWORD === undefined) {
  console.warn("[env] DB_PASSWORD is not set — add it to .env if MySQL root uses a password.");
}

const app = express();

app.use(express.json());

app.use(
  session({
    name: "maison.sid",
    secret: process.env.SESSION_SECRET || "dev-only-change-me-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.COOKIE_SECURE === "true",
    },
  })
);

app.use("/api/auth", authRoutes);

app.use(express.static(ROOT, { extensions: ["html"] }));

app.listen(PORT, () => {
  console.log(`Maison Vélin server at http://localhost:${PORT}`);
  console.log("Use MySQL + database/schema.sql, then copy .env.example to .env");
});
