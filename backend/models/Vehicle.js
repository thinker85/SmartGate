const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: {
    type: String,
    required: true,
    trim: true,
    uppercase: true,
  },

  type: {
    type: String,
    required: true,
    trim: true,
  },

  ownerName: {
    type: String,
    required: true,
    trim: true,
  },
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

module.exports = Vehicle;