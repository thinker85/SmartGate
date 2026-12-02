const express = require("express");
const User = require("../models/User");
const bcrypt=require("bcrypt");
const jwt = require("jsonwebtoken");
const Guard = require("../models/Guard");



const router = express.Router();

router.post("/signup", async (req, res) => {
  console.log(req.body);

  const {
    fullName,
    email,
    phone,
    tower,
    flatNumber,
    password,
} = req.body;   
const hashedPassword = await bcrypt.hash(password, 10);

   const user = await User.create({
    fullName,
    email,
    phone,
    tower,
    flatNumber,
    password: hashedPassword,
});
  



  res.json({
    message: "Signup Successful",
  });
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Step 2: Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    // Step 3: Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: "resident",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Step 4: Create safe user object
    const safeUser = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      tower: user.tower,
      flatNumber: user.flatNumber,
    };

    // Step 5: Return response
    return res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: safeUser,
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});




 

  

router.post("/guard-login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Find guard using email
    const guard = await Guard.findOne({ email });

    if (!guard) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Step 2: Check password
    if (password !== guard.password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Step 3: Generate JWT token
    const token = jwt.sign(
      {
        id: guard._id,
        role: "guard"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    // Step 4: Return success response
    return res.status(200).json({
      message: "Guard login successful",
      token,
      guard: {
        id: guard._id,
        guardName: guard.guardName,
        email: guard.email,
        phone: guard.phone
      }
    });

  } catch (error) {
    console.error("Guard login error:", error);

    return res.status(500).json({
      message: "Server error"
    });
  }
});



module.exports = router;