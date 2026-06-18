const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGO_URI || process.env.MONGO_URL;

console.log("Mongo variable found:", mongoURI ? "YES" : "NO");

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));

app.get("/", (req, res) => {
  res.send("Event Tracker Backend Running Successfully");
});

const PORT = process.env.PORT || 5000;

if (!mongoURI) {
  console.log("ERROR: MongoDB connection string missing.");
  console.log("Open backend/.env and add:");
  console.log("MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/event_tracker_db?retryWrites=true&w=majority");
  process.exit(1);
}

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

  const axios = require("axios");

app.get("/api/analytics/events", async (req, res) => {
  try {
    const response = await axios.get(
      "http://localhost:8000/analytics/events"
    );

    res.json(response.data);

  } catch (error) {

    res.status(500).json({
      message: "Analytics service unavailable"
    });
  }
});