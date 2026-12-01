const { getChannel } = require("../config/rabbitmq");

async function sendInvoiceJob(data) {

  const channel = getChannel();

  channel.sendToQueue(
    "invoice_queue",
    Buffer.from(JSON.stringify(data)),
    { persistent: true }
  );

  return true;
}

module.exports = sendInvoiceJob;