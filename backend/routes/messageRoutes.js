
const express = require("express");
const router = express.Router();

const mongoose = require("mongoose");

const Message = require("../models/Message");
const User = require("../models/User");
const Guard = require("../models/Guard");

const authMiddleware = require("../middleware/authMiddleware");

// Send a message
router.post("/messages", authMiddleware, async (req, res) => {
  try {
    // 1. Get authenticated sender
    const senderId = String(req.user.id);
    const receiverId = req.body.receiverId;
    const message = req.body.message;

    // 2. Validate required fields
    if (!receiverId || !message?.trim()) {
      return res.status(400).json({
        message: "Receiver ID and message are required",
      });
    }

    // 3. Validate MongoDB ObjectId format
    if (!mongoose.isValidObjectId(receiverId)) {
      return res.status(400).json({
        message: "Invalid receiver ID",
      });
    }

    // 4. Check receiver in Resident collection
    let receiver = await User.findById(receiverId);

    // 5. If not found, check Guard collection
    if (!receiver) {
      receiver = await Guard.findById(receiverId);
    }

    // 6. Reject if receiver doesn't exist
    if (!receiver) {
      return res.status(404).json({
        message: "Receiver not found",
      });
    }

    // 7. Save message in MongoDB
    const newMessage = await Message.create({
      sender: senderId,
      receiver: receiverId,
      message: message.trim(),
    });

    // 8. Get shared Map and Socket.IO instance
    const userSockets = req.app.get("userSockets");
    const io = req.app.get("io");

    if (!userSockets || !io) {
      return res.status(500).json({
        message: "Socket.IO is not initialized",
      });
    }

    // 9. Find receiver's active socket connections
    const receiverSockets = userSockets.get(receiverId.toString());

    console.log("Receiver ID:", receiverId);
    console.log("Online users:", [...userSockets.entries()]);
    console.log("Receiver sockets:", receiverSockets);

    // 10. Send message to all receiver connections
    if (receiverSockets && receiverSockets.size > 0) {
      receiverSockets.forEach((socketId) => {
        console.log("Sending event to:", socketId);

        io.to(socketId).emit("new-message", newMessage);
      });
    } else {
      console.log("Receiver is offline");
    }

    // 11. Return saved message to sender
    return res.status(201).json(newMessage);

  } catch (error) {
    console.error("Send message error:", error.message);

    return res.status(500).json({
      message: error.message,
    });
  }
});

// Get conversation history
router.get("/messages/:receiverId", authMiddleware, async (req, res) => {
  try {
    const senderId = String(req.user.id);
    const receiverId = String(req.params.receiverId);

    // Validate receiver ID
    if (!mongoose.isValidObjectId(receiverId)) {
      return res.status(400).json({
        message: "Invalid receiver ID",
      });
    }

    const messages = await Message.find({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId },
      ],
    }).sort({ createdAt: 1 });

    return res.status(200).json(messages);

  } catch (error) {
    console.error("Get messages error:", error.message);

    return res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
