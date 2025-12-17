# 💡 BALATASAN BEACH RESORT - CODE EXPLAINED FOR NON-PROGRAMMERS

## Table of Contents
1. [Introduction](#introduction)
2. [Project Overview](#project-overview)
3. [How It Works (Simple Explanation)](#how-it-works)
4. [The Building Blocks](#the-building-blocks)
5. [The Website Structure](#the-website-structure)
6. [Security & Protection](#security--protection)
7. [How Data Flows](#how-data-flows)
8. [File Organization](#file-organization)
9. [Key Components Explained](#key-components-explained)
10. [Common Questions](#common-questions)

---

## Introduction

### What Does "Code" Mean?

Think of code like **recipe instructions**. Just like you follow steps to bake a cake:
1. Mix ingredients
2. Preheat oven
3. Pour into pan
4. Bake 30 minutes

Code gives computers step-by-step instructions for what to do.

### This Manual Explains:
✅ What the project does (no technical jargon)
✅ How different parts work together
✅ Where information goes
✅ How security works
✅ What each file does

**You don't need to know coding to understand this - just basic computer skills!**

---

## Project Overview

### What is This Project?

**Balatasan Beach Resort Website** - A digital home for a beautiful beach resort in the Philippines.

### What Does It Do?

Think of it like a combination of:
1. **A brochure** - Shows pictures and information about the resort
2. **A diary/notebook** - Lets people share their experiences (reviews)
3. **A membership system** - Lets people create accounts and log in
4. **A rating system** - Shows star ratings from guests

### What Can Users Do?

Users can:
- ✅ Explore resort information
- ✅ Create an account (like joining a club)
- ✅ Log in securely (like using a password for email)
- ✅ Leave reviews and ratings
- ✅ See other people's reviews
- ✅ Access their profile

---

## How It Works (Simple Explanation)

### The Journey of a User

Imagine Sarah wants to share her experience at the resort:

```
1. Sarah opens her browser
   ↓ (She types in the website address)
   
2. Her computer downloads the website
   ↓ (Pictures, text, buttons all appear)
   
3. She sees a "Sign Up" button
   ↓ (She clicks it)
   
4. A form appears asking for her details
   ↓ (Name, email, password, phone)
   
5. She fills everything in and clicks "Create Account"
   ↓ (Her information goes to the computer server)
   
6. The server stores her information safely
   ↓ (With her password encrypted/scrambled)
   
7. Sarah logs in with her email and password
   ↓ (The server checks if it's correct)
   
8. She sees a "Share Review" button
   ↓ (She clicks it)
   
9. A form appears for her review
   ↓ (Rating, title, comments)
   
10. She fills it in and submits
    ↓ (Goes to the server)
    
11. The server saves her review
    ↓ (With her name attached)
    
12. Everyone can now see her review
    ↓ (Including her name and 5-star rating)
```

### The Two Main Computers Involved

**1. User's Computer (Client)**
- Where Sarah sees everything
- Where she clicks buttons and types
- Her browser (Chrome, Firefox, Safari)

**2. Server Computer (Backend)**
- Stores all the information
- Checks passwords
- Manages the database (like a filing cabinet)
- Stays on 24/7

They talk to each other constantly:
- User's browser: "I clicked the login button!"
- Server: "Let me check if that password is correct..."
- User's browser: "Great! Here's the user's information"
- Server: "Done! Show the homepage"

---

## The Building Blocks

### Four Main Technologies

#### 1. **React** - The Visual Display
- **What it does**: Shows things on the screen
- **Analogy**: Like the design of a store's window display
- **In this project**: 
  - Shows the homepage with sections (About, Cottages, Reviews)
  - Makes buttons clickable
  - Updates the screen when you log in
  - Displays reviews from other users

#### 2. **TypeScript** - The Safe Language
- **What it does**: Makes sure code follows rules (prevents mistakes)
- **Analogy**: Like a spell-checker in Word that prevents typos
- **In this project**:
  - Prevents bugs from happening
  - Makes code easier to understand
  - Helps developers catch errors early

#### 3. **Tailwind CSS** - The Styling
- **What it does**: Makes things beautiful (colors, sizes, spacing)
- **Analogy**: Like paint, furniture, and decorations in a house
- **In this project**:
  - Makes buttons look nice
  - Colors match the beach theme (blues, oranges)
  - Website looks good on phones and computers

#### 4. **Supabase & PostgreSQL** - The Storage
- **What it does**: Stores all the information (like a filing cabinet)
- **Analogy**: Like a library catalog that keeps track of every book
- **In this project**:
  - Stores user accounts
  - Stores passwords (encrypted)
  - Stores reviews
  - Stores user profiles

---

## The Website Structure

### Sections of the Site

```
┌─────────────────────────────────────────┐
│         NAVIGATION BAR                   │
│  Logo | Menu | Login Button | Profile   │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         HERO SECTION                     │
│  Beautiful photo of resort               │
│  Welcome message                         │
│  "Explore Cottages" button               │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         ABOUT SECTION                    │
│  Resort story                            │
│  Key features (3 columns)                │
│  Stats (15 cottages, 5000+ guests)       │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         COTTAGES SECTION                 │
│  Photos of floating cottages             │
│  Description and amenities               │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         RENTALS SECTION                  │
│  Kayaks, snorkeling gear, etc.          │
│  Equipment descriptions                  │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         REVIEWS SECTION                  │
│  Average rating (4.8 stars)             │
│  First 2 reviews shown                   │
│  "See More" button                       │
│  Submit review button (if logged in)     │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         CONTACT SECTION                  │
│  Address                                 │
│  Phone number                            │
│  Contact form                            │
│  Map                                     │
└─────────────────────────────────────────┘
             ↓
┌─────────────────────────────────────────┐
│         FOOTER                           │
│  Copyright info                          │
│  Links                                   │
└─────────────────────────────────────────┘
```

---

## Security & Protection

### How Passwords Are Protected

**Scenario**: Sarah creates her account with password "BeachLife2024"

```
WHAT HAPPENS:
1. Sarah types her password: "BeachLife2024"
2. The computer doesn't save it directly
3. Instead, it "scrambles" it using special math
4. The scrambled version might look like:
   "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS"
5. This scrambled version is saved in the database

WHY THIS IS SAFE:
- If someone steals the database, they just get scrambled passwords
- You can't "unscramble" them to get the real password
- Even the website owner doesn't know the real password!

WHEN SARAH LOGS IN:
1. She types: "BeachLife2024"
2. The system scrambles it
3. Compares the scrambled version to what's saved
4. If they match → "Welcome, Sarah!"
5. If they don't match → "Wrong password"
```

### Row Level Security (RLS)

Think of it like a filing cabinet with locks:

```
The Cabinet Contents:
├── Sarah's file (reviewed on Dec 15)
├── John's file (reviewed on Dec 10)
└── Maria's file (reviewed on Dec 12)

THE RULE:
- Sarah can only open her own file
- John can only open his own file
- Maria can only open her file
- Admin can open all files

RESULT:
- Sarah can't see John's personal info
- John can't read Maria's password
- Everyone's data stays private
```

### Other Security Measures

1. **Secure Connection (HTTPS)**
   - Data travels in a locked tunnel
   - Like sending mail in a sealed envelope vs. a postcard

2. **Login Audit Trail**
   - Every login is recorded
   - When Sarah logs in, the system records:
     - What time
     - What device
     - What IP address (computer's "address")
   - Helps detect unusual activity

3. **Email Verification**
   - Ready to verify emails (not active yet)
   - Ensures email is real before allowing account

---

## How Data Flows

### When Sarah Submits a Review

```
Sarah's Computer (Browser)
         ↓
    [Review Form]
    Rating: ⭐⭐⭐⭐⭐
    Title: "Amazing Experience!"
    Comment: "Best resort ever..."
         ↓
    [Review Button Clicked]
         ↓ (Over the Internet - ENCRYPTED)
  ──────────────────
         ↓
    Supabase Server
    [Receives the data]
         ↓
    [Checks: Is Sarah logged in?]
    [Checks: Is the data valid?]
         ↓
    PostgreSQL Database
    [Saves review to table]
    ├── ID: unique identifier
    ├── user_id: Sarah's ID
    ├── rating: 5
    ├── title: "Amazing Experience!"
    ├── comment: "Best resort ever..."
    ├── created_at: 2024-12-16 14:32:00
    └── verified_guest: true
         ↓
    [Success message sent back]
         ↓ (Over the Internet - ENCRYPTED)
  ──────────────────
         ↓
    Sarah's Computer
    [Shows "Review posted!"]
         ↓
    [Page refreshes to show new review]
```

### When a New User Views Reviews

```
New Visitor Opens Website
         ↓
    Browser downloads:
    ├── HTML (structure)
    ├── CSS (styling)
    ├── JavaScript (interactive)
    └── Images (photos)
         ↓
    [User scrolls to Reviews section]
         ↓
    JavaScript asks server:
    "Get me the first 2 reviews"
         ↓ (Over Internet)
  ──────────────────
         ↓
    Supabase Server
    [Queries PostgreSQL]
    ↓
    PostgreSQL
    [Searches Reviews table]
    [Finds latest 2 reviews]
    [Attaches user names]
    [Returns data]
         ↓
    [Server sends data back]
         ↓ (Over Internet)
  ──────────────────
         ↓
    Browser receives data:
    Review 1: Sarah | ⭐⭐⭐⭐⭐ | "Amazing!"
    Review 2: John | ⭐⭐⭐⭐ | "Great stay"
         ↓
    [JavaScript displays reviews on page]
         ↓
    Visitor sees reviews with nice formatting
```

---

## File Organization

### The Project Structure (Like Folders in Your Computer)

```
balatasan-shores-ui/
│
├── 📁 src/  (Source code)
│   ├── 📁 pages/
│   │   ├── Index.tsx          ← Homepage
│   │   ├── Login.tsx          ← Login page
│   │   ├── Signup.tsx         ← Sign up page
│   │   └── NotFound.tsx       ← Error page
│   │
│   ├── 📁 components/
│   │   ├── Navbar.tsx         ← Top navigation bar
│   │   ├── Hero.tsx           ← Welcome section
│   │   ├── About.tsx          ← About section
│   │   ├── Cottages.tsx       ← Cottages section
│   │   ├── Rentals.tsx        ← Rentals section
│   │   ├── Reviews.tsx        ← Reviews section
│   │   ├── Contact.tsx        ← Contact section
│   │   ├── Footer.tsx         ← Footer
│   │   └── 📁 ui/            ← Reusable buttons, inputs, etc.
│   │
│   ├── 📁 hooks/
│   │   └── useAuth.ts         ← Login logic (keeps you logged in)
│   │
│   ├── 📁 lib/
│   │   ├── authService.ts     ← Connects to database for login/signup
│   │   ├── reviewService.ts   ← Connects to database for reviews
│   │   └── supabaseClient.ts  ← Connection to Supabase
│   │
│   ├── App.tsx                ← Main app file (routes pages)
│   └── main.tsx               ← Starts everything
│
├── 📁 database/
│   ├── schema.sql             ← Database structure
│   ├── drop_schema.sql        ← Deletes old database
│   ├── drop_reviews.sql       ← Deletes reviews
│   └── insert_reviews.sql     ← Adds sample reviews
│
├── 📁 public/
│   └── Images and files users see
│
├── package.json               ← List of tools used
├── .env.local                 ← Secret passwords (not in code!)
├── vite.config.ts            ← Build settings
└── tsconfig.json             ← TypeScript settings
```

### What Each Type of File Does

**`.tsx` files** (TypeScript + React)
- Mix of code instructions and HTML-like structure
- Used for components (buttons, forms, pages)
- Example: `Login.tsx` creates the login form

**`.ts` files** (TypeScript)
- Pure code instructions
- Usually for "helper" functions
- Example: `authService.ts` handles database connections

**`.sql` files** (Database language)
- Instructions for the database
- Creates tables, stores data
- Example: `schema.sql` creates all database tables

**`.json` files** (Data format)
- Lists of settings and configuration
- Like a settings file
- Example: `package.json` lists all tools used

---

## Key Components Explained

### 1. Navigation Bar (Navbar.tsx)

```
What you see:
┌──────────────────────────────────────────┐
│ Balatasan Logo | Home About Cottages ... │
│                          Login Button    │
└──────────────────────────────────────────┘

What happens:
- You click "Home" → Smoothly scrolls to top
- You click "About" → Scrolls to About section
- You click "Login" → Takes you to /login page
- If logged in, shows: "Welcome, Sarah" + "Logout"
```

### 2. Login Page (Login.tsx)

```
What you see:
┌─────────────────────────────┐
│ Welcome back to Balatasan   │
│ Email: [____________________│
│ Password: [_______________]│
│ ☑ Remember me              │
│ [Sign In Button]            │
│ Don't have account? Sign up │
└─────────────────────────────┘

What happens:
1. You type email
2. You type password
3. You click "Sign In"
4. Code checks database: "Is this real?"
5. Database checks: "Does password match?"
6. If YES: Shows "Welcome!" and redirects home
7. If NO: Shows "Wrong email or password"
```

### 3. Signup Page (Signup.tsx)

```
What you see:
┌──────────────────────────────────┐
│ Create Your Account              │
│ First Name: [__________________] │
│ Last Name: [___________________] │
│ Email: [_______________________] │
│ Phone: [________________________] │
│ Password: [_____________________] │
│ Confirm Password: [_____________] │
│ [Create Account Button]          │
│ Already have account? Log in     │
└──────────────────────────────────┘

What happens:
1. You fill in all fields
2. Code checks:
   - Is email format correct? (has @ and .)
   - Is password at least 8 characters?
   - Do passwords match?
   - Are all fields filled?
3. You click "Create Account"
4. Code scrambles password
5. Data sends to database
6. Database saves your info
7. You're redirected to login
```

### 4. Reviews Section (Reviews.tsx)

```
What you see:
┌────────────────────────────────┐
│ Average Rating: 4.8 ⭐⭐⭐⭐⭐ │
│ Based on 5 reviews             │
│ 5⭐ ████████████ 3 reviews      │
│ 4⭐ ██████ 1 review            │
│ 3⭐ (empty)                    │
│ 2⭐ (empty)                    │
│ 1⭐ (empty)                    │
│ [Share Your Experience Button] │
└────────────────────────────────┘

Reviews shown:
┌────────────────────────────────┐
│ Sarah (Dec 15)  ⭐⭐⭐⭐⭐      │
│ Verified Guest                 │
│ "Amazing Experience!"          │
│ Had the most amazing time...   │
└────────────────────────────────┘

┌────────────────────────────────┐
│ John (Dec 10)  ⭐⭐⭐⭐        │
│ Verified Guest                 │
│ "Great Stay with Minor Issues" │
│ Overall wonderful experience...│
└────────────────────────────────┘

[See More Reviews (3 more)]

What happens:
1. Page loads
2. Code asks database: "Get reviews for resort"
3. Database returns 2 most recent reviews
4. Reviews display with formatting
5. Click "See More" → Shows 3 more (total 5)
6. If logged in: Can click "Share Your Experience"
```

### 5. Authentication Service (authService.ts)

Think of this as the "helper robot" that:

```
SIGNUP:
1. Takes email, password, name, phone
2. Scrambles password
3. Sends to database
4. Database stores new user
5. Returns success/error

LOGIN:
1. Takes email, password
2. Asks database: "Do you have this email?"
3. Database: "Yes, here's the scrambled password"
4. Compares scrambled passwords
5. If match: Creates session token
6. Returns user info

LOGOUT:
1. Deletes session token
2. Clears user info from browser memory
3. Redirects to homepage

PASSWORD RESET:
1. Takes email
2. Creates temporary token
3. Sends reset link (future feature)
```

### 6. useAuth Hook (useAuth.ts)

Think of this as a "memory keeper" that:

```
REMEMBERS:
✓ Is user logged in? (true/false)
✓ Who is the user? (name, email, etc.)
✓ Are we loading? (waiting for database)
✓ What errors happened?

PROVIDES FUNCTIONS:
- login(email, password)
- signup(details)
- logout()
- getCurrentUser()

AUTOMATICALLY:
- Checks if user is still logged in when page loads
- Saves login state to browser memory
- Updates when user logs in/out
- Shares this info with all pages
```

---

## Common Questions

### Q: What does "Database" mean?

**A:** A database is like a really organized filing cabinet:

```
Imagine physical files:
┌─────────────────────────────┐
│ FILING CABINET              │
├─────────────────────────────┤
│ DRAWER 1: Users             │
│  ├─ File: John              │
│  ├─ File: Sarah             │
│  └─ File: Maria             │
├─────────────────────────────┤
│ DRAWER 2: Reviews           │
│  ├─ File: John's review     │
│  ├─ File: Sarah's review    │
│  └─ File: Maria's review    │
├─────────────────────────────┤
│ DRAWER 3: Bookings          │
│  ├─ File: Dec 15-20 booking │
│  └─ File: Jan 5-10 booking  │
└─────────────────────────────┘

A digital database does the same thing:
- Stores information
- Organizes it in tables (like spreadsheets)
- Lets you search quickly
- Keeps it safe
```

### Q: What's the difference between "Frontend" and "Backend"?

**A:** 

**Frontend** = What you see and interact with
- Website in your browser
- Buttons you click
- Forms you fill
- Text you read
- React handles this

**Backend** = The invisible helper
- Supabase server
- Database with stored info
- Logic that runs on server
- Never seen by user
- Handles login security

**Analogy**: Restaurant
- Frontend = What customer sees (menu, seating, waiters)
- Backend = Kitchen (cooking, storing ingredients, prep)

### Q: What is "Supabase"?

**A:** Supabase is a service that provides:

1. **Server space** - To store your database
2. **Database management** - Handles PostgreSQL
3. **User authentication** - Helps manage logins
4. **API** - Easy way for React to talk to database
5. **Security** - Protects your data

It's like renting space in a cloud-based filing cabinet company instead of buying your own cabinet.

### Q: What does "API" mean?

**A:** API = "Application Programming Interface"

Imagine you're at a restaurant:
- **You** = React/Frontend
- **Waiter** = API
- **Kitchen** = Database/Supabase

You don't go directly to the kitchen. You tell the waiter what you want, and they get it for you.

Similarly:
- React doesn't directly access the database
- React uses the API to ask for information
- Supabase delivers the information through the API

### Q: What are those `.tsx` files?

**A:** `.tsx` = "TypeScript with React"

It's a mix of:
- **TypeScript** = Safer coding language
- **React** = Makes interactive websites
- **JSX** = Special syntax mixing code and HTML

Example snippet:
```
function LoginButton() {
  return <button onClick={handleLogin}>Sign In</button>
}
```

This is both code and looks like HTML!

### Q: Why is password hashing important?

**A:** Because if the database is hacked:

```
WITHOUT HASHING:
Hacker gets: "Sarah" | "BeachLife2024"
Result: Can log in as Sarah! 🚨

WITH HASHING:
Hacker gets: "Sarah" | "$2a$10$N9qo8...S86E36P4/OFS"
Result: Can't figure out password 🔒
Hackers would need to guess ~10 billion times!
```

### Q: How much does this cost to run?

**A:** 
- **Supabase free tier**: $0-50/month (up to 500MB database)
- **Hosting**: $0-40/month (Vercel, Netlify, etc.)
- **Domain**: $10-15/year

For small/medium traffic: Totally free or very cheap!

### Q: How long does it take to load?

**A:** Usually 2-4 seconds for:
1. Download HTML structure
2. Download styling (CSS)
3. Download code (JavaScript)
4. Download images
5. Browser displays everything

On slow internet: Might take 5-10 seconds

### Q: Can hackers see my password?

**A:** No! Three protections:

1. **HTTPS encryption** - Data travels in locked tunnel
2. **Password hashing** - Password is scrambled before storing
3. **Row Level Security** - Database prevents unauthorized access

Even website owner can't see your real password!

### Q: What data is stored about me?

**A:**
```
Stored automatically:
✓ Email
✓ Password (scrambled)
✓ First name
✓ Last name
✓ Phone number
✓ When you created account
✓ When you last logged in
✓ Your reviews (if you wrote any)

NOT stored:
✗ Credit card info (not built yet)
✗ IP address (not in this version)
✗ Location (not in this version)
```

### Q: What if I want to delete my account?

**A:** Contact support. Your data can be:
- Completely deleted
- Anonymous­ized (kept but name removed)
- Kept for records (if you made reservations)

### Q: Can I use the website on my phone?

**A:** Yes! It's "responsive" which means:
- Automatically resizes for phone screens
- Buttons are finger-friendly
- Text is readable
- Works on Android and iOS

No app needed - just open in browser!

### Q: How do reviews work?

**A:** 
```
WORKFLOW:
1. User logs in
2. Scrolls to Reviews section
3. Sees rating stats (4.8 stars out of 5)
4. Sees first 2 reviews
5. Can click "See More" to see more
6. If logged in, can click "Share Review"
7. Form opens: rating + title + comment
8. User fills form
9. Clicks "Submit"
10. Review saved to database
11. Review appears immediately for everyone

CALCULATION OF AVERAGE:
All review ratings added up ÷ number of reviews
Example: (5 + 5 + 4) ÷ 3 = 4.67 stars
```

---

## Final Thoughts

### Why This Architecture?

This project uses modern web development because:

1. **Security** - Passwords are protected
2. **Speed** - React makes interactions instant
3. **Scalability** - Can handle thousands of users
4. **Maintainability** - Code is organized and clean
5. **User Experience** - Mobile-friendly and beautiful

### What Makes It Special?

✨ **Custom Authentication**
- Doesn't rely on third-party login services
- Full control over security
- Can add custom features easily

✨ **Real Database**
- Not just hardcoded data
- Information persists (stays saved)
- Can grow as needed

✨ **Review System**
- Shows real guest feedback
- Transparent and trustworthy
- Helps build credibility

✨ **Professional Design**
- Beautiful UI matching resort theme
- Works perfectly on all devices
- Professional coding standards

### Future Expansions

Ready to add:
- Password reset
- Email verification
- User profile editing
- Cottage booking system
- Payment processing
- Admin dashboard
- Mobile app

---

## Summary

### The Simple Truth

This website is like a **digital storefront** with:
1. A **registration desk** (sign up/login)
2. A **brochure** (information about resort)
3. A **guest book** (reviews section)
4. A **filing system** (database to store everything)
5. **Security guards** (encryption and protection)

Everything is connected safely and securely!

---

*This manual was created for non-programmers to understand how the Balatasan Beach Resort website works.*

*If you're curious about something specific, ask! Technology should be understandable to everyone.* 💡

*Last Updated: December 2025*
*Version: 1.0*
