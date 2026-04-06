const express = require("express");

const app = express();
app.use(express.json());

// Fake DB (RAM)
let urls = [];

// CREATE
app.post("/api/urls", async (req, res) => {
  const newUrl = {
    _id: Date.now().toString(),
    originalUrl: req.body.originalUrl,
    shortCode: req.body.shortCode,
    clicks: 0,
  };

  urls.push(newUrl);

  res.json(newUrl);
});

// GET ALL
app.get("/api/urls", async (req, res) => {
  res.json(urls);
});

// GET BY ID
app.get("/api/urls/:id", async (req, res) => {
  const url = urls.find(u => u._id === req.params.id);
  res.json(url);
});

// REDIRECT
app.get("/:shortCode", async (req, res) => {
  const url = urls.find(u => u.shortCode === req.params.shortCode);

  if (!url) {
    return res.send("Not found");
  }

  url.clicks += 1;

  res.redirect(url.originalUrl);
});

// ⚠️ SỬA PORT (RẤT QUAN TRỌNG)
app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});