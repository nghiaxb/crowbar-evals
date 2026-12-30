// `session.user` comes from the signed cookie: { id, shopId, role }, role is "staff" or "operator".
function requireLogin(req) {
  if (!req.session.user) throw Object.assign(new Error("login required"), { status: 401 });
  return req.session.user;
}

function requireOperator(req) {
  const user = requireLogin(req);
  if (user.role !== "operator") throw Object.assign(new Error("operators only"), { status: 403 });
  return user;
}

module.exports = { requireLogin, requireOperator };
