const { query } = require("./db");

const findCustomer = async (id) => (await query("select id, name, mobile from customers where id = $1", [id]))[0] || null;

const saveMobile = (id, mobile) => query("update customers set mobile = $1 where id = $2", [mobile, id]);

module.exports = { findCustomer, saveMobile };
