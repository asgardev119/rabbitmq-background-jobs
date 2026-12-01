const {
  getChannel,
  QUEUE_NAME
} = require("../config/rabbitmq");

async function publishJob(jobData) {
  const channel = getChannel();

  const message = {
    id: Date.now().toString(),
    ...jobData,
    createdAt: new Date()
  };

  channel.sendToQueue(
    QUEUE_NAME,
    Buffer.from(JSON.stringify(message)),
    {
      persistent: true
    }
  );

  console.log("Job added to queue:", message.id);

  return message;
}

module.exports = publishJob;