require("dotenv").config();

const express = require("express");

const {
  connectRabbitMQ
} = require("./config/rabbitmq");

const jobRoutes = require("./routes/jobRoutes");
const emailRoutes = require("./routes/emailRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

const app = express();

app.use(express.json());


app.use("/api/email", emailRoutes);
app.use("/api/invoice", invoiceRoutes);

app.use("/api/jobs", jobRoutes);

async function startServer() {
  try {
    await connectRabbitMQ();

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();