-- Balatasan Shores - Simple Profile Picture Setup
-- This is the ONLY file you need to run in Supabase SQL Editor

-- ============================================================
-- ADD avatar_url COLUMN TO user_profiles TABLE
-- ============================================================
ALTER TABLE user_profiles
ADD COLUMN IF NOT EXISTS avatar_url TEXT DEFAULT NULL;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_user_profiles_avatar_url
ON user_profiles(avatar_url);

-- ============================================================
-- STORAGE CONFIGURATION MUST BE DONE IN SUPABASE DASHBOARD
-- ============================================================
-- You CANNOT modify storage.objects via SQL (permission denied)
-- Instead, go to Supabase Dashboard and do this manually:
--
-- 1. Go to Storage menu
-- 2. Create a NEW bucket named "user-avatars"
-- 3. Toggle "Public bucket" ON
-- 4. Click "Create bucket"
--
-- That's it! Your profile picture upload will work!
