require("dotenv").config();

const {
  connectRabbitMQ,
  getChannel
} = require("../config/rabbitmq");

async function startInvoiceWorker() {

  await connectRabbitMQ();

  const channel = getChannel();

  await channel.prefetch(5);

  console.log("Invoice Worker Started");

  channel.consume("invoice_queue", async (msg) => {

    if (!msg) return;

    try {

      const data = JSON.parse(
        msg.content.toString()
      );

      console.log("Generating invoice:", data.orderId);

      // Simulate invoice generation
      await new Promise(resolve =>
        setTimeout(resolve, 3000)
      );

      console.log("Invoice generated successfully");

      channel.ack(msg);

    } catch (error) {

      console.log(error);

      channel.nack(msg, false, false);
    }

  }, { noAck: false });
}

startInvoiceWorker().catch(console.error);