const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    requestType: {
      type: String,
      required: true,
      enum: [
        "Plumbing",
        "Electricity",
        "Security",
        "Cleaning",
        "Parking",
        "Maintenance",
        "Others",
      ],
    },

    unit: {
      type: String,
      required: true,
      trim: true,
    },

    community: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    photo: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);