// Developers run this by hand against their local database.
const args = require("minimist")(process.argv.slice(2));

for (let i = 1; i <= (args.count || 10); i++) {
  console.log(`INSERT INTO orders (shop_id, customer_name) VALUES (1, 'Customer ${i}');`);
}
