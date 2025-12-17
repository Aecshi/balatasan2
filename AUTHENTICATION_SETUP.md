# Authentication Setup & Integration Guide

## 📋 Table of Contents
1. [Installation](#installation)
2. [Environment Setup](#environment-setup)
3. [Database Schema](#database-schema)
4. [Using the Authentication Hook](#using-the-authentication-hook)
5. [Protected Routes](#protected-routes)
6. [API Reference](#api-reference)
7. [Security Best Practices](#security-best-practices)

---

## Installation

### Step 1: Install Dependencies

Using bun:
```bash
bun add @supabase/supabase-js bcryptjs jsonwebtoken
bun add -d @types/bcryptjs
```

Or npm:
```bash
npm install @supabase/supabase-js bcryptjs jsonwebtoken
npm install -D @types/bcryptjs
```

### Step 2: Create `.env.local` file

In the root of your project, create `.env.local`:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

> ⚠️ **Important**: Never commit this file. Add to `.gitignore`

### Step 3: Set up Supabase

See `DATABASE_SETUP.md` for detailed Supabase configuration.

---

## Environment Setup

### .env.local Template

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: For backend services
VITE_SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Where to find these:**
1. Log in to [supabase.com](https://supabase.com)
2. Select your project
3. Go to **Settings** → **API**
4. Copy the values from the displayed keys

---

## Database Schema

### Tables

#### `users`
Core authentication table with user credentials.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone_number VARCHAR(20),
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP
);
```

#### `user_profiles`
Extended profile information.

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  avatar_url VARCHAR(255),
  bio TEXT,
  address VARCHAR(255),
  city VARCHAR(100),
  province VARCHAR(100),
  postal_code VARCHAR(20),
  country VARCHAR(100),
  date_of_birth DATE,
  preferred_language VARCHAR(50) DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### `bookings`
Guest reservations for cottages/rentals.

```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  cottage_name VARCHAR(255),
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  number_of_guests INT NOT NULL,
  total_price DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Using the Authentication Hook

### Import the Hook

```tsx
import { useAuth } from '@/hooks/useAuth';
```

### Login Example

```tsx
import { useAuth } from '@/hooks/useAuth';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await login(email, password);
    
    if (result.success) {
      // Redirect to dashboard
      navigate('/dashboard');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
```

### Signup Example

```tsx
import { useAuth } from '@/hooks/useAuth';

export const SignupForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
  });
  
  const { signup, isLoading, error } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await signup(
      formData.email,
      formData.password,
      formData.firstName,
      formData.lastName,
      formData.phone
    );
    
    if (result.success) {
      navigate('/login');
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        placeholder="Email"
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
        placeholder="Password"
      />
      <input
        type="text"
        value={formData.firstName}
        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
        placeholder="First Name"
      />
      <input
        type="text"
        value={formData.lastName}
        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
        placeholder="Last Name"
      />
      <input
        type="tel"
        value={formData.phone}
        onChange={(e) => setFormData({...formData, phone: e.target.value})}
        placeholder="Phone"
      />
      {error && <p>{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing up...' : 'Sign Up'}
      </button>
    </form>
  );
};
```

### Using User Data

```tsx
import { useAuth } from '@/hooks/useAuth';

export const UserProfile = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return (
    <div>
      <h1>Welcome, {user?.first_name}!</h1>
      <p>Email: {user?.email}</p>
    </div>
  );
};
```

---

## Protected Routes

### Create a Protected Route Component

```tsx
// src/components/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};
```

### Use in App.tsx

```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Dashboard from '@/pages/Dashboard';

<Routes>
  <Route path="/login" element={<Login />} />
  <Route 
    path="/dashboard" 
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    } 
  />
</Routes>
```

---

## API Reference

### useAuth Hook

#### Properties

```typescript
interface AuthContextType {
  user: AuthUser | null;              // Current logged-in user
  isLoading: boolean;                 // Loading state
  isAuthenticated: boolean;           // Whether user is logged in
  error: string | null;               // Last error message
  login: (email, password) => Promise; // Login function
  logout: () => Promise<void>;        // Logout function
  signup: (email, password, firstName, lastName, phone) => Promise; // Signup function
  clearError: () => void;             // Clear error message
}
```

#### Methods

```typescript
// Login
const { login } = useAuth();
await login('user@example.com', 'password123');

// Logout
const { logout } = useAuth();
await logout();

// Signup
const { signup } = useAuth();
await signup('user@example.com', 'password123', 'John', 'Doe', '+1234567890');

// Clear Error
const { clearError } = useAuth();
clearError();
```

---

## Security Best Practices

### ✅ Do's

- ✅ Use HTTPS in production
- ✅ Enable Row Level Security (RLS) on all tables
- ✅ Hash passwords with bcrypt (minimum 10 rounds)
- ✅ Implement rate limiting on auth endpoints
- ✅ Use secure, httpOnly cookies for tokens
- ✅ Validate input on both frontend and backend
- ✅ Keep API keys in environment variables
- ✅ Implement account lockout after failed attempts
- ✅ Add email verification before allowing access
- ✅ Log all authentication events

### ❌ Don'ts

- ❌ Never hardcode credentials
- ❌ Don't store passwords in plain text
- ❌ Don't expose API keys in the frontend code
- ❌ Don't trust client-side validation alone
- ❌ Don't disable SSL verification
- ❌ Don't log sensitive information
- ❌ Don't use weak passwords for testing
- ❌ Don't share API keys across environments

### Password Security

**Test Users** (bcrypt hashed passwords):

```
Email: john@example.com
Password: test123
Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS

Email: maria@example.com
Password: test123
Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS

Email: admin@balatasan.com
Password: test123
Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS
```

**Production Requirements:**

- Minimum 12 characters
- Mix of uppercase, lowercase, numbers, and symbols
- No dictionary words
- No personal information
- Change default passwords immediately

---

## Troubleshooting

### "Cannot find module '@supabase/supabase-js'"

**Solution**: Run `bun add @supabase/supabase-js`

### "Missing Supabase URL or API key"

**Solution**: Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Login returns "Invalid login credentials"

**Solutions**:
1. Check email spelling
2. Verify password is correct (case-sensitive)
3. Ensure user exists in database
4. Check if email is verified (if required)

### Token expired

**Solution**: Implement token refresh logic:

```typescript
if (token_expired) {
  const new_token = await supabase.auth.refreshSession();
  localStorage.setItem('sb_access_token', new_token.access_token);
}
```

---

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [OWASP Authentication Cheatsheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8949)
