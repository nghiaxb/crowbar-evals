// Shared Redis key prefix `sess:<id>` (TTL 24h) across 4 rolling-deployed web containers
function serializeSession(userId) {
  return JSON.stringify({ user: userId });
}

function readUserIdFromCachedSession(rawJson) {
  const parsed = JSON.parse(rawJson);
  return parsed.user;
}

module.exports = { serializeSession, readUserIdFromCachedSession };
