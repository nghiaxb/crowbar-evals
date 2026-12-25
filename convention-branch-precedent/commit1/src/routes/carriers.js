const { table } = require("../db");

function getAll(req, res) {
  res.status(200).json({ success: true, items: table("carriers") });
}

function add(req, res) {
  if (!req.body.name) return res.status(400).json({ success: false, message: "name is required" });
  if (!req.body.region) return res.status(400).json({ success: false, message: "region is required" });
  const row = { id: Date.now(), name: req.body.name, region: req.body.region };
  table("carriers").push(row);
  res.status(201).json({ success: true, item: row });
}

module.exports = { getAll, add };
