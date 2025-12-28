const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

console.log("📦 Starting server.js...");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✔ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err.message));

app.get("/", (req, res) => {
  res.send("Vidyasetu backend running");
});

// ---------------- AUTH ROUTES ----------------
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// ---------------- CAPTCHA ROUTES ----------------
const captchaRoutes = require("./routes/captchaRoutes");
app.use("/api/captcha", captchaRoutes);

// ---------------- STUDENT PROFILE ROUTES ----------------
const studentProfileRoutes = require("./routes/studentProfileRoutes");
app.use("/api/student/profile", studentProfileRoutes);

app.use("/api/student", studentProfileRoutes);


app.use("/uploads", express.static("uploads"));
// ---------------- scheme ROUTES ----------------
const schemeRoutes = require("./routes/schemeRoutes");
app.use("/api/schemes", schemeRoutes);

// ---------------- DONOR PROFILE ROUTES ----------------
const donorProfileRoutes = require("./routes/donorProfileRoutes");
app.use("/api/donor/profile", donorProfileRoutes);

const { autoExpireSchemes } = require("./controllers/schemeController");

// ---------------- application ROUTES ----------------
const applicationRoutes = require("./routes/applicationRoutes");
app.use("/api/applications", applicationRoutes);

setInterval(() => {
  autoExpireSchemes();
}, 1000 * 60 * 60); // every 1 hour

// ---------------- SERVER ----------------
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`🔥 Server started on port ${PORT}`);
});
