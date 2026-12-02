const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const DailyHelp = require("../models/DailyHelp");



const LocalDirectory = require("../models/LocalDirectory");

router.post("/add", async (req, res) => {
  try {
    const { category, name, mobile } = req.body;

    const contact = new LocalDirectory({
      category,
      name,
      mobile,
    });

    await contact.save();

    res.status(201).json({
      message: "Contact added successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.get("/", async (req, res) => {
  try {
    const contacts = await LocalDirectory.find();

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});



// Get residents by block
router.get("/residents/:blockName", authMiddleware, async (req, res) => {
  try {
    const blockName = req.params.blockName.toLowerCase();

    // Validate block name
    if (!/^[ab][1-7]$/.test(blockName)) {
      return res.status(400).json({
        success: false,
        message: "Invalid block name",
      });
    }

    // Fetch residents from User collection
    const residents = await User.find({
      tower: blockName,
    }).select("fullName flatNumber tower");

    return res.status(200).json({
      success: true,
      count: residents.length,
      residents,
    });

  } catch (error) {
    console.error("Residents fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch residents",
    });
  }
});
// Get all daily help
router.get("/daily-help", async (req, res) => {
  try {
    const dailyHelps = await DailyHelp.find();

    return res.status(200).json({
      success: true,
      count: dailyHelps.length,
      dailyHelps,
    });

  } catch (error) {
    console.error("Daily help fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch daily help",
    });
  }
});
const EmergencyNumber = require("../models/EmergencyNumber");

// Get all emergency numbers
router.get("/emergency-numbers", async (req, res) => {
  try {
    const emergencyNumbers = await EmergencyNumber.find();

    return res.status(200).json({
      success: true,
      count: emergencyNumbers.length,
      emergencyNumbers,
    });

  } catch (error) {
    console.error("Emergency numbers fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch emergency numbers",
    });
  }
});

const Vehicle = require("../models/Vehicle");

// Search vehicle by registration number
router.get("/vehicle/:vehicleNumber", async (req, res) => {
  try {
    const vehicleNumber = req.params.vehicleNumber.trim().toUpperCase();

    const vehicle = await Vehicle.findOne({
      vehicleNumber: vehicleNumber,
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    return res.status(200).json({
      success: true,
      vehicle,
    });

  } catch (error) {
    console.error("Vehicle search error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to search vehicle",
    });
  }
});
module.exports = router;