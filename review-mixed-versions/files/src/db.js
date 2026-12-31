// A thin wrapper around the pool. query(sql, params) resolves to the rows.
const { pool } = require("./pool");

const query = async (sql, params = []) => (await pool().query(sql, params)).rows;

module.exports = { query };
