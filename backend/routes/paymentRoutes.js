
const express = require("express");
const router = express.Router();

const Donation = require("../models/Donation");
const razorpay = require("../config/razorpay");
const authMiddleware = require("../middleware/authMiddleware");

// Create Donation Order
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { amount } = req.body;

    // Validate amount
    if (
      typeof amount !== "number" ||
      !Number.isInteger(amount) ||
      amount <= 0
    ) {
      return res.status(400).json({
        message: "Please provide a valid amount",
      });
    }

    // Create Donation record
    const donation = await Donation.create({
      resident: req.user.id,
      amount,
    });

    // Create Razorpay Order
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: donation._id.toString(),
    });

    // Save Razorpay Order ID
    donation.razorpayOrderId = order.id;
    donation.status = "pending";

    await donation.save();

    res.status(201).json({
      message: "Donation order created successfully",
      donationId: donation._id,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Create Order Error:", error);

    res.status(500).json({
      message: "Unable to create donation order",
    });
  }
});

module.exports = router;
