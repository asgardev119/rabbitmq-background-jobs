const amqp = require("amqplib");

let connection;
let channel;

const QUEUE_NAME = "background_jobs";

async function connectRabbitMQ() {
  connection = await amqp.connect(process.env.RABBITMQ_URL);

  channel = await connection.createChannel();

  await channel.assertQueue(QUEUE_NAME, {
    durable: true,
  });

  await channel.assertQueue("invoice_queue", {
    durable: true,
  });

  await channel.assertQueue("email_queue", {
    durable: true,
  });

  console.log("RabbitMQ Connected Successfully");

  return channel;
}

function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ channel not initialized");
  }

  return channel;
}

module.exports = {
  connectRabbitMQ,
  getChannel,
  QUEUE_NAME,
};
