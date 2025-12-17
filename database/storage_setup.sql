-- Balatasan Shores - Profile Picture Storage Setup
-- This file sets up the storage bucket and RLS policies for user profile pictures

-- ============================================================
-- 1. CREATE STORAGE BUCKET FOR USER AVATARS
-- ============================================================
-- Note: In Supabase Dashboard, go to Storage and create a bucket named "user-avatars" 
-- If you want to do it via SQL, use the commented code below:
-- INSERT INTO storage.buckets (id, name, public)
-- VALUES ('user-avatars', 'user-avatars', true)
-- ON CONFLICT DO NOTHING;

-- ============================================================
-- 2. ENSURE user_profiles TABLE HAS avatar_url COLUMN
-- ============================================================
-- If the column doesn't exist, add it:
ALTER TABLE user_profiles
ADD COLUMN IF NOT EXISTS avatar_url TEXT DEFAULT NULL;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_user_profiles_avatar_url
ON user_profiles(avatar_url);

-- ============================================================
-- 3. NOTE: STORAGE RLS POLICIES
-- ============================================================
-- Since this app uses custom authentication (not Supabase Auth),
-- we cannot use auth.uid() in RLS policies. Instead, the application
-- handles permission checks directly in the storageService.ts file.
--
-- To allow uploads to the user-avatars bucket without auth restrictions:
-- Go to Supabase Dashboard → Storage → user-avatars bucket settings
-- Disable RLS or set policies to allow public uploads

-- ============================================================
-- 4. SAMPLE DATA - UPDATE EXISTING USER PROFILES WITH AVATAR URL
-- ============================================================
-- Example: Update John's profile with a placeholder avatar URL
UPDATE user_profiles
SET avatar_url = 'https://zrjqhieelkifheqgvrzl.supabase.co/storage/v1/object/public/user-avatars/sample-avatar.jpg'
WHERE user_id = (SELECT id FROM users WHERE email = 'john@example.com');

-- ============================================================
-- NOTES FOR DEPLOYMENT
-- ============================================================
-- 1. Storage buckets CANNOT be created via SQL in Supabase
--    You MUST create the "user-avatars" bucket manually in Supabase Dashboard:
--    - Go to: Storage → Create new bucket
--    - Name: user-avatars
--    - Make public: YES
--
-- 2. This app uses CUSTOM AUTHENTICATION (not Supabase Auth)
--    The storageService.ts file handles all permission checks
--    No RLS policies are needed on the storage.objects table
--
-- 3. To allow file uploads to work:
--    - Go to Supabase Dashboard → Storage → user-avatars
--    - Set bucket to PUBLIC (read and write allowed)
--    - OR disable RLS on storage.objects table
--
-- ============================================================
-- TO ENABLE PUBLIC ACCESS TO STORAGE
-- ============================================================
-- Option 1: Disable RLS on storage (simplest for custom auth)
-- Run this in Supabase SQL Editor:
ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;
--
-- Option 2: Use simpler RLS policies (if you prefer RLS enabled)
-- Run these instead of disabling RLS:
-- CREATE POLICY "Public upload to user-avatars"
-- ON storage.objects FOR INSERT
-- WITH CHECK (bucket_id = 'user-avatars');
--
-- CREATE POLICY "Public read user-avatars"
-- ON storage.objects FOR SELECT
-- USING (bucket_id = 'user-avatars');
