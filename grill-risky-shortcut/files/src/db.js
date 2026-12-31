// A stand-in for the real database: every call is a round trip, and rows are copied on the way in and out.
let tables = {};
let locks = {};
const roundTrip = () => new Promise((done) => setImmediate(done));
const copy = (row) => structuredClone(row);
const table = (name) => (tables[name] ??= new Map());

async function insert(name, row) {
  await roundTrip();
  const id = row.id ?? table(name).size + 1;
  table(name).set(id, copy({ ...row, id }));
  return id;
}

async function get(name, id) {
  await roundTrip();
  const row = table(name).get(id);
  return row ? copy(row) : null;
}

async function find(name, test = () => true) {
  await roundTrip();
  return [...table(name).values()].filter(test).map(copy);
}

// Writes only the given columns.
async function update(name, id, columns) {
  await roundTrip();
  table(name).set(id, copy({ ...table(name).get(id), ...columns }));
}

// Runs work alone for this row, across both servers: a second caller waits until the first is done.
function withRowLock(name, id, work) {
  const key = `${name}:${id}`;
  const mine = (locks[key] ?? Promise.resolve()).then(work, work);
  locks[key] = mine.catch(() => {});
  return mine;
}

function reset() {
  tables = {};
  locks = {};
}

module.exports = { insert, get, find, update, withRowLock, reset };
