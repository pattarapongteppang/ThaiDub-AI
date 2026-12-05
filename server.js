const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Serve website
app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    name: "ThaiDub AI",
    message: "Backend is running"
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`ThaiDub AI running on port ${PORT}`);
});
