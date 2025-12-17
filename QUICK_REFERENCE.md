# 🏖️ Balatasan Beach Resort - Quick Reference Card

## 🚀 Quick Start (35 minutes)

```
1. Create Supabase Account (5 min)
   → https://supabase.com
   
2. Get API Keys (2 min)
   → Settings → API
   → Copy URL & Anon Key
   
3. Create .env.local (1 min)
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your_key_here
   
4. Run Database Schema (5 min)
   → Copy database/schema.sql
   → Paste in Supabase SQL Editor
   → Click Run
   
5. Install Dependencies (2 min)
   bun add @supabase/supabase-js bcryptjs jsonwebtoken
   
6. Test! (2 min)
   bun dev
   → Visit http://localhost:5173/login
   → Login: john@example.com / test123
```

---

## 📁 Key Files

```
✅ src/pages/Login.tsx          ← Login page with DB auth
✅ src/hooks/useAuth.ts         ← Auth state management
✅ src/lib/authService.ts       ← Auth API functions
✅ src/components/Navbar.tsx    ← Login button
✅ database/schema.sql          ← Database structure
```

---

## 🔐 Test Credentials

```
Email: john@example.com
Password: test123

Email: maria@example.com
Password: test123

Email: admin@balatasan.com
Password: test123
```

---

## 🗄️ Database Tables

```
users
├── id (UUID)
├── email (UNIQUE)
├── password_hash (bcrypt)
├── first_name, last_name
├── phone_number
├── is_active, email_verified
└── created_at, updated_at

user_profiles (1:1 with users)
├── avatar_url
├── bio, address, city
├── province, postal_code
├── date_of_birth
└── preferred_language

bookings (many with users)
├── cottage_name
├── check_in_date, check_out_date
├── number_of_guests
├── total_price
└── status (pending/confirmed/completed)

password_reset_tokens
├── token (UNIQUE)
├── expires_at
└── used

login_history
├── ip_address
├── user_agent
└── login_successful
```

---

## 🎯 Using the Auth Hook

```typescript
import { useAuth } from '@/hooks/useAuth';

export function MyComponent() {
  const { user, isAuthenticated, login, logout, error } = useAuth();
  
  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }
  
  return (
    <div>
      <h1>Welcome, {user?.first_name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 🔒 Security Features

| Feature | Implementation |
|---------|-----------------|
| Password Hashing | bcrypt (10 rounds) |
| Sessions | JWT tokens |
| Access Control | Row Level Security |
| Audit Trail | login_history table |
| Email Verification | email_verified flag |
| Token Expiration | expires_at timestamps |

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| SETUP_SUMMARY.md | ← START HERE |
| DATABASE_SETUP.md | Supabase setup |
| AUTHENTICATION_SETUP.md | Code examples |
| ARCHITECTURE.md | System design |
| SQL_QUERIES.md | Useful queries |
| IMPLEMENTATION_CHECKLIST.md | Verification steps |
| DELIVERY_SUMMARY.md | What was delivered |

---

## 🚨 Common Issues & Fixes

```
Error: "Cannot find module '@supabase/supabase-js'"
→ Run: bun add @supabase/supabase-js

Error: "Missing Supabase URL or API key"
→ Create .env.local with credentials

Error: "Invalid login credentials"
→ Check email spelling
→ Verify password (case-sensitive)
→ Ensure user exists in database

Error: CORS error
→ Check Supabase API settings
→ Verify API key permissions
```

---

## 💻 Code Examples

### Login Form
```tsx
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const { login, isLoading, error } = useAuth();

const handleLogin = async (e) => {
  e.preventDefault();
  const result = await login(email, password);
  if (result.success) navigate('/');
};
```

### Protected Route
```tsx
export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div>Loading...</div>;
  return isAuthenticated ? children : <Navigate to="/login" />;
};
```

### User Profile
```tsx
export const Profile = () => {
  const { user } = useAuth();
  return <h1>Welcome, {user?.first_name}!</h1>;
};
```

---

## 📊 API Endpoints (Supabase)

```
POST /auth/v1/signup
  → Register new user

POST /auth/v1/token
  → Login with email/password

GET /auth/v1/user
  → Get current user

POST /auth/v1/recovery
  → Request password reset

GET /rest/v1/users
  → Get users (with RLS)

GET /rest/v1/bookings
  → Get bookings (with RLS)
```

---

## 🔄 Data Flow

```
User Input
   ↓
useAuth().login(email, password)
   ↓
authService.login()
   ↓
Supabase API
   ↓
PostgreSQL Query
   ↓
Compare bcrypt hashes
   ↓
Return JWT token
   ↓
Store in localStorage
   ↓
Update React state
   ↓
Navigate to home
```

---

## ⏱️ Timeline

| Phase | Time | Status |
|-------|------|--------|
| Setup Supabase | 5 min | ⏳ |
| Get API Keys | 2 min | ⏳ |
| Create .env.local | 1 min | ⏳ |
| Run Database Schema | 5 min | ⏳ |
| Install Dependencies | 2 min | ⏳ |
| Test Login | 2 min | ⏳ |
| **TOTAL** | **20 min** | ⏳ |

---

## 📱 Responsive Design

```
Desktop: ✅ Full layout
Tablet:  ✅ Optimized columns
Mobile:  ✅ Touch-friendly buttons
```

---

## 🎨 Styling

```
Font: Playfair Display (headings), Outfit (body)
Primary Color: #4a5568 (dark ocean)
Accent Color: #d97706 (coral)
Background: #fffbf7 (light sand)
```

---

## 🔑 Environment Variables

```env
# .env.local

# Required for Supabase
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional
VITE_SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## ✅ Verification Checklist

- [ ] Supabase account created
- [ ] Database schema running
- [ ] .env.local configured
- [ ] Dependencies installed
- [ ] Dev server running
- [ ] Login page loads
- [ ] Can log in with credentials
- [ ] Redirected to home
- [ ] Navbar has login button
- [ ] No console errors

---

## 🎓 Learning Resources

- Supabase Docs: https://supabase.com/docs
- PostgreSQL Docs: https://www.postgresql.org/docs/
- React Docs: https://react.dev
- JWT Guide: https://jwt.io

---

## 📞 Support

1. Check SETUP_SUMMARY.md
2. Review AUTHENTICATION_SETUP.md
3. See ARCHITECTURE.md for diagrams
4. Check browser console for errors
5. Verify .env.local settings

---

## 🚀 Ready to Go!

Follow this sequence:
1. Read SETUP_SUMMARY.md
2. Follow the 6 setup steps above
3. Test with provided credentials
4. Read AUTHENTICATION_SETUP.md for integration
5. Build your features!

---

**System Status: ✅ READY**  
**Setup Time: 20-35 minutes**  
**Cost: FREE (Supabase free tier)**  
**Difficulty: EASY**

---

**START HERE → [SETUP_SUMMARY.md](./SETUP_SUMMARY.md)** 🎉
