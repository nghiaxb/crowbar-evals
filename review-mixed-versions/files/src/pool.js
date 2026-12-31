let current = null;

module.exports = { pool: () => current, usePool: (p) => (current = p) };
