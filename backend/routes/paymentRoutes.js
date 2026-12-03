
const express = require("express");
const router = express.Router();
const crypto = require("crypto");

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


router.post("/verify", authMiddleware, async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  // 1. Find Donation using Razorpay Order ID
  const donation = await Donation.findOne({
    razorpayOrderId: razorpay_order_id,
  });

  // 2. Check donation ownership
  if (!donation || donation.resident.toString() !== req.user.id) {
    return res.status(404).json({
      message: "Donation not found",
    });
  }

  // 3. Generate expected signature
  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  // 4. Verify signature
  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({
      message: "Invalid payment signature",
    });
  }

  // 5. Fetch payment details from Razorpay
  const payment = await razorpay.payments.fetch(razorpay_payment_id);

  // 6. Check payment status and order ID
  if (
    payment.status !== "captured" ||
    payment.order_id !== razorpay_order_id
  ) {
    return res.status(400).json({
      message: "Payment not captured",
    });
  }

  // 7. Update Donation document
  donation.razorpayPaymentId = razorpay_payment_id;
  donation.status = "success";

  await donation.save();

  res.status(200).json({
    message: "Payment verified successfully",
    donation,
  });
});


module.exports = router;
