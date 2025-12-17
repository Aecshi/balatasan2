-- Balatasan Beach Resort - Drop Reviews Tables Script
-- Run this to drop the reviews table and related policies

-- Drop all reviews-related RLS Policies
DROP POLICY IF EXISTS "Allow public read reviews" ON reviews;
DROP POLICY IF EXISTS "Allow public insert reviews" ON reviews;
DROP POLICY IF EXISTS "Allow user update own reviews" ON reviews;
DROP POLICY IF EXISTS "Allow user delete own reviews" ON reviews;

-- Disable RLS on reviews table
ALTER TABLE IF EXISTS reviews DISABLE ROW LEVEL SECURITY;

-- Drop all reviews indexes
DROP INDEX IF EXISTS idx_reviews_user_id;
DROP INDEX IF EXISTS idx_reviews_rating;
DROP INDEX IF EXISTS idx_reviews_type;
DROP INDEX IF EXISTS idx_reviews_created_at;

-- Drop the reviews table
DROP TABLE IF EXISTS reviews;

-- Reviews table and all related objects have been dropped
-- You can now run the updated schema.sql to recreate everything fresh
