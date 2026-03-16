const express = require("express");
const router = express.Router({ mergeParams: true });
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const usersController = require("../controllers/user"); // ✅ Import controller

// Signup
router.route("/signup")
  .get(usersController.renderSignupForm)
  .post(usersController.signup);

// Check username availability
router.post("/check-username", usersController.checkUsername);

// Login
router.route("/login")
  .get(usersController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    usersController.login
  );

// Logout
router.get("/logout", usersController.logout);

module.exports = router;
