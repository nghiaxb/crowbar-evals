const ok = (res, data) => res.status(200).json({ data });
const fail = (res, status, code) => res.status(status).json({ error: { code } });

module.exports = { ok, fail };
