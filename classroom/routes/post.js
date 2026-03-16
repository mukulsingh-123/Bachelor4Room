const express = require("express");
const router = express.Router();

// index routes
router.get("/", (req, res) => {
  res.send("Get for posts id");
});

// Show route - GET one user by ID
router.get("/:id", (req, res) => {
  res.send(`Show posts with ID: ${req.params.id}`);
});

// Post route - Create new user
router.post("/", (req, res) => {
  res.send("Create a new posts");
});

// Delete route - Delete user by ID
router.delete("/:id", (req, res) => {
  res.send(`Delete posts with ID: ${req.params.id}`);
});

module.exports = router;