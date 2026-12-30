const tables = { stock: [], products: [], orders: [], customers: [] };

const table = (name) => tables[name];

module.exports = { table };
