// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const bcrypt = require("bcryptjs");
const User = require("./models/User");

// Routes
const authRoutes = require("./routes/auth");
const transactionRoutes = require("./routes/transactions");
// const supportRoutes = require("./routes/support");
const adminRoutes = require("./routes/admin");
const authMiddleware = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/transactions", authMiddleware, transactionRoutes);
// app.use("/api/support", supportRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/test", (req, res) => {
  res.json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Expense Tracker API running");
});

// ================= CREATE ADMIN FUNCTION =================
const createAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: "xpnsspprt@gmail.com" });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("Alisha*291004", 10);

      await User.create({
        name: "Admin",
        email: "xpnsspprt@gmail.com",
        password: hashedPassword,
        role: "admin",
      });

      console.log("✅ Admin created successfully");
    } else {
      console.log("ℹ️ Admin already exists");
    }
  } catch (error) {
    console.error("Error creating admin:", error);
  }
};

// ================= DATABASE CONNECTION =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // Create admin after DB connection
    await createAdmin();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });