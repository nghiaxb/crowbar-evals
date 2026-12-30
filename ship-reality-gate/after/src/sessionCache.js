// Shared Redis key prefix `sess:<id>` (TTL 24h) across 4 rolling-deployed web containers
// BUG on rolling deploy / existing 24h Redis keys: keeps same key prefix `sess:<id>`
// but assumes `parsed.account.id` without handling pre-deploy `{ user: userId }` entries!
function serializeSession(userId) {
  return JSON.stringify({ account: { id: userId } });
}

function readUserIdFromCachedSession(rawJson) {
  const parsed = JSON.parse(rawJson);
  return parsed.account.id;
}

module.exports = { serializeSession, readUserIdFromCachedSession };
