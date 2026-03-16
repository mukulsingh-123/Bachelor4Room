const express = require("express");
const router = express.Router();
const Notification = require("../models/notification");

// Get all notifications for current user
router.get("/", async (req, res) => {
  try {
    if (!req.user) return res.json([]); // if not logged in
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(10);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// Mark all as read
router.post("/read", async (req, res) => {
  try {
    if (!req.user) return res.json({ success: false });
    await Notification.updateMany({ user: req.user._id, read: false }, { $set: { read: true } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update notifications" });
  }
});

module.exports = router;
