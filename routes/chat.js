const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chat.js");
const { isLoggedIn } = require("../middleware.js");

// GET all chats
router.get("/", isLoggedIn, chatController.getChats);

// GET specific conversation
router.get("/:userId", isLoggedIn, chatController.getChatConversation);

// Send message
router.post("/send", isLoggedIn, chatController.sendMessage);

module.exports = router;
