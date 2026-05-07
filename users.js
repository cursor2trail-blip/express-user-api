const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /users/search?name=john
router.get("/search", async (req, res) => {
  const name = req.query.name;

  // BUG: SQL injection — user input directly in query string
  const result = await db.query(
    `SELECT * FROM users WHERE name = '${name}'`
  );

  res.json(result.rows);
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const rows = await db.query(
    "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'"
  );

  if (rows.length > 0) res.json({ success: true });
  else res.status(401).json({ error: "Invalid credentials" });
});

module.exports = router;
