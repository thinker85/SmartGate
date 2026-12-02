const mongoose = require("mongoose");

const localDirectorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("LocalDirectory", localDirectorySchema);