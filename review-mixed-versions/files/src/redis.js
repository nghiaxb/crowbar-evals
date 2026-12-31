let current = null;

module.exports = { redis: () => current, useRedis: (r) => (current = r) };
