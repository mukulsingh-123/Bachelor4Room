# 🏠 Bachelor's 4 Room

A full-stack web application for bachelor accommodation discovery, booking, and management. An all-in-one platform connecting students and landlords for seamless room/apartment rentals.

![Node.js](https://img.shields.io/badge/Node.js-v14+-green)
![Express](https://img.shields.io/badge/Express-v5.1.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-v8.16.1-green)
![License](https://img.shields.io/badge/License-ISC-blue)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Project Structure](#-project-structure)
- [Usage Guide](#-usage-guide)
- [API Endpoints](#-api-endpoints)
- [Database Models](#-database-models)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## ✨ Features

### Core Features
- **🏘️ Listings Management** - Create, read, update, and delete property listings
- **👤 User Authentication** - Secure sign-up and login using Passport.js with Local Strategy
- **📧 Email Verification** - Email-based account verification using Nodemailer
- **💬 Real-time Chat** - Direct messaging between students and landlords
- **❤️ Wishlist/Favorites** - Save listings for later viewing
- **⭐ Reviews & Ratings** - User reviews and ratings for listings
- **🛒 Payment Integration** - Secure payment processing via Razorpay
- **🗺️ Location Mapping** - Interactive maps using Leaflet & OpenStreetMap
- **🖼️ Cloud Image Storage** - Multiple image uploads via Cloudinary
- **📸 Image Upload** - Support for multiple property images per listing
- **🔔 Notifications** - Real-time push notifications for user activities
- **🎛️ Admin Dashboard** - Comprehensive admin panel for platform management
- **🎓 Classroom Module** - Virtual classroom and student interaction space
- **🔒 Data Validation** - Request validation using Joi schema validation
- **⚡ Error Handling** - Custom error handling and user-friendly error pages

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js (v5.1.0)
- **Database:** MongoDB (v8.16.1) with Mongoose ODM
- **Authentication:** Passport.js with Local Strategy & Mongoose plugin
- **Session Management:** express-session
- **Password Hashing:** passport-local-mongoose

### Frontend
- **Template Engine:** EJS with ejs-mate
- **CSS:** Custom stylesheets
- **JavaScript:** Client-side scripts for interactivity

### Third-party Services
- **Email:** Nodemailer (Gmail/SMTP support)
- **Image Storage:** Cloudinary with multer-storage-cloudinary
- **Payments:** Razorpay
- **Geolocation:** node-geocoder
- **QR Code:** qrcode (v1.5.4)
- **Maps:** Leaflet & OpenStreetMap

### Utilities
- **Validation:** Joi (v17.13.3)
- **Method Override:** method-override (HTTP method override for forms)
- **Cookie Management:** cookie-parser
- **Flash Messages:** connect-flash
- **Environment Variables:** dotenv

---

## 📦 Installation

### Prerequisites
- **Node.js** v14 or higher
- **MongoDB** (local instance or MongoDB Atlas)
- **Git** for version control
- **Cloudinary Account** for image hosting
- **Gmail Account** for email verification (or any SMTP provider)
- **Razorpay Account** for payment processing

### Step 1: Clone the Repository
```bash
git clone https://github.com/mukulsingh-123/Bachelor4Room.git
cd Bachelor4Room
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://127.0.0.1:27017/Bachelors4_Room

# Email Configuration (Gmail recommended)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
BASE_URL=http://localhost:8080

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay Configuration
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Environment
NODE_ENV=development
PORT=8080
```

### Step 4: Start MongoDB
```bash
# Windows/Local MongoDB
mongod

# OR use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### Step 5: Run the Application
```bash
node app.js
```

Server will start at: **http://localhost:8080**

---

## ⚙️ Configuration

### Gmail Setup (for Email Verification)

1. Go to: https://myaccount.google.com/security
2. Enable **2-Factor Authentication**
3. Go to: https://myaccount.google.com/apppasswords
4. Select "Mail" → "Windows Computer"
5. Copy the generated 16-character password
6. Add to `.env` as `EMAIL_PASSWORD`

### Cloudinary Setup

1. Create an account at https://cloudinary.com
2. Go to Dashboard and get your credentials
3. Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to `.env`

### Razorpay Setup

1. Create an account at https://razorpay.com
2. Get your Key ID and Key Secret from dashboard
3. Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to `.env`

---

## 📁 Project Structure

```
Bachelor4Room/
├── app.js                          # Main application entry point
├── package.json                    # Project dependencies
├── .env                           # Environment variables (create this)
├── cloudConfig.js                 # Cloudinary configuration
├── schema.js                      # Joi validation schemas
│
├── controllers/                    # Business logic handlers
│   ├── user.js                    # User authentication & profile
│   ├── listing.js                 # Listing CRUD operations
│   ├── chat.js                    # Chat messaging logic
│   ├── payment.js                 # Payment processing
│   ├── reviews.js                 # Review management
│   ├── wishlist.js                # Wishlist operations
│   └── notifications.js           # Notification handling
│
├── models/                         # MongoDB schemas
│   ├── user.js                    # User schema with authentication
│   ├── listing.js                 # Property listing schema
│   ├── chat.js                    # Chat message schema
│   ├── payment.js                 # Payment transaction schema
│   ├── review.js                  # Review schema
│   ├── notification.js            # Notification schema
│   ├── wishlist.js                # Wishlist schema
│   └── index.js                   # Model exports
│
├── routes/                         # API endpoint definitions
│   ├── listing.js                 # Listing routes
│   ├── user.js                    # User routes
│   ├── chat.js                    # Chat routes
│   ├── payment.js                 # Payment routes
│   ├── review.js                  # Review routes
│   ├── notifications.js           # Notification routes
│   ├── wishlist.js                # Wishlist routes
│   └── index.js                   # Route definitions
│
├── views/                          # EJS templates
│   ├── layouts/
│   │   └── boilerplate.ejs        # Main layout template
│   ├── listings/
│   │   ├── index.ejs              # Listings list page
│   │   ├── show.ejs               # Single listing details
│   │   ├── new.ejs                # Create listing form
│   │   └── edit.ejs               # Edit listing form
│   ├── users/
│   │   ├── signup.ejs             # User signup form
│   │   └── login.ejs              # User login form
│   ├── chat/
│   │   ├── inbox.ejs              # Chat inbox
│   │   └── conversation.ejs       # Chat conversation
│   ├── payments/
│   │   ├── checkout.ejs           # Checkout page
│   │   ├── razorpay.ejs           # Razorpay integration
│   │   ├── success.ejs            # Payment success page
│   │   └── failed.ejs             # Payment failure page
│   ├── wishlist/
│   │   └── index.ejs              # Wishlist page
│   ├── admin/
│   │   └── users.ejs              # Admin user management
│   ├── includes/
│   │   ├── navbar.ejs             # Navigation bar
│   │   ├── footer.ejs             # Footer component
│   │   └── flash.ejs              # Flash messages
│   └── error.ejs                  # Error page template
│
├── public/                         # Static files
│   ├── css/
│   │   └── style.css              # Main stylesheet
│   └── js/
│       ├── script.js              # Client-side scripts
│       ├── navbar.js              # Navbar functionality
│       └── payment.js             # Payment scripts
│
├── utils/                          # Utility functions
│   ├── ExpressError.js            # Custom error class
│   ├── wrapAsync.js               # Async error wrapper
│   └── geocoder.js                # Geolocation utility
│
├── init/                           # Database initialization
│   ├── index.js                   # Init setup
│   └── data.js                    # Sample data
│
├── seeds/                          # Database seeds
│   ├── seed.js                    # Seed runner
│   ├── listings.js                # Listing seed data
│   └── user.js                    # User seed data
│
├── classroom/                      # Classroom module
│   ├── server.js                  # Classroom server
│   ├── routes/
│   │   ├── user.js                # Classroom user routes
│   │   └── post.js                # Classroom post routes
│   └── views/
│       └── page.ejs               # Classroom page template
│
├── uploads/                        # Temporary upload storage
├── QUICK_START_GUIDE.md           # Quick setup guide
└── FEATURES_DOCUMENTATION.md      # Detailed features documentation
```

---

## 🚀 Usage Guide

### For Students
1. **Sign Up** - Create an account with email verification
2. **Browse Listings** - View available properties on the home page
3. **Search & Filter** - Find listings by location, price, etc.
4. **Contact Owner** - Use chat to message landlords
5. **Save Favorites** - Add listings to your wishlist
6. **Leave Reviews** - Rate and review properties after booking
7. **Make Payments** - Securely book through Razorpay integration

### For Landlords
1. **Create Listing** - Post property details with multiple images
2. **Manage Listings** - Edit or delete your properties
3. **Chat with Students** - Respond to inquiries
4. **View Reviews** - Check feedback from past students
5. **Track Payments** - View booking payments received

### For Admins
1. **Access Admin Panel** - `/admin` (requires admin role)
2. **Manage Users** - View and manage all users
3. **Monitor Listings** - Oversee all property listings
4. **View Analytics** - Track platform activity

---

## 📡 API Endpoints

### Authentication Routes (`/user`)
- `POST /user/signup` - User registration
- `POST /user/login` - User login
- `GET /user/logout` - User logout
- `POST /user/verify-email` - Email verification

### Listings Routes (`/listings`)
- `GET /listings` - Get all listings
- `POST /listings` - Create new listing
- `GET /listings/:id` - Get listing details
- `PUT /listings/:id` - Update listing
- `DELETE /listings/:id` - Delete listing

### Chat Routes (`/chats`)
- `GET /chats` - Get user's conversations
- `POST /chats/:userId` - Start conversation
- `GET /chats/:conversationId` - Get messages
- `POST /chats/:conversationId/message` - Send message

### Wishlist Routes (`/wishlist`)
- `GET /wishlist` - Get user's wishlist
- `POST /wishlist/:listingId` - Add to wishlist
- `DELETE /wishlist/:listingId` - Remove from wishlist

### Reviews Routes (`/review`)
- `POST /listings/:id/reviews` - Create review
- `DELETE /listings/:id/reviews/:reviewId` - Delete review

### Payments Routes (`/payments`)
- `POST /payments/create-order` - Create payment order
- `POST /payments/verify` - Verify payment
- `GET /payments/history` - Payment history

### Notifications Routes (`/notifications`)
- `GET /notifications` - Get user notifications
- `POST /notifications/mark-read` - Mark as read

---

## 🗄️ Database Models

### User Model
```javascript
{
  username: String,
  email: String,
  phone: String,
  password: String (hashed),
  profilePic: String,
  isVerified: Boolean,
  userType: "student" | "landlord" | "admin",
  createdAt: Date
}
```

### Listing Model
```javascript
{
  title: String,
  description: String,
  price: Number,
  location: String,
  images: [String],
  owner: ObjectId (User),
  amenities: [String],
  rating: Number,
  reviews: [ObjectId],
  createdAt: Date
}
```

### Chat Model
```javascript
{
  participants: [ObjectId],
  messages: [{
    sender: ObjectId,
    content: String,
    timestamp: Date
  }],
  createdAt: Date
}
```

### Payment Model
```javascript
{
  payer: ObjectId,
  listing: ObjectId,
  amount: Number,
  orderId: String,
  paymentId: String,
  status: "pending" | "completed" | "failed",
  createdAt: Date
}
```

### Review Model
```javascript
{
  author: ObjectId,
  listing: ObjectId,
  rating: Number,
  comment: String,
  createdAt: Date
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or MongoDB Atlas connection string is correct
- Check `.env` file has correct `MONGODB_URI`

### Email Verification Not Working
- Verify Gmail credentials and App Password setup
- Check `BASE_URL` in `.env` matches your server URL
- Enable "Less secure app access" or use App Password

### Image Upload Fails
- Verify Cloudinary credentials in `.env`
- Check file size limits in multer configuration
- Ensure image files are in supported formats (JPG, PNG, WebP)

### Payment Processing Errors
- Verify Razorpay credentials
- Check test/live mode environment
- Ensure amount is in correct currency format

### Session/Login Issues
- Clear browser cookies
- Check session secret in `app.js`
- Verify cookie settings match your deployment environment

---

## 📝 Environment Variables Checklist

```env
✅ MONGODB_URI
✅ EMAIL_SERVICE
✅ EMAIL_USER
✅ EMAIL_PASSWORD
✅ BASE_URL
✅ CLOUDINARY_CLOUD_NAME
✅ CLOUDINARY_API_KEY
✅ CLOUDINARY_API_SECRET
✅ RAZORPAY_KEY_ID
✅ RAZORPAY_KEY_SECRET
✅ NODE_ENV
✅ PORT
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to contribute:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Standards
- Follow existing code style and conventions
- Add comments for complex logic
- Test features before submitting PR
- Update documentation as needed

---

## 📜 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Mukul Singh**
- GitHub: [@mukulsingh-123](https://github.com/mukulsingh-123)
- Repository: [Bachelor4Room](https://github.com/mukulsingh-123/Bachelor4Room)

---

## 🙏 Acknowledgments

- Express.js community for the powerful web framework
- MongoDB for the robust database solution
- Passport.js for authentication solutions
- Cloudinary for image hosting
- Razorpay for payment integration
- OpenStreetMap/Leaflet for mapping

---

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation files
- Review error messages and logs

---

**Happy Coding! 🚀**
