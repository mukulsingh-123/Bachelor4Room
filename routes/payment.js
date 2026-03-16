const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/payment");
const { isLoggedIn } = require("../middleware");

router.get("/checkout/:id", isLoggedIn, paymentController.renderCheckout);
router.post("/create-order", isLoggedIn, paymentController.createOrder);
router.post("/success", isLoggedIn, paymentController.paymentSuccess);

module.exports = router;
