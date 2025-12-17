# Database Setup Guide - Balatasan Beach Resort

## 🚀 Quick Start with Supabase

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub or email
4. Create a new organization (e.g., "Balatasan Resort")
5. Create a new project
   - Project name: `balatasan-beach`
   - Region: Choose closest to Philippines (Singapore or Tokyo recommended)
   - Database password: Create a strong password and save it
6. Wait for provisioning (2-3 minutes)

### Step 2: Run SQL Schema
1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `database/schema.sql`
4. Paste into the SQL editor
5. Click **Run**
6. Verify all tables are created in the **Table Editor**

### Step 3: Get API Credentials
1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **Anon Key** (public key for frontend)
   - **Service Role Key** (keep secret, for backend only)

---

## 📦 Install Dependencies

Run these commands:

```bash
npm install @supabase/supabase-js bcryptjs jsonwebtoken
npm install -D @types/bcryptjs
```

Or if using bun (which you have):

```bash
bun add @supabase/supabase-js bcryptjs jsonwebtoken
bun add -d @types/bcryptjs
```

---

## 🔑 Environment Variables

Create a `.env.local` file in your project root:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

**Never commit API keys!** Add to `.gitignore`:
```
.env.local
.env
```

---

## 📝 Sample Data

### Test User Credentials:

| Email | Password | Role |
|-------|----------|------|
| john@example.com | test123 | User |
| maria@example.com | test123 | User |
| admin@balatasan.com | test123 | Admin |

**Note:** The password_hash values in the schema use bcrypt. To generate your own:

```bash
# Online: https://bcrypt-generator.com/
# Password: test123
# Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS
```

---

## 🔐 Database Tables Overview

### `users`
- Core user authentication data
- Fields: email, password_hash, first_name, last_name, phone_number, email_verified, is_active, timestamps

### `user_profiles`
- Extended user information
- Fields: avatar_url, bio, address, city, province, postal_code, country, date_of_birth, preferred_language

### `bookings`
- Cottage/rental reservations
- Fields: cottage_name, check_in_date, check_out_date, number_of_guests, total_price, status

### `password_reset_tokens`
- For secure password reset functionality
- Fields: token, expires_at, used

### `login_history`
- Security audit trail
- Fields: ip_address, user_agent, login_successful

---

## 🛡️ Security Features Included

✅ **Password Hashing** - bcrypt with salt rounds  
✅ **Row Level Security (RLS)** - Users can only access their own data  
✅ **JWT Tokens** - Secure authentication tokens  
✅ **Email Verification** - email_verified flag  
✅ **Login Audit Trail** - Track all login attempts  
✅ **Password Reset Tokens** - Expire after use  

---

## 📚 Next Steps

1. **Frontend Integration**: See `docs/authentication-setup.md` for React integration
2. **Backend API** (Optional): Create Node.js/Express backend for sensitive operations
3. **Email Verification**: Integrate with SendGrid or Resend for email confirmations
4. **Two-Factor Authentication**: Add 2FA for enhanced security

---

## 🚨 Production Checklist

- [ ] Enable SSL enforcement
- [ ] Set up CORS properly for your domain
- [ ] Enable rate limiting on auth endpoints
- [ ] Configure custom SMTP for emails
- [ ] Set up backups
- [ ] Monitor logs for suspicious activity
- [ ] Use environment-specific API keys
- [ ] Enable VPC for database if needed
