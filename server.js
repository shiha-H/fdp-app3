const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";

app.use(cors());
app.use(express.json());

// Sample in-memory data (no database required)
const messages = [
  "Welcome to FDP",
  "FDP Session Active",
  "FDP Track Confirmed",
  "Happy Learning at FDP"
];

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/fdp", (req, res) => {
  const topic = (req.query.topic || "General").trim() || "General";
  const prefix = messages[topic.length % messages.length];
  res.json({
    message: `${prefix}: ${topic}`,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Backend listening on http://${HOST}:${PORT}`);
});
