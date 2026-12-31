# SD-31 Refund part of an order

Today the desk can only void a whole order on the day it was paid. Customers also bring back some of the goods, days or months later. The desk needs a refund.

1. A manager refunds a paid order by choosing lines and how many of each come back: `POST /orders/:id/refunds` with `{ lines: [{ lineId, quantity, restock }], requestKey }`. `restock: false` means damaged: the goods do not go back into stock.
2. The answer is `201 { refundId, amount, tax, status }`: the yen paid back, the tax contained in it by rate (`{ "8": 40, "10": 0 }` or without the rates that do not occur), and the order's status.
3. An order can be refunded several times, never more of a line than was bought. What does not add up is refused and changes nothing.
4. The customer gets back what they paid for those goods: an order discount counts for each piece in proportion to its price, each refund is rounded down to a yen, and the refund that brings back the last piece pays whatever is left of the total.
5. When every piece has come back the status is `refunded`. Until then the order stays `paid`.
6. The money goes back to the card. When the card company cannot be reached the desk says so, nothing has changed, and the manager can press the button again.
7. The screen sends the same `requestKey` when a request is repeated. A repeated request pays once and gets the same answer.
8. The customer keeps only the points that the goods they kept would earn.
9. `GET /orders/:id` also returns `refundable`: for each line id, how many pieces can still come back.
10. Every sales figure we show, in yen or in pieces, is after refunds. The order export keeps `total` as it was charged and gets one new column, `refunded`, in yen.
