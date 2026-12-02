const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Visitor = require("../models/Visitor");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/visitor-entry",
  authMiddleware,
  roleMiddleware("guard"),
  async (req, res) => {
    try {
      const {
        visitorName,
        visitorPhone,
        purpose,
        flatNumber,
        tower,
      } = req.body;

      // Step 1: Find resident using tower and flat number
      const resident = await User.findOne({
        flatNumber,
        tower,
      });

      if (!resident) {
        return res.status(404).json({
          message: "Resident not found for this flat and tower",
        });
      }

      // Step 2: Create visitor document
      const visitor = new Visitor({
        visitorName,
        visitorPhone,
        purpose,
        flatNumber,
        tower,
        residentId: resident._id,
        createdBy: req.user.id,
      });

      // Step 3: Save visitor in MongoDB
      await visitor.save();

      console.log("Visitor entry saved:", visitor._id);

      // Step 4: Get Socket.IO instance and user socket map
      const userSockets = req.app.get("userSockets");
      const io = req.app.get("io");

      // Step 5: Find resident's socket
      const residentId = resident._id.toString();
      const residentSocketId = userSockets?.get(residentId);

      console.log("Resident ID:", residentId);
      console.log("Resident socket ID:", residentSocketId);
      console.log("IO available:", Boolean(io));

      // Step 6: Notify resident if online
      if (residentSocketId && io) {
        io.to(residentSocketId).emit("visitor-request", {
          visitorId: visitor._id,
          visitorName: visitor.visitorName,
          visitorPhone: visitor.visitorPhone,
          purpose: visitor.purpose,
          tower: visitor.tower,
          flatNumber: visitor.flatNumber,
          status: visitor.status,
        });

        console.log("VISITOR EVENT EMITTED");
      } else {
        console.log(
          "Resident is offline or socket connection is unavailable"
        );
      }

      // Step 7: Return success response
      return res.status(201).json({
        message: "Visitor entry created successfully",
        visitor,
      });
    } catch (error) {
      console.error("Visitor entry error:", error);

      if (error.name === "ValidationError") {
    return res.status(400).json({
      message: error.message,
    });
  }

      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);



router.patch(
  "/:visitorId/status",
  authMiddleware,
  roleMiddleware("resident"),
  async (req, res) => {
    try {
      const { visitorId } = req.params;
      const { status } = req.body;

      // Validate the requested status
      if (!["approved", "rejected"].includes(status)) {
        return res.status(400).json({
          message: "Status must be approved or rejected",
        });
      }
      
      if (!mongoose.isValidObjectId(visitorId)) {
  return res.status(400).json({
    message: "Invalid visitor ID",
  });
}



      // Find the visitor document
      const visitor = await Visitor.findById(visitorId);


      if (!visitor) {
        return res.status(404).json({
          message: "Visitor request not found",
        });
      }

      // Verify that this request belongs to the logged-in resident
      if (visitor.residentId.toString() !== req.user.id) {
        return res.status(403).json({
          message: "You cannot update another resident's visitor request",
        });
      }

      // Only pending requests can be updated
      if (visitor.status !== "pending") {
        return res.status(400).json({
          message: "This visitor request has already been decided",
        });
      }

      // Update the document
      visitor.status = status;
      visitor.approvedAt =
        status === "approved" ? new Date() : null;

      await visitor.save();

      
const userSockets = req.app.get("userSockets");
const io = req.app.get("io");

// Get guard's ID from the visitor document
const guardId = visitor.createdBy.toString();

// Find the guard's active socket ID
const guardSocketId = userSockets?.get(guardId);

if (guardSocketId && io) {
  io.to(guardSocketId).emit("visitor-decision", {
    visitorId: visitor._id.toString(),
    status: visitor.status,
    flatNumber: visitor.flatNumber,
    tower: visitor.tower,
  });

  console.log("Visitor decision sent to guard");
} else {
  console.log("Guard is offline or socket is unavailable");
}


      return res.status(200).json({
        message: `Visitor request ${status} successfully`,
        visitor,
      });
    } catch (error) {
      console.error("Visitor status update error:", error);

      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);
  
router.get(
  "/my-visitors",
  authMiddleware,
  roleMiddleware("guard"),
  async (req, res) => {
    try {
      const guardId = req.user.id;

      const visitors = await Visitor.find({
        createdBy: guardId,
      }).sort({ createdAt: -1 });

      return res.status(200).json({
        message: "Visitor history fetched successfully",
        count: visitors.length,
        visitors,
      });
    } catch (error) {
      console.error("Visitor history error:", error);

      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);




module.exports = router;