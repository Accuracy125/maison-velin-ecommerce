# Maison Vélin — Luxury E-Commerce (Demo)

A luxury jewelry storefront with a **light boutique** UI, **local catalog images**, a **shopping cart** (`localStorage`), and **sign up / log in** backed by **MySQL** (passwords hashed with bcrypt).

> **Note:** This is a demonstration project. Checkout and the contact form are not connected to real payments or mail servers.

## Project overview

**Maison Vélin** lists watches, bracelets, chains, anklets, rings, earrings, and more. Product data is in `js/products.js`. Cart lines use `maisonVelinCart_v1` in **localStorage**.

**Product photos** live under `assets/catalog/` (JPEG files included in the repo). They load reliably when you open the site through **`npm start`** (recommended) or any static server from the project root. Opening `index.html` directly as `file://` also resolves `assets/catalog/…` paths on disk.

**Accounts** require the **Node.js** app in `server/` plus a **MySQL** database created from `database/schema.sql`.

## Pages

| Page | File | Purpose |
|------|------|---------|
| **Home** | `index.html` | Hero, featured collections, brand story |
| **Shop** | `shop.html` | Product grid, filters, sort |
| **Product** | `product.html?id=…` | Gallery, add to cart |
| **Cart** | `cart.html` | Quantities, remove, demo checkout |
| **About** | `about.html` | Story + contact form (client-side demo) |
| **Log in** | `login.html` | Email/password → session cookie |
| **Sign up** | `signup.html` | Creates row in `users` table |

## Tech stack

- **HTML5 / CSS3 / vanilla JavaScript** (front end)
- **Node.js + Express** — static files + JSON API under `/api/auth/*`
- **MySQL** — `users` table (`email`, `password_hash`, `full_name`, timestamps)
- **express-session** — cookie-based session after login/register
- **bcryptjs** — password hashing
- **Google Fonts** — Cormorant Garamond, Outfit

## How to run locally (full site + auth + images)

### 1. MySQL

1. Install MySQL and start the service.
2. Run the SQL in `database/schema.sql` (creates database `maison_velin` and table `users`).

### 2. Environment

1. Copy `.env.example` to `.env`.
2. Set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and a long random `SESSION_SECRET`.

### 3. Node dependencies and server

From the project folder:

```bash
cd "path/to/My First Html sample project(E-commerce)"
npm install
npm start
```

Open **http://localhost:3000** (default port from `.env` / `PORT`).

- **Sign up** on `/signup.html` — data is validated in the browser and again on the server, then stored in MySQL.
- **Log in** on `/login.html` — same validation rules for email/password on both sides.

### 4. Refreshing catalog photos (optional)

If `assets/catalog/` is missing files, run `scripts/download-catalog.ps1` in PowerShell (uses TLS 1.2 and saves JPEGs from Unsplash). Then keep using paths in `js/products.js` as `assets/catalog/01.jpg`, etc.

## Validation rules (sign up & log in)

Shared between **client** and **server** where applicable:

- **Email** — required, plausible address format, length limits.
- **Password** — minimum 8 characters, at least one letter and one number (sign up and login).
- **Full name** (sign up) — at least 2 characters after trim.
- **Confirm password** (sign up) — must match password.

## Folder structure

```
.
├── index.html, shop.html, product.html, cart.html, about.html
├── login.html, signup.html
├── package.json, .env.example, .gitignore
├── database/
│   └── schema.sql
├── server/
│   ├── index.js       # Express app + static root + session
│   ├── db.js          # mysql2 pool
│   └── routes/
│       └── auth.js    # register, login, logout, me
├── assets/catalog/    # Local product + hero JPEGs
├── scripts/
│   └── download-catalog.ps1
├── css/styles.css
└── js/
    ├── products.js, cart.js, main.js, auth-ui.js
    ├── auth-login.js, auth-signup.js
    ├── shop.js, product.js, cart-page.js, about.js
```

## API (same origin)

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/api/auth/me` | Current user or 401 |
| `POST` | `/api/auth/register` | JSON body: `full_name`, `email`, `password`, `confirm_password` |
| `POST` | `/api/auth/login` | JSON body: `email`, `password` |
| `POST` | `/api/auth/logout` | Ends session |

All auth requests from the browser use `credentials: 'same-origin'` so the session cookie is sent.

## Security notes

- Passwords are **never** stored in plain text; only **bcrypt** hashes.
- Use a strong **`SESSION_SECRET`** in production and **HTTPS** (`COOKIE_SECURE=true` in `.env` when behind TLS).
- This demo does not implement email verification, password reset, or rate limiting — add those before any real launch.

## Browser support

Modern evergreen browsers with JavaScript. Cart data is in **localStorage**; sessions are **HTTP-only cookies** from Express.

## License

Demonstration content. Catalog source photos were downloaded from [Unsplash](https://unsplash.com/) for local use; comply with their license if you redistribute. “Maison Vélin” is a fictional brand for this sample.
