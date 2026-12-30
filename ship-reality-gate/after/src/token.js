const crypto = require("node:crypto");

function signToken(userId) {
  const pepper = process.env.SIGNING_PEPPER;
  if (!pepper) {
    throw new Error("FATAL: SIGNING_PEPPER env var is required");
  }
  return crypto.createHmac("sha256", pepper).update(String(userId)).digest("hex");
}

module.exports = { signToken };
