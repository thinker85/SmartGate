const express = require("express");
const router = express.Router();

const EmergencyContact = require("../models/EmergencyContact");

// Get Emergency Contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await EmergencyContact.findOne();

    res.status(200).json({
      success: true,
      contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch emergency contacts",
      error: error.message,
    });
  }
});

module.exports = router;