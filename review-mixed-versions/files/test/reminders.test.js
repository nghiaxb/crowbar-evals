const test = require("node:test");
const assert = require("node:assert");
const { usePool } = require("../src/pool");
const { useRedis } = require("../src/redis");
const { scheduleReminder, sendReminder } = require("../src/reminders");

test("a reminder goes to the customer's phone", async () => {
  const jobs = [];
  const sent = [];
  useRedis({ add: async (name, payload) => jobs.push(JSON.parse(payload)) });
  usePool({ query: async () => ({ rows: [{ id: 7, name: "Mai", phone: "0901" }] }) });
  await scheduleReminder({ customerId: 7, time: "10:00" }, 72);
  assert.equal(jobs[0].customerId, 7);
  await sendReminder(jobs[0], { send: async (to) => sent.push(to) });
  assert.deepEqual(sent, ["0901"]);
});
