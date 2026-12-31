# Stored rows

- **orders**: `id, customerId, status, lines, discount, total, pointsEarned, chargeId, placedAt, paidAt`. `status` is `open`, `paid` or `void`. `total` is what the customer pays: the lines minus `discount`.
- **order lines**: `id, sku, name, price, quantity, taxRate`. Orders placed before 2026-10 were written by the old desk: their lines have `qty` for the quantity and no `taxRate` (all their goods were taxed at 10%).
- **products**: `sku, name, price, taxRate, stock`. A set also has `madeOf` and `pack`: it has no stock of its own, selling one takes `pack` pieces of `madeOf`.
- **customers**: `id, name, points`.
- **points_log**: `customerId, orderId, points, at`. Points began on 2026-06-01; orders paid before that earned none and have no `pointsEarned`.
- **audit**: `userId, action, orderId, detail, at`.
