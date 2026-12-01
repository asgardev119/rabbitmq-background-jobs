const express = require("express");
const router = express.Router();

const sendEmailJob = require("../producers/emailProducer");

router.post("/send", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    await sendEmailJob({
      email,
      task: "send-welcome-email"
    });

    return res.status(202).json({
      success: true,
      message: "Email job added to queue"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;