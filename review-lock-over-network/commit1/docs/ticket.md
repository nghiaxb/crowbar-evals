# SH-14 Pay by card

- A customer pays an open order by card. The order becomes `paid` and keeps the charge id.
- An order is never charged twice, also when the customer presses Pay in two tabs.
- The product's `sold` count goes up by the ordered quantity.
