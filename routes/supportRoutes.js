const express = require("express");
const router = express.Router();
const Support = require("../models/Support");
const sendEmail = require("../utils/sendEmail");

router.post("/", async (req, res) => {
  try {
    const { email, type, subject, message } = req.body;

    // Save to database
    const newSupport = new Support({ email, type, subject, message });
    await newSupport.save();

    // Send email notification to yourself
    await sendEmail({
      subject: `🛠️ New Support Message: ${subject}`,
      html: `
        <h2>New User Support Message</h2>
        <p><strong>From:</strong> ${email}</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    });

    res.status(200).json({ message: "message and email sent successfully!" });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
