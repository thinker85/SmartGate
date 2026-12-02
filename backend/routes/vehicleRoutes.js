
const express = require("express");
const router = express.Router();

const Vehicle = require("../models/Vehicle");
const VehicleAlert = require("../models/VehicleAlert");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/register",
  authMiddleware,
  roleMiddleware("resident"),
  async (req, res) => {
    try {
      const { vehicleNumber, vehicleType } = req.body;

      if (!vehicleNumber || !vehicleType) {
        return res.status(400).json({
          message: "Vehicle number and type are required",
        });
      }

      // Normalize vehicle number
      const normalizedNumber = vehicleNumber
        .replace(/\s+/g, "")
        .toUpperCase();

      // Check if vehicle is already registered
      const existingVehicle = await Vehicle.findOne({
        vehicleNumber: normalizedNumber,
      });

      if (existingVehicle) {
        return res.status(409).json({
          message: "This vehicle is already registered",
        });
      }

      // Save vehicle with authenticated resident's ID
      const vehicle = new Vehicle({
        vehicleNumber: normalizedNumber,
        vehicleType,
        owner: req.user.id,
      });

      await vehicle.save();

      return res.status(201).json({
        message: "Vehicle registered successfully",
        vehicle,
      });
    } catch (error) {
      // Handle duplicate-key errors, including concurrent requests
      if (error.code === 11000) {
        return res.status(409).json({
          message: "This vehicle is already registered",
        });
      }

      console.error("Vehicle registration error:", error);

      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);


router.get(
  "/search",
  authMiddleware,
  async (req, res) => {
    try {
      const { vehicleNumber } = req.query;

      if (!vehicleNumber) {
        return res.status(400).json({
          message: "Vehicle number is required",
        });
      }

      const normalizedNumber = vehicleNumber
        .replace(/\s+/g, "")
        .toUpperCase();

      const vehicle = await Vehicle.findOne({
        vehicleNumber: normalizedNumber,
      }).populate({
        path: "owner",
        select: "fullName tower flatNumber",
      });

      if (!vehicle) {
        return res.status(404).json({
          message: "Vehicle not found",
        });
      }

      return res.status(200).json({
        message: "Vehicle found successfully",
        vehicle: {
          vehicleNumber: vehicle.vehicleNumber,
          vehicleType: vehicle.vehicleType,
          ownerName: vehicle.owner.fullName,
          tower: vehicle.owner.tower,
          flatNumber: vehicle.owner.flatNumber,
        },
      });
    } catch (error) {
      console.error("Vehicle search error:", error);

      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);


router.post("/alert", authMiddleware, async (req, res) => {
  try {
    const { vehicleNumber, message } = req.body;

    if (
      typeof vehicleNumber !== "string" ||
      !vehicleNumber.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        message: "Vehicle number and message are required",
      });
    }

    const normalizedNumber = vehicleNumber
      .replace(/\s+/g, "")
      .toUpperCase();

    const vehicle = await Vehicle.findOne({
      vehicleNumber: normalizedNumber,
    });

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    const alert = await VehicleAlert.create({
      senderId: req.user.id,
      ownerId: vehicle.owner,
      vehicleNumber: normalizedNumber,
      message: message.trim(),
    });

    const userSockets = req.app.get("userSockets");
const io = req.app.get("io");

const ownerId = vehicle.owner.toString();
const ownerSocketId = userSockets?.get(ownerId);

if (ownerSocketId && io) {
  io.to(ownerSocketId).emit("vehicle-alert", {
    alertId: alert._id.toString(),
    vehicleNumber: alert.vehicleNumber,
    message: alert.message,
  });

  console.log("Vehicle alert sent to owner");
} else {
  console.log("Owner is offline or socket is unavailable");
}

    return res.status(201).json({
      message: "Vehicle alert created successfully",
      alert,
    });
  } catch (error) {
    console.error("Vehicle alert error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});

router.get("/my-alerts", authMiddleware, async (req, res) => {
  try {
    const alerts = await VehicleAlert.find({
      ownerId: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Vehicle alerts fetched successfully",
      count: alerts.length,
      alerts,
    });
  } catch (error) {
    console.error("Fetch vehicle alerts error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
});





module.exports = router;
