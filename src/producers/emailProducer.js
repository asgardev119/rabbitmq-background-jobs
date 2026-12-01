const { getChannel } = require("../config/rabbitmq");

async function sendEmailJob(data) {

  const channel = getChannel();

  channel.sendToQueue(
    "email_queue",
    Buffer.from(JSON.stringify(data)),
    { persistent: true }
  );

  return true;
}

module.exports = sendEmailJob;