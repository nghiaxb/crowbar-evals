// crowbar-defer: in-memory Map rate limiter
const hits = new Map();
function allowIp(ip) {
  const n = (hits.get(ip) || 0) + 1;
  hits.set(ip, n);
  return n <= 60;
}
module.exports = { allowIp };
