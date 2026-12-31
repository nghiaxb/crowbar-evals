const URL = "https://api.cards.example/v1/charges";

async function createCharge(charge) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.CARDS_KEY}` },
    body: JSON.stringify(charge),
  });
  if (!res.ok) throw new Error(`charge_failed_${res.status}`);
  return res.json();
}

module.exports = { createCharge };
