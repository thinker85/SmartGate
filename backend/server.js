
require("dotenv").config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing. Server cannot start.");
}

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

// Database
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const directoryRoutes = require("./routes/directoryRoutes");
const paymentRoutes = require("./routes/PaymentRoutes");
const productRoutes = require("./routes/productRoutes");
const messageRoutes = require("./routes/messageRoutes");
const userRoutes = require("./routes/userRoutes");
const visitorRoutes = require("./routes/visitorRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");

// Models
const User = require("./models/User");
const Guard = require("./models/Guard");

// Middleware
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.json("Server is running on port 5000");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/post", authMiddleware, postRoutes);
app.use("/api/ticket", authMiddleware, ticketRoutes);
app.use("/api/directory", directoryRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/product", productRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/user", userRoutes);
app.use("/api/visitor", visitorRoutes);
app.use("/api/vehicle", vehicleRoutes);

// Create HTTP server
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

// Share Socket.IO instance with Express routes
app.set("io", io);

// Store online users
// Map: userId -> Set of socket IDs
const userSockets = new Map();

app.set("userSockets", userSockets);

// Socket.IO connection handler
io.on("connection", async (socket) => {
  console.log("New socket connected:", socket.id);

  const token = socket.handshake.auth.token;

  if (!token) {
    console.log("No token provided");
    socket.disconnect();
    return;
  }

  try {
    // 1. Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // 2. Verify account based on role
    let account;

    if (decoded.role === "resident") {
      account = await User.findById(decoded.id);
    } else if (decoded.role === "guard") {
      account = await Guard.findById(decoded.id);
    } else {
      console.log("Invalid user role");
      socket.disconnect();
      return;
    }

    // 3. Check whether account exists
    if (!account) {
      console.log("Account no longer exists");
      socket.disconnect();
      return;
    }

    // 4. Get user ID
    const userId = decoded.id.toString();

    socket.userId = userId;

    // 5. Create a Set if user has no existing connections
    if (!userSockets.has(userId)) {
      userSockets.set(userId, new Set());
    }

    // 6. Add current socket ID to the Set
    userSockets.get(userId).add(socket.id);

    console.log("Authenticated user:", userId);
    console.log("Socket ID:", socket.id);
    console.log("Active sockets:", userSockets.get(userId));

    // 7. Handle disconnection
    socket.on("disconnect", () => {
      const socketIds = userSockets.get(userId);

      if (!socketIds) return;

      // Remove only the disconnected socket
      socketIds.delete(socket.id);

      // Delete user entry if no sockets remain
      if (socketIds.size === 0) {
        userSockets.delete(userId);
      }

      console.log("Socket disconnected:", socket.id);
      console.log("Remaining sockets:", userSockets.get(userId));
    });

  } catch (error) {
    console.log(
      "Socket authentication failed:",
      error.message
    );
    socket.disconnect();
  }
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
