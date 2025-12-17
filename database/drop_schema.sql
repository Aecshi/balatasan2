-- Balatasan Beach Resort - Drop Everything Script
-- Run this to drop all tables and policies before re-creating schema

-- Drop all RLS Policies first
DROP POLICY IF EXISTS "Allow public signup" ON users;
DROP POLICY IF EXISTS "Users can read own user data" ON users;
DROP POLICY IF EXISTS "Users can update own user data" ON users;
DROP POLICY IF EXISTS "Allow profile creation on signup" ON user_profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can read own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can insert own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can update own bookings" ON bookings;

-- Disable RLS on all tables
ALTER TABLE IF EXISTS login_history DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS password_reset_tokens DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS bookings DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS user_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS users DISABLE ROW LEVEL SECURITY;

-- Drop all indexes
DROP INDEX IF EXISTS idx_login_history_user_id;
DROP INDEX IF EXISTS idx_password_reset_tokens_user_id;
DROP INDEX IF EXISTS idx_bookings_status;
DROP INDEX IF EXISTS idx_bookings_user_id;
DROP INDEX IF EXISTS idx_users_created_at;
DROP INDEX IF EXISTS idx_users_email;

-- Drop all tables (in reverse dependency order due to foreign keys)
DROP TABLE IF EXISTS login_history;
DROP TABLE IF EXISTS password_reset_tokens;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS user_profiles;
DROP TABLE IF EXISTS users;

-- All tables and policies have been dropped
-- You can now run schema.sql to recreate everything fresh
