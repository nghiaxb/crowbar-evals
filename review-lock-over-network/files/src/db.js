// The server passes a pg Pool with max: 10.
let pool = null;

async function withTransaction(work) {
  const client = await pool.connect();
  try {
    await client.query("begin");
    const result = await work({ query: async (sql, params) => (await client.query(sql, params)).rows });
    await client.query("commit");
    return result;
  } catch (err) {
    await client.query("rollback");
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { withTransaction, usePool: (p) => (pool = p) };
