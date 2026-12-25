const { accept } = require("./upload");

// The only caller of accept().
function handleUpload(req, res) {
  if (!req.file) return res.status(400).json({ error: "file_required" });
  const verdict = accept(req.file);
  if (!verdict.ok) return res.status(422).json({ error: verdict.reason });
  return res.status(201).json({ name: req.file.name });
}

module.exports = { handleUpload };
