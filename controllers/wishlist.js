const Wishlist = require("../models/wishlist.js");
const Listing = require("../models/listing.js");

module.exports.getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user._id })
      .populate("listing")
      .exec();
    res.render("wishlist/index.ejs", { wishlists: wishlist });
  } catch (err) {
    next(err);
  }
};

module.exports.addToWishlist = async (req, res, next) => {
  try {
    const { listingId } = req.body;

    if (!listingId) {
      return res.status(400).json({ success: false, message: "Listing ID required" });
    }

    // Check if already in wishlist
    const existing = await Wishlist.findOne({
      user: req.user._id,
      listing: listingId,
    });

    if (existing) {
      return res.status(400).json({ success: false, message: "Already in wishlist" });
    }

    const newWishlist = new Wishlist({
      user: req.user._id,
      listing: listingId,
    });

    await newWishlist.save();
    res.status(200).json({ success: true, message: "Added to wishlist" });
  } catch (err) {
    next(err);
  }
};

module.exports.removeFromWishlist = async (req, res, next) => {
  try {
    const { listingId } = req.body;

    await Wishlist.deleteOne({
      user: req.user._id,
      listing: listingId,
    });

    res.status(200).json({ success: true, message: "Removed from wishlist" });
  } catch (err) {
    next(err);
  }
};

module.exports.isInWishlist = async (req, res, next) => {
  try {
    const { listingId } = req.params;

    const wishlist = await Wishlist.findOne({
      user: req.user._id,
      listing: listingId,
    });

    res.status(200).json({ inWishlist: !!wishlist });
  } catch (err) {
    next(err);
  }
};
