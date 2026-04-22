const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

// ================= ROOT =================
app.get("/", (req, res) => {
  res.send("VoxVPN Backend Running 🚀");
});

// ================= SERVERS LIST =================
const servers = [
  { id: "1", slug: "amsterdam", name: "Amsterdam", country: "Netherlands", flag: "🇳🇱", file: "amsterdam.ovpn" },
  { id: "2", slug: "chicago", name: "Chicago", country: "United States", flag: "🇺🇸", file: "chicago.ovpn" },
  { id: "3", slug: "london", name: "London", country: "United Kingdom", flag: "🇬🇧", file: "london.ovpn" },
  { id: "4", slug: "losangeles", name: "Los Angeles", country: "United States", flag: "🇺🇸", file: "losangeles.ovpn" },
  { id: "5", slug: "newjersey", name: "New Jersey", country: "United States", flag: "🇺🇸", file: "newjersey.ovpn" },
  { id: "6", slug: "singapore", name: "Singapore", country: "Singapore", flag: "🇸🇬", file: "singapore.ovpn" },
  { id: "7", slug: "frankfurt", name: "Frankfurt", country: "Germany", flag: "🇩🇪", file: "frankfurt.ovpn" },
  { id: "8", slug: "johannesburg", name: "Johannesburg", country: "South Africa", flag: "🇿🇦", file: "johannesburg.ovpn" },
  { id: "9", slug: "siliconvalley", name: "Silicon Valley", country: "United States", flag: "🇺🇸", file: "siliconvalley.ovpn" },
  { id: "10", slug: "sydney", name: "Sydney", country: "Australia", flag: "🇦🇺", file: "sydney.ovpn" }
];

// ================= GET SERVERS =================
app.get("/servers", (req, res) => {
  res.json({
    success: true,
    servers
  });
});

// ================= DOWNLOAD CONFIG (BY ID) =================
app.get("/config/:id", (req, res) => {
  const server = servers.find(s => s.id === req.params.id);

  if (!server) {
    return res.status(404).json({
      success: false,
      error: "Server not found"
    });
  }

  const filePath = path.join(__dirname, "configs", server.file);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({
      success: false,
      error: Config file ${server.file} not found
    });
  }

  return res.download(filePath);
});

// ================= DOWNLOAD CONFIG (BY SLUG) =================
app.get("/config-by-slug/:slug", (req, res) => {
  const server = servers.find(s => s.slug === req.params.slug);

  if (!server) {
    return res.status(404).json({
      success: false,
      error: "Server not found"
    });
  }

  const filePath = path.join(__dirname, "configs", server.file);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({
      success: false,
      error: Config file ${server.file} not found
    });
  }

  return res.download(filePath);
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(Server running on port ${PORT});
});
