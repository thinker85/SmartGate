
const mongoose = require("mongoose");

const dailyHelpSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      required: true,
      enum: ["Maid", "Cook", "Driver", "Cleaner", "Other"],
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const DailyHelp = mongoose.model("DailyHelp", dailyHelpSchema);

module.exports = DailyHelp;
