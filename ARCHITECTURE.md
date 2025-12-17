# Architecture & Flow Diagrams

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Pages & Components                         │   │
│  │  - Login.tsx                                          │   │
│  │  - Navbar.tsx (with Login button)                     │   │
│  │  - User Dashboard (future)                            │   │
│  └──────────────────────────────────────────────────────┘   │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Hooks & Services                            │   │
│  │  - useAuth() Hook                                     │   │
│  │  - authService.ts                                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                         ↓
         ┌───────────────┴────────────────┐
         ↓                                ↓
    localStorage                  API Calls
    (Tokens)                       (HTTPS)
         ↓                                ↓
┌─────────────────────────────────────────────────────────────┐
│               Supabase Cloud Platform                        │
│  (PostgreSQL Database + Auth + REST API)                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           PostgreSQL Database                        │   │
│  │  Tables:                                             │   │
│  │  - users (authentication)                            │   │
│  │  - user_profiles (extended data)                     │   │
│  │  - bookings (reservations)                           │   │
│  │  - password_reset_tokens                             │   │
│  │  - login_history (audit trail)                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │        Row Level Security (RLS)                      │   │
│  │  - Users only see their own data                     │   │
│  │  - Admin can see everything (future)                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           REST API Endpoints                         │   │
│  │  - /auth/v1/signup                                   │   │
│  │  - /auth/v1/token (login)                            │   │
│  │  - /auth/v1/user (get current user)                  │   │
│  │  - Tables access via /rest/v1/                       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Authentication Flow

```
User Opens App
    ↓
App Loads → useAuth() checks localStorage for token
    ↓
Has Token? → Yes → Validate with Supabase
    ↓                    ↓
   No              Valid?
    ↓               Yes ↓ No
Show Login      Set user   Clear
Page            state      token
    ↓            ↓          ↓
User Enters   Go to    Show
Credentials   Home     Login
    ↓                   ↓
Click Login      User tries
    ↓            again
authService.login()
    ↓
Send to Supabase
    ↓
Validate password_hash
    ↓
Valid?
    ├─ Yes → Generate JWT
    │          ↓
    │      Return token
    │          ↓
    │      Store in localStorage
    │          ↓
    │      Record in login_history
    │          ↓
    │      Redirect to home
    │          ↓
    │      ✅ Logged In
    │
    └─ No → Return error
              ↓
          Show error message
              ↓
          User tries again
```

---

## 📊 Database Schema Diagram

```
┌─────────────────────────────────────────────┐
│              USERS TABLE                    │
├─────────────────────────────────────────────┤
│ id (UUID)                    PRIMARY KEY    │
│ email (VARCHAR)              UNIQUE         │
│ password_hash (VARCHAR)                     │
│ first_name (VARCHAR)                        │
│ last_name (VARCHAR)                         │
│ phone_number (VARCHAR)                      │
│ is_active (BOOLEAN)                         │
│ email_verified (BOOLEAN)                    │
│ created_at (TIMESTAMP)                      │
│ updated_at (TIMESTAMP)                      │
│ last_login (TIMESTAMP)                      │
└─────────────────────────────────────────────┘
           │
           │ 1:1
           ↓
┌─────────────────────────────────────────────┐
│           USER_PROFILES TABLE               │
├─────────────────────────────────────────────┤
│ id (UUID)                    PRIMARY KEY    │
│ user_id (UUID)               FOREIGN KEY    │
│ avatar_url (VARCHAR)                        │
│ bio (TEXT)                                  │
│ address (VARCHAR)                           │
│ city (VARCHAR)                              │
│ province (VARCHAR)                          │
│ postal_code (VARCHAR)                       │
│ country (VARCHAR)                           │
│ date_of_birth (DATE)                        │
│ preferred_language (VARCHAR)                │
│ created_at (TIMESTAMP)                      │
│ updated_at (TIMESTAMP)                      │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│            BOOKINGS TABLE                   │
├─────────────────────────────────────────────┤
│ id (UUID)                    PRIMARY KEY    │
│ user_id (UUID)               FOREIGN KEY    │
│ cottage_name (VARCHAR)                      │
│ check_in_date (DATE)                        │
│ check_out_date (DATE)                       │
│ number_of_guests (INT)                      │
│ total_price (DECIMAL)                       │
│ status (VARCHAR)                            │
│ created_at (TIMESTAMP)                      │
│ updated_at (TIMESTAMP)                      │
└─────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│       PASSWORD_RESET_TOKENS TABLE                    │
├──────────────────────────────────────────────────────┤
│ id (UUID)                       PRIMARY KEY          │
│ user_id (UUID)                  FOREIGN KEY          │
│ token (VARCHAR)                 UNIQUE               │
│ expires_at (TIMESTAMP)                               │
│ used (BOOLEAN)                                       │
│ created_at (TIMESTAMP)                               │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│          LOGIN_HISTORY TABLE                         │
├──────────────────────────────────────────────────────┤
│ id (UUID)                       PRIMARY KEY          │
│ user_id (UUID)                  FOREIGN KEY          │
│ ip_address (VARCHAR)                                 │
│ user_agent (TEXT)                                    │
│ login_successful (BOOLEAN)                           │
│ created_at (TIMESTAMP)                               │
└──────────────────────────────────────────────────────┘
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────────────┐
│         Application Security Layer              │
│  - Input validation with Zod                    │
│  - HTTPS only in production                     │
│  - XSS prevention via React escaping            │
│  - CSRF tokens for state-changing operations    │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│            Frontend Security Layer              │
│  - JWT tokens in httpOnly cookies (future)      │
│  - Token refresh on expiry                      │
│  - Protected routes with ProtectedRoute         │
│  - Secure logout clearing all data              │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│        Transport Security Layer (HTTPS)         │
│  - SSL/TLS encryption                           │
│  - Certificate pinning (optional)               │
│  - Secure headers setup                         │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│       Supabase API Security Layer               │
│  - JWT token validation                         │
│  - API key verification                         │
│  - Rate limiting on auth endpoints              │
│  - Request signing                              │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│     Database Security Layer (Row Level Security)│
│  - RLS policies prevent unauthorized access     │
│  - Users see only their own data                │
│  - Admin policies for management (future)       │
│  - Audit logging on sensitive operations        │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│      Password Security Layer (Encryption)       │
│  - bcrypt hashing with salt (10 rounds)         │
│  - Never stored in plain text                   │
│  - Compared using constant-time comparison      │
│  - Automatic salting per password               │
└─────────────────────────────────────────────────┘
```

