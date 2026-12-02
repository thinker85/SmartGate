const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  tower: String,
  flatNumber: String,
  password: String,
});

module.exports = mongoose.model("User", userSchema);