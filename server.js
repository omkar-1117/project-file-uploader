require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ CORS
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// ✅ Middleware
app.use(express.json());

console.log("Server file running ✅");

// ✅ Test route
app.get("/api/test", (req, res) => {
  res.send("API working ✅");
});

// ✅ Routes
const authRoutes = require("./routes/authRoutes");
const fileRoutes = require("./routes/fileRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);

// ✅ MongoDB with Atlas options
mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
    tls: true,
  })
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// Root
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// ✅ Start server — explicitly bind to 127.0.0.1
const PORT = 8000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on http://127.0.0.1:${PORT}`);
});