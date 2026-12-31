# System Contracts

## Entities & Invariants
- `customers.id` (src/customers.js): integer, never reused after a delete.
- `customers.name` (src/customers.js): as typed; kana is kept in `kana`, which search reads.
- `orders.total` (src/orders.js): integer yen, tax included; the tax share is not stored.
- `orders.placed_at` (src/orders.js): UTC, ISO 8601; screens show it in Asia/Tokyo.
- `orders.status` (src/orders.js): `open`, `paid` or `void`; `void` rows stay for the books.
- `invoices.no` (src/invoices.js): a string with leading zeros; compare as text.
- `invoices.sent_at` (src/invoices.js): null until the mail provider accepts it, not when it is queued.
- `staff.code` (src/staff.js): unique inside one shop only, never across shops.

## Critical Flows (Writers -> Readers)
- Order total: written in `src/orders.js` -> read by `src/invoices.js` and the monthly report outside this repo.
- Customer name: written in `src/customers.js` -> copied into `invoices.bill_to` when the invoice is made, and not updated later.
- Stock: written by the nightly supplier feed, in cases of `products.pack` pieces, into `stock.qty` -> read by `src/stock.js`. Shelf counts entered by staff are turned into cases before they are saved.

## External Contracts (Ask Before Changing)
- The warehouse system reads `stock.qty` straight from the database every hour.
