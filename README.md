# RabbitMQ Background Job Processing System

A Node.js and Express.js backend project that uses RabbitMQ to process background jobs asynchronously.

## Features

- Node.js and Express.js REST APIs
- RabbitMQ message queue integration
- Separate Email and Invoice workers
- Asynchronous background job processing
- Multiple worker support
- Durable queues and message acknowledgment
- Docker Compose setup for RabbitMQ

## Tech Stack

- Node.js
- Express.js
- RabbitMQ
- amqplib
- Docker
- JavaScript

## Project Structure

```text
src/
├── config/
│   └── rabbitmq.js
├── producers/
│   ├── emailProducer.js
│   └── invoiceProducer.js
├── workers/
│   ├── emailWorker.js
│   └── invoiceWorker.js
├── routes/
│   ├── emailRoutes.js
│   └── invoiceRoutes.js
└── server.js

docker-compose.yml
.env.example
.gitignore
```

## Installation

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd R-mq-app
npm install
```

## Start RabbitMQ

Make sure Docker Desktop is running.

```bash
docker compose up -d
```

RabbitMQ Management Dashboard:

http://localhost:15672

Default local credentials (as configured in docker-compose.yml):

- Username: admin
- Password: admin123

## Environment Variables

Create a `.env` file using `.env.example` as a reference.

## Run the Application

Start the API:

```bash
npm run dev
```

Start the Email Worker:

```bash
node src/workers/emailWorker.js
```

Start the Invoice Worker:

```bash
node src/workers/invoiceWorker.js
```

## API Endpoints

### Email Job

`POST /api/email/send`

```json
{
  "email": "asgar@example.com"
}
```

### Invoice Job

`POST /api/invoice/generate`

```json
{
  "orderId": "ORD101",
  "amount": 2500
}
```

## How It Works

1. Client sends a request to the Express API.
2. Producer publishes a job to the appropriate RabbitMQ queue.
3. RabbitMQ stores the message.
4. A dedicated worker consumes the message.
5. Worker processes the task and acknowledges successful completion.

**Note:** Email sending and invoice generation are currently simulated background tasks. Actual email delivery and PDF invoice generation can be integrated later.

## Author

Asgar Ansari

GitHub: https://github.com/asgardev119