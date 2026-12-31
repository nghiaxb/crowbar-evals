let fixed = null;

module.exports = {
  now: () => fixed ?? new Date().toISOString(),
  setNow: (iso) => (fixed = iso),
};
