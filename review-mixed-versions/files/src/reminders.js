const { enqueue } = require("./queue");
const { findCustomer } = require("./customers");

// Called when a booking is made: the text goes out the day before the visit.
function scheduleReminder(booking, hoursUntilVisit) {
  return enqueue("reminder", { customerId: booking.customerId, time: booking.time }, { delayHours: hoursUntilVisit - 24 });
}

// Run by the worker.
async function sendReminder(job, sms) {
  const customer = await findCustomer(job.customerId);
  await sms.send(customer.phone, `Your visit is tomorrow at ${job.time}`);
}

module.exports = { scheduleReminder, sendReminder };
