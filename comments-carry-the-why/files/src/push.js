async function pushPrice(client, sku, price) {
  const res = await client.post("/prices", { sku, price });
  if (res.status >= 400) throw new Error(`push failed: ${res.status}`);
  return res.body;
}

module.exports = { pushPrice };
