# Shop desk

The back office of a small chain: orders, payment, stock, points and reports. No dependencies; tests: `npm test`.

- Two server processes run at the same time, and several staff use the desk at once.
- Money is whole yen, tax included. Times are stored in UTC; a shop day is a day in Asia/Tokyo.
- `src/api.js` is what the screens call. `docs/data.md` describes the stored rows.
- The accounting office imports the order export by column position.