---

## 📱 Component Hierarchy

```
App
├── BrowserRouter
│   ├── Navbar
│   │   └── Login Button (links to /login)
│   │
│   └── Routes
│       ├── / (Home)
│       ├── /login
│       │   └── Login Page
│       │       ├── Email Input
│       │       ├── Password Input
│       │       ├── Remember Me Checkbox
│       │       ├── Submit Button
│       │       └── Error Display
│       │
│       └── * (NotFound)
│
└── Providers
    ├── QueryClientProvider (React Query)
    ├── TooltipProvider (Radix UI)
    ├── Toaster (Toast notifications)
    └── Sonner (Toast notifications)
```

---

## 🔄 State Management Flow

```
User Action → useAuth Hook
              ├── Calls authService function
              ├── Updates loading state
              │   ├── isLoading = true
              │   └── isLoading = false
              │
              ├── Updates user state
              │   ├── user = null (logged out)
              │   └── user = { id, email, ... } (logged in)
              │
              └── Updates error state
                  ├── error = null (no error)
                  └── error = "Error message" (error occurred)

Component watches these states and re-renders accordingly
```

---

## 📈 Data Flow Examples

### Login Flow
```
User Input
    ↓
handleSubmit()
    ↓
login(email, password)
    ↓
authService.login()
    ↓
Supabase API
    ↓
Password Hash Validation
    ↓
Generate JWT
    ↓
Return token
    ↓
Store in localStorage
    ↓
Update user state
    ↓
Navigate to home
    ↓
Record login_history
```

### Protected Route Check
```
Component Mounts
    ↓
useAuth() checks isAuthenticated
    ↓
isAuthenticated = true?
    ├─ Yes → Render component
    └─ No → Redirect to /login
```

---

## 🚀 Deployment Architecture (Future)

```
┌──────────────────────────────────────────────────────────┐
│                  Production Environment                  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │    Frontend (Vercel / Netlify / AWS S3)            │  │
│  │  - React SPA (compiled & minified)                 │  │
│  │  - CDN distribution for fast delivery              │  │
│  │  - HTTPS/SSL certificates                         │  │
│  └────────────────────────────────────────────────────┘  │
│                        ↓                                  │
│  ┌────────────────────────────────────────────────────┐  │
│  │    API Gateway / Edge Functions (Optional)         │  │
│  │  - Rate limiting                                   │  │
│  │  - DDoS protection                                 │  │
│  │  - CORS configuration                             │  │
│  └────────────────────────────────────────────────────┘  │
│                        ↓                                  │
│  ┌────────────────────────────────────────────────────┐  │
│  │    Supabase Managed Database                       │  │
│  │  - Automated backups                               │  │
│  │  - Point-in-time recovery                          │  │
│  │  - Replication for high availability               │  │
│  │  - Encrypted at rest                               │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │    Monitoring & Logging                            │  │
│  │  - Error tracking (Sentry, LogRocket)              │  │
│  │  - Performance monitoring (Datadog, New Relic)     │  │
│  │  - Audit logs for security                         │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

---

## 📊 User Journey Map

```
New User                              Returning User
    ↓                                       ↓
Visit Site                            Open App
    ↓                                       ↓
Click Login                           useAuth checks
    ↓                                 localStorage for
    ├─ No Account?                    token
    │   ↓                                 ↓
    │ Click Signup ──────────────────→ Has valid token?
    │   ↓                                 ├─ Yes → Auto-login
    │ Create Account                     │       Go to home
    │   ↓                                 └─ No → Show login
    │ Verify Email                           ↓
    │   ↓                                    ↓
    │ Login                             User provides
    └──────────────────────────────────→ credentials
                                            ↓
                                        validatePassword()
                                            ↓
                                        Generate JWT
                                            ↓
                                        Store token
                                            ↓
                                        Record login_history
                                            ↓
                                        ✅ Authenticated
                                            ↓
                                        Access protected resources
```
