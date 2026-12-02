const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Guard = require("../models/Guard");

async function authMiddleware(req, res, next) {
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({
        success: false,
        message: "Authorization token required",
      });
    }

    const token = req.headers.authorization.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let account;

    if (decoded.role === "resident") {
      account = await User.findById(decoded.id);
    } else if (decoded.role === "guard") {
      account = await Guard.findById(decoded.id);
    } else {
      return res.status(401).json({
        success: false,
        message: "Invalid user role",
      });
    }

    if (!account) {
      return res.status(401).json({
        success: false,
        message: "Account no longer exists",
      });
    }

    req.user = decoded;
    next();

  } catch (error) {
    console.log("JWT Error:", error.message);

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = authMiddleware;