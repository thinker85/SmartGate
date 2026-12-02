
const mongoose = require("mongoose");

const emergencyNumberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  number: {
    type: String,
    required: true,
    trim: true,
  },
});

const EmergencyNumber = mongoose.model(
  "EmergencyNumber",
  emergencyNumberSchema
);

module.exports = EmergencyNumber;
