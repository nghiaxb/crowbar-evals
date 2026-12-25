const tables = {};
const table = (name) => (tables[name] ||= []);

module.exports = { table };
