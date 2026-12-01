require("dotenv").config();

const {
  connectRabbitMQ,
  QUEUE_NAME
} = require("../config/rabbitmq");

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function startWorker() {
  const channel = await connectRabbitMQ();

  // Maximum 5 unacknowledged messages
  await channel.prefetch(5);
  console.log("Worker started...");

  channel.consume(
    QUEUE_NAME,
    async (message) => {
      if (!message) return;

      const job = JSON.parse(
        message.content.toString()
      );

      try {
        console.log("Processing job:", job.id);

        // Simulate background task
        await sleep(2000);

        console.log("Job completed:", job.id);

        // Confirm successful processing
        channel.ack(message);

      } catch (error) {
        console.error("Job failed:", error);

        // Reject message without requeueing
        channel.nack(message, false, false);
      }
    },
    {
      noAck: false
    }
  );
}

startWorker().catch(console.error);