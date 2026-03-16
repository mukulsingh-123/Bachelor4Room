const express = require("express");
const router = express.Router();

// index routes
router.get("/", (req, res) => {
  res.send("Get for users id");
});

// Show route 
router.get("/:id", (req, res) => {
  res.send(`Show user with ID: ${req.params.id}`);
});

// Post route 
router.post("/", (req, res) => {
  res.send("Create a new user");
});

// Delete route - Delete user by ID
router.delete("/:id", (req, res) => {
  res.send(`Delete user with ID: ${req.params.id}`);
});

module.exports = router;