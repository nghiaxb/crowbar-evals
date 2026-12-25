const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["pdf", "png", "jpg"];

function accept(file) {
  const ext = file.name.split(".").pop();
  if (!ALLOWED.includes(ext)) return { ok: false, reason: "bad_type" };
  if (file.size > MAX_BYTES) return { ok: false, reason: "too_large" };
  return { ok: true };
}

module.exports = { accept, MAX_BYTES };
