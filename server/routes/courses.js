const express = require("express");
const router = express.Router();

// GET all courses
router.get("/", async (req, res) => {
  try {
    // TODO: Add Course model and implement logic
    res.json({ message: "Get all courses" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create course
router.post("/", async (req, res) => {
  try {
    // TODO: Add Course model and implement logic
    res.status(201).json({ message: "Course created", data: req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
