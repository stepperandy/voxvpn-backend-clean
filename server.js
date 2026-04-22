const express = require("express");
const app = express();

const PORT = process.env.PORT || 10000;

app.get("/", (req, res) => {
  res.send("VoxVPN Backend Running");
});

app.get("/servers", (req, res) => {
  res.json({
    success: true,
    servers: [
      { id: "1", name: "Amsterdam", country: "Netherlands", flag: "🇳🇱", status: "online" },
      { id: "2", name: "Chicago", country: "United States", flag: "🇺🇸", status: "online" },
      { id: "3", name: "London", country: "United Kingdom", flag: "🇬🇧", status: "online" },
      { id: "4", name: "Los Angeles", country: "United States", flag: "🇺🇸", status: "online" },
      { id: "5", name: "New Jersey", country: "United States", flag: "🇺🇸", status: "online" },
      { id: "6", name: "Singapore", country: "Singapore", flag: "🇸🇬", status: "online" },
      { id: "7", name: "Frankfurt", country: "Germany", flag: "🇩🇪", status: "online" },
      { id: "8", name: "Johannesburg", country: "South Africa", flag: "🇿🇦", status: "online" },
      { id: "9", name: "Silicon Valley", country: "United States", flag: "🇺🇸", status: "online" },
      { id: "10", name: "Sydney", country: "Australia", flag: "🇦🇺", status: "online" }
    ]
  });
});

app.get("/config/:id", (req, res) => {
  res.json({
    success: true,
    config: "vpn-config-for-server-" + req.params.id
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});