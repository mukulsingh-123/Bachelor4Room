const User = require("../models/user");

// Show signup form
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

// Check username availability
module.exports.checkUsername = async (req, res) => {
  try {
    const { username } = req.body;
    
    if (!username || username.length < 3) {
      return res.json({ available: false, error: "Username too short" });
    }

    const existingUser = await User.findOne({ username: username });
    
    if (existingUser) {
      return res.json({ available: false, error: "Username already taken" });
    }

    res.json({ available: true });
  } catch (error) {
    console.error("Error checking username:", error);
    res.status(500).json({ available: false, error: "Server error" });
  }
};

// Handle signup logic
module.exports.signup = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    // Validation
    if (!username || !email || !password) {
      req.flash("error", "All fields are required!");
      return res.redirect("/signup");
    }

    if (username.length < 3 || username.length > 20) {
      req.flash("error", "Username must be between 3 and 20 characters!");
      return res.redirect("/signup");
    }

    if (password.length < 6) {
      req.flash("error", "Password must be at least 6 characters!");
      return res.redirect("/signup");
    }

    // Check if username already exists
    const existingUsername = await User.findOne({ username: username });
    if (existingUsername) {
      req.flash("error", "This username is already taken!");
      return res.redirect("/signup");
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      req.flash("error", "This email is already registered!");
      return res.redirect("/signup");
    }

    // Create user object
    const newUser = new User({ 
      email: email.toLowerCase(), 
      username: username,
      role: role || "bachelor"
    });

    // Register user with passport
    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, (err) => {
      if (err) {
        console.error("Login error:", err);
        req.flash("error", "Account created but login failed. Please try logging in.");
        return res.redirect("/login");
      }

      req.flash("success", `Welcome to Bachelors4-Room, ${username}! 🎉 Please verify your email to unlock all features.`);

      const redirectUrl = req.session.redirect || "/listings";
      delete req.session.redirect;
      res.redirect(redirectUrl);
    });
  } catch (error) {
    console.error("Signup error:", error);
    
    // Handle different error types
    if (error.message.includes("username")) {
      req.flash("error", "Username is already registered!");
    } else if (error.message.includes("email")) {
      req.flash("error", "Email is already registered!");
    } else if (error.name === "ValidationError") {
      req.flash("error", "Please fill in all fields correctly!");
    } else {
      req.flash("error", error.message || "Error creating account. Please try again.");
    }
    
    res.redirect("/signup");
  }
};

// Show login form
module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

// Handle login logic
module.exports.login = (req, res) => {
  req.flash("success", `Welcome back, ${req.user.username}!`);
  const redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

// Handle logout
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};
