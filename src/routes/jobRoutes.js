const express = require("express");
const router = express.Router();

const publishJob = require("../producers/jobProducer");

router.post("/create", async (req, res) => {
  try {
    const { email, task } = req.body;

    if (!email || !task) {
      return res.status(400).json({
        success: false,
        message: "Email and task are required"
      });
    }

    const job = await publishJob({
      email,
      task
    });

    res.status(202).json({
      success: true,
      message: "Job added to background queue",
      job
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;