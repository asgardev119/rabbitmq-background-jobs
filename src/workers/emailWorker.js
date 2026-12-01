require("dotenv").config();

const {
  connectRabbitMQ,
  getChannel
} = require("../config/rabbitmq");

async function startEmailWorker() {

  await connectRabbitMQ();

  const channel = getChannel();

  await channel.prefetch(5);

  console.log("Email Worker Started");

  channel.consume("email_queue", async (msg) => {

    if (!msg) return;

    try {

      const data = JSON.parse(
        msg.content.toString()
      );

      console.log("Sending email to:", data.email);

      // Simulate email sending
      await new Promise(resolve =>
        setTimeout(resolve, 2000)
      );

      console.log("Email sent successfully");

      channel.ack(msg);

    } catch (error) {

      console.log(error);

      channel.nack(msg, false, false);
    }

  }, { noAck: false });
}

startEmailWorker().catch(console.error);