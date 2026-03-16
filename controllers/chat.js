const Chat = require("../models/chat.js");
const User = require("../models/user.js");

module.exports.getChats = async (req, res, next) => {
  try {
    // Get all conversations for current user
    const chats = await Chat.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
    })
      .populate("sender", "username _id")
      .populate("receiver", "username _id")
      .populate("listing", "title")
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    // Group by conversation partner
    const conversations = new Map();

    chats.forEach((chat) => {
      const partnerId =
        chat.sender._id.toString() === req.user._id.toString()
          ? chat.receiver._id.toString()
          : chat.sender._id.toString();

      const partnerName =
        chat.sender._id.toString() === req.user._id.toString()
          ? chat.receiver.username
          : chat.sender.username;

      // Only add conversation if not already added (keeps latest message)
      if (!conversations.has(partnerId)) {
        conversations.set(partnerId, {
          partnerId: partnerId,
          partnerName: partnerName,
          lastMessage: chat.message,
          lastTime: chat.createdAt,
          unreadCount: 0,
          listingTitle: chat.listing ? chat.listing.title : "Room"
        });
      }

      // Count unread messages for this partner
      if (
        chat.receiver._id.toString() === req.user._id.toString() &&
        !chat.isRead
      ) {
        const conv = conversations.get(partnerId);
        if (conv) conv.unreadCount++;
      }
    });

    const convArray = Array.from(conversations.values());
    console.log("User conversations:", convArray.length);
    res.render("chat/inbox.ejs", { conversations: convArray });
  } catch (err) {
    console.error("Chat error:", err);
    next(err);
  }
};

module.exports.getChatConversation = async (req, res, next) => {
  try {
    const { userId } = req.params;

    // Get all messages between current user and this user
    const chats = await Chat.find({
      $or: [
        { sender: req.user._id, receiver: userId },
        { sender: userId, receiver: req.user._id },
      ],
    })
      .populate("sender", "username")
      .populate("receiver", "username")
      .populate("listing", "title")
      .sort({ createdAt: 1 })
      .exec();

    // Mark messages as read
    await Chat.updateMany(
      {
        sender: userId,
        receiver: req.user._id,
        isRead: false,
      },
      { isRead: true }
    );

    const otherUser = await User.findById(userId);

    res.render("chat/conversation.ejs", {
      chats: chats,
      otherUser: otherUser,
    });
  } catch (err) {
    next(err);
  }
};

module.exports.sendMessage = async (req, res, next) => {
  try {
    const { receiverId, message, listingId } = req.body;

    if (!receiverId || !message) {
      console.error("Missing fields - receiverId:", receiverId, "message:", message);
      return res.status(400).json({ 
        success: false, 
        message: "Receiver ID and message are required" 
      });
    }

    const newChat = new Chat({
      sender: req.user._id,
      receiver: receiverId,
      message: message.trim(),
      listing: listingId || null,
      isRead: false,
    });

    const savedChat = await newChat.save();
    console.log("Message saved successfully:", savedChat._id);
    
    return res.json({ 
      success: true, 
      message: "Message sent successfully",
      chatId: savedChat._id
    });
  } catch (err) {
    console.error("Chat send error:", err);
    return res.status(500).json({ 
      success: false, 
      message: err.message || "Error sending message" 
    });
  }
};
