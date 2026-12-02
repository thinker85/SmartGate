const express = require("express");
const router = express.Router();


const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
 
const Ticket = require("../models/Ticket");
const Guard = require("../models/Guard");

// Create Ticket
router.post("/create-ticket", authMiddleware,roleMiddleware("resident") ,async (req, res) => {
  try {
    const {
      title,
      requestType,
      unit,
      community,
      description,
      photo,
    } = req.body;

    const newTicket = new Ticket({
      user: req.user.id,
      title,
      requestType,
      unit,
      community,
      description,
      photo,
    });

    await newTicket.save();

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket: newTicket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create ticket",
      error: error.message,
    });
  }
});

// Get All Tickets
router.get("/",authMiddleware, async (req, res) => {
  try {
    const tickets = await Ticket.find({
      user: req.user.id
    });

    res.status(200).json({
      success: true,
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
      error: error.message,
    });
  }
});




router.patch("/update-status/:ticketId",authMiddleware, async (req, res) => {
  try {
    const id = req.params.ticketId;
    const status = req.body.status;

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    ticket.status = status;

    await ticket.save();

    res.status(200).json({
      message: "Ticket updated successfully",
      ticket: ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
});

module.exports = router;