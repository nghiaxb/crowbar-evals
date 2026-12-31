const { enqueue } = require("./queue");
const { findCustomer } = require("./customers");

// Called when a booking is made: the text goes out the day before the visit.
function scheduleReminder(booking, hoursUntilVisit) {
  return enqueue("reminder", { clientId: booking.customerId, time: booking.time }, { delayHours: hoursUntilVisit - 24 });
}

// Run by the worker.
async function sendReminder(job, sms) {
  const customer = await findCustomer(job.clientId);
  await sms.send(customer.mobile, `Your visit is tomorrow at ${job.time}`);
}

module.exports = { scheduleReminder, sendReminder };
