const { formatYen } = require("../shared/format/money");

const printReceipt = (receipt) => `Received ${formatYen(receipt.amount)} from ${receipt.customer}`;

module.exports = { printReceipt };
