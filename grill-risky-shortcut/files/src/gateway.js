// The card company. The server passes the real client; both calls reject when it cannot be reached.
// A call repeated with the same key moves the money once.
let client = null;

module.exports = {
  useGateway: (c) => (client = c),
  charge: ({ amount, key }) => client.charge({ amount, key }),
  refund: ({ chargeId, amount, key }) => client.refund({ chargeId, amount, key }),
};
