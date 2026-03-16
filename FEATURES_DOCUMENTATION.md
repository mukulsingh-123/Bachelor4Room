# 🏠 Bachelors4Room - Complete Features Documentation

Updated with **7 Major Features** to make the platform more impactful and user-friendly!

## 📋 Table of Contents
1. [What's New](#whats-new)
2. [Installation & Setup](#installation--setup)
3. [Features Overview](#features-overview)
4. [How to Use](#how-to-use)
5. [Configuration](#configuration)
6. [API Endpoints](#api-endpoints)

---

## 🆕 What's New

### **7 New Features Added:**

1. **💬 Chat System** - Direct messaging between students and landlords
2. **📸 Multiple Image Upload** - Support for multiple listing images
3. **🗺️ Google Maps Integration** - Location view using Leaflet & OpenStreetMap (FREE)
4. **❤️ Wishlist/Favorites** - Students can save listings
5. **✉️ Email Verification** - Secure user accounts with email verification
6. **🎛️ Admin Dashboard** - Comprehensive admin panel for platform management
7. **🔔 Push Notifications** - Real-time notifications system

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v14+
- MongoDB running locally or Atlas connection
- Gmail account (for email verification)

### Step 1: Install Dependencies
```bash
npm install
# New package added:
npm install nodemailer
```

### Step 2: Configure Environment Variables
Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://127.0.0.1:27017/Bachelors4_Room

# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
BASE_URL=http://localhost:8080

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay (payment)
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

# Other
NODE_ENV=development
```

### Step 3: Start the Server
```bash
node app.js
```

Server runs on `http://localhost:8080`

---

## ✨ Features Overview

### 1️⃣ **Chat System** 💬
**What it does:** Allows real-time messaging between students and landlords for inquiries.

**Files:**
- Model: `models/chat.js`
- Controller: `controllers/chat.js`
- Routes: `routes/chat.js`
- Views: `views/chat/inbox.ejs`, `conversation.ejs`

**Database Structure:**
```javascript
{
  sender: ObjectId,      // User sending message
  receiver: ObjectId,    // User receiving message
  listing: ObjectId,     // Listing the message is about
  message: String,       // Message content
  isRead: Boolean,       // Read status
  createdAt: Date
}
```

---

### 2️⃣ **Multiple Images** 📸
**What it does:** Allows landlords to upload multiple photos of listings instead of just one.

**Changes:**
- Added `images: []` array to Listing model
- Supports gallery view in listing details
- Each image has `url` and `filename`

---

### 3️⃣ **Google Maps Integration** 🗺️
**What it does:** Shows listing location on an interactive map using FREE OpenStreetMap.

**Technology:** 
- Leaflet.js library
- Nominatim reverse geocoding (FREE - No API key needed)
- Multiple map layers (Street, Satellite, Dark mode)

**How it works:**
1. User enters address when creating listing
2. Location address is stored  
3. On listing page, map loads with marker
4. Users can see exact location and distance

---

### 4️⃣ **Wishlist System** ❤️
**What it does:** Students can save favorite listings for later.

**Features:**
- Heart button on each listing
- Dedicated wishlist page at `/wishlist`
- Quick add/remove from any listing
- Prevents duplicate saves

**Database:**
```javascript
{
  user: ObjectId,      // Student who bookmarked
  listing: ObjectId,   // Bookmarked listing
  createdAt: Date
}
```

---

### 5️⃣ **Email Verification** ✉️
**What it does:** Sends verification email to new users to confirm their account.

**Flow:**
1. User signs up
2. Flash message: "Please verify your email"
3. Email sent with verification link
4. Link expires in 24 hours
5. Once verified, full features unlocked

**Database Tokens:**
```javascript
{
  user: ObjectId,       // User to verify
  token: String,        // Hashed token
  expiresAt: Date       // 24 hours
}
```

---

### 6️⃣ **Admin Dashboard** 🎛️
**What it does:** Comprehensive control panel for platform management.

**Admin Features:**
- **View Dashboard:** Stats on users, listings, activity
- **Manage Users:** Block/unblock, verify users, view details
- **View Listings:** Recent uploads, moderation
- **Activity Logs:** Admin actions history
- **Quick Actions:** Easy access to management tools

**Access:** `/admin/dashboard` (Admin role only)

**Admin Actions:**
- Verify user accounts
- Block/unblock suspicious users
- Delete inappropriate listings
- View all activity logs

---

### 7️⃣ **Push Notifications** 🔔
**What it does:** Real-time notifications for important events.

**Events That Trigger Notifications:**
- New message received
- Booking request
- Room availability changes
- Payment confirmation
- Review received

**Real-time Updates:**
- Unread message badge in navbar
- Chat notification icon
- Auto-refresh every 10 seconds

---

## 🎯 How to Use

### For Students:

1. **Browse Listings**
   - Visit `/listings` to see all rooms
   - Use filters to narrow down options
   - View detailed listing with photos and map

2. **Save Favorites**
   - Click ❤️ heart icon on any listing
   - View saved listings at `/wishlist`
   - Remove from wishlist anytime

3. **Contact Owner**
   - Click "💬 Contact Owner" button
   - Send message directly to landlord
   - View conversation at `/chats`

4. **Verify Email**
   - Click verification link in welcome email
   - Unlock full features after verification

### For Landlords:

1. **Create Listing**
   - Click "+ Add New Rooms" button
   - Upload multiple photos
   - Enter location (automatically pinned on map)
   - Set price and details

2. **Manage Listings**
   - View messages from students
   - Edit or delete listings
   - Check payment unlocks for phone number

3. **Chat with Students**
   - Receive and respond to inquiries
   - Chat history with each student
   - Real-time message notifications

### For Admins:

1. **Access Dashboard**
   - Go to `/admin/dashboard`
   - View platform statistics
   - Check recent activity

2. **Manage Users**
   - Block abusive users
   - Verify suspicious listings
   - View user details

3. **Monitor Activity**
   - Check admin logs
   - See who performed what action
   - Track app health

---

## 📡 API Endpoints

### Chat Routes
```
GET    /chats                      - Get all chats
GET    /chats/:userId              - Get conversation
POST   /chats/send                 - Send message
PUT    /chats/:chatId/read         - Mark as read
GET    /chats/unread/count         - Unread count
```

### Wishlist Routes
```
GET    /wishlist                   - View wishlist
POST   /wishlist/add               - Add to wishlist
POST   /wishlist/remove            - Remove from wishlist
GET    /wishlist/check/:listingId  - Check if saved
```

### Admin Routes
```
GET    /admin/dashboard            - Admin dashboard
GET    /admin/users                - All users
PUT    /admin/users/:userId/block  - Block user
PUT    /admin/users/:userId/verify - Verify user
DELETE /admin/listings/:id         - Delete listing
```

### Email Verification
```
POST   /send-verification-email    - Send verification
GET    /verify-email/:token        - Verify email
```

---

## 🔐 Configuration

### Email Configuration (Gmail)

1. **Enable 2-Factor Authentication**
   - Go to: https://myaccount.google.com/security
   - Enable 2FA

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy generated password

3. **Add to .env**
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=generated_app_password
   ```

### Alternative Email Services

**SendGrid:**
```env
EMAIL_SERVICE=SendGrid
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
```

**Outlook:**
```env
EMAIL_SERVICE=Outlook365
EMAIL_USER=your_email@outlook.com
EMAIL_PASSWORD=your_password
```

---

## 📊 Database Models Added

### 1. Chat Model
```javascript
{
  sender: User Id,
  receiver: User Id,
  listing: Listing Id,
  message: String,
  isRead: Boolean,
  createdAt: Date
}
```

### 2. Wishlist Model
```javascript
{
  user: User Id,
  listing: Listing Id,
  createdAt: Date
}
```

### 3. EmailToken Model
```javascript
{
  user: User Id,
  token: String (hashed),
  expiresAt: Date,
  createdAt: Date (TTL: 24 hours)
}
```

### 4. AdminLog Model
```javascript
{
  admin: User Id,
  action: String (enum),
  targetUser: User Id,
  targetListing: Listing Id,
  reason: String,
  createdAt: Date
}
```

### Updated Listing Model
```javascript
images: [],              // Array of images
latitude: Number,        // For map display
longitude: Number,       // For map display
createdAt: Date,         // Timestamp
views: Number            // View counter
```

### Updated User Model
```javascript
isEmailVerified: Boolean,
isPhoneVerified: Boolean,
profilePhoto: String,
phone: String,
bio: String,
isVerifiedUser: Boolean,
isBlocked: Boolean
```

---

## ✅ Testing Checklist

- [ ] Sign up and receive verification email
- [ ] Click verification link to confirm email
- [ ] Create listing with multiple images
- [ ] View listing on map
- [ ] Add listing to wishlist
- [ ] Send message to listing owner
- [ ] View chat conversation
- [ ] Login as admin and view dashboard
- [ ] Block/unblock user from admin panel
- [ ] Verify user from admin panel

---

## 🚀 Performance Tips

1. **Optimize Images**
   - Compress images before upload
   - Use Cloudinary for CDN delivery

2. **Database Indexing**
   - Indexes added for `user`, `listing` in Wishlist
   - Chat queries optimized with `.populate()`

3. **Caching**
   - Consider Redis for chat caching
   - Session store optimization

---

## 🐛 Troubleshooting

### Email not sending?
- Check EMAIL_USER and EMAIL_PASSWORD in .env
- Enable "Less secure apps" if using Gmail
- Check spam folder

### Map not loading?
- Check internet connection
- Ensure location is entered when creating listing
- Check browser console for errors

### Chat not working?
- Check if both users are authenticated
- Clear browser cache
- Restart server

---

## 📞 Support & Next Steps

### Future Enhancements:
- [ ] Video tours of listings
- [ ] AI roommate finder
- [ ] Payment notifications
- [ ] SMS alerts
- [ ] Mobile app
- [ ] Virtual reality tours

---

## 📄 License

This project is open-source and available under MIT License.

---

**Built with ❤️ for students and landlords**

Last Updated: February 2026
