const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// Create product
router.post("/create-product", async (req, res) => {
  try {
    const { title, description, price, category } = req.body;

    const product = await Product.create({
      title,
      description,
      price,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get all products
router.get("/get-products", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;