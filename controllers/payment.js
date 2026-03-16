const Razorpay = require("razorpay");
const Listing = require("../models/listing");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Render checkout page (ONLY UI)
module.exports.renderCheckout = async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }
  res.render("payments/checkout", { listing });
};

// Create Razorpay order (AJAX)
module.exports.createOrder = async (req, res) => {
  try {
    const { listingId } = req.body;

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    const order = await razorpay.orders.create({
      amount: listing.price * 100, // paise
      currency: "INR",
      receipt: `receipt_${listing._id}`
    });

    res.json(order);
  } catch (err) {
    console.error("Razorpay Order Error:", err);
    res.status(500).json({ error: "Payment initialization failed" });
  }
};

// Payment success
module.exports.paymentSuccess = async (req, res) => {
  res.json({ success: true });
};
