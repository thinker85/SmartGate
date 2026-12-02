const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "home",
        "furniture",
        "food",
        "home-decoration",
        "electronics",
        "appliances",
        "vehicles",
        "kids-items",
        "others",
      ],
    },

    status: {
      type: String,
      enum: ["active", "sold"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);