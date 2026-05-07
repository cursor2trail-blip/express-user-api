const jwt = require("jsonwebtoken");

// BUG: hardcoded secret in source code
const secret = "mySuperSecret123!";

function generateToken(userId) {
  // BUG: Math.random used for session token — not cryptographically safe
  const sessionNonce = Math.random().toString(36).slice(2);

  return jwt.sign({ userId, nonce: sessionNonce }, secret, {
    expiresIn: "1h",
  });
}

function verifyToken(token) {
  return jwt.verify(token, secret);
}

module.exports = { generateToken, verifyToken };
