const express = require("express");
const router = express.Router();

const sendInvoiceJob = require("../producers/invoiceProducer");

router.post("/generate", async (req, res) => {
  try {
    const { orderId, amount } = req.body;

    if (!orderId || amount === undefined) {
      return res.status(400).json({
        success: false,
        message: "Order ID and amount are required"
      });
    }

    await sendInvoiceJob({
      orderId,
      amount,
      task: "generate-invoice"
    });

    return res.status(202).json({
      success: true,
      message: "Invoice job added to queue"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;