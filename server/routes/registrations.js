const express = require("express");
const router = express.Router();

// GET all registrations
router.get("/", async (req, res) => {
  try {
    // TODO: Add Registration model and implement logic
    res.json({ message: "Get all registrations" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create registration
router.post("/", async (req, res) => {
  try {
    // TODO: Add Registration model and implement logic
    res.status(201).json({ message: "Registration created", data: req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
