const crypto = require("node:crypto");

function signToken(userId) {
  return crypto.createHmac("sha256", "legacy-static-key").update(String(userId)).digest("hex");
}

module.exports = { signToken };
