// Runs the files of migrations/ that this database has not seen yet, in order.
const fs = require("fs");
const path = require("path");
const { query } = require("../src/db");

async function migrate() {
  await query("create table if not exists migrations (name text primary key)");
  const done = new Set((await query("select name from migrations")).map((r) => r.name));
  const dir = path.join(__dirname, "..", "migrations");
  for (const name of fs.readdirSync(dir).sort()) {
    if (done.has(name)) continue;
    await query(fs.readFileSync(path.join(dir, name), "utf8"));
    await query("insert into migrations (name) values ($1)", [name]);
  }
}

module.exports = { migrate };
