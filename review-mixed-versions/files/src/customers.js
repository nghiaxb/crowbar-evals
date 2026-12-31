const { query } = require("./db");

const findCustomer = async (id) => (await query("select id, name, phone from customers where id = $1", [id]))[0] || null;

const savePhone = (id, phone) => query("update customers set phone = $1 where id = $2", [phone, id]);

module.exports = { findCustomer, savePhone };
