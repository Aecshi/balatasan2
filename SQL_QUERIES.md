-- Balatasan Beach Resort - Common SQL Queries & Utilities
-- Use these queries for maintenance, auditing, and debugging

-- ============================================================
-- 1. USER MANAGEMENT QUERIES
-- ============================================================

-- Get all users with their profile information
SELECT 
    u.id,
    u.email,
    u.first_name,
    u.last_name,
    u.phone_number,
    u.is_active,
    u.email_verified,
    u.created_at,
    u.last_login,
    COUNT(b.id) as total_bookings
FROM users u
LEFT JOIN bookings b ON u.id = b.user_id
GROUP BY u.id
ORDER BY u.created_at DESC;

-- Get a specific user's full profile
SELECT 
    u.*,
    p.avatar_url,
    p.bio,
    p.address,
    p.city,
    p.province,
    p.postal_code,
    p.country,
    p.date_of_birth
FROM users u
LEFT JOIN user_profiles p ON u.id = p.user_id
WHERE u.email = 'user@example.com';

-- Find users who have never logged in
SELECT 
    id,
    email,
    first_name,
    last_name,
    created_at
FROM users
WHERE last_login IS NULL
ORDER BY created_at DESC;

-- Count active vs inactive users
SELECT 
    is_active,
    COUNT(*) as user_count
FROM users
GROUP BY is_active;

-- Find users created in the last 7 days
SELECT 
    id,
    email,
    first_name,
    last_name,
    created_at
FROM users
WHERE created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at DESC;

-- ============================================================
-- 2. AUTHENTICATION & SECURITY QUERIES
-- ============================================================

-- View login history for a specific user
SELECT 
    u.email,
    lh.ip_address,
    lh.user_agent,
    lh.login_successful,
    lh.created_at
FROM login_history lh
JOIN users u ON lh.user_id = u.id
WHERE u.email = 'user@example.com'
ORDER BY lh.created_at DESC
LIMIT 20;

-- Find failed login attempts in the last 24 hours
SELECT 
    u.email,
    COUNT(*) as failed_attempts,
    MAX(lh.created_at) as last_attempt
FROM login_history lh
JOIN users u ON lh.user_id = u.id
WHERE lh.login_successful = false
    AND lh.created_at >= NOW() - INTERVAL '24 hours'
GROUP BY u.email
HAVING COUNT(*) >= 3
ORDER BY failed_attempts DESC;

-- Find users with multiple devices (IPs)
SELECT 
    u.email,
    COUNT(DISTINCT lh.ip_address) as device_count,
    ARRAY_AGG(DISTINCT lh.ip_address) as ip_addresses,
    MAX(lh.created_at) as last_login
FROM login_history lh
JOIN users u ON lh.user_id = u.id
WHERE lh.login_successful = true
GROUP BY u.email
HAVING COUNT(DISTINCT lh.ip_address) > 1
ORDER BY device_count DESC;

-- Check for unused password reset tokens
SELECT 
    id,
    user_id,
    token,
    expires_at,
    used,
    created_at
FROM password_reset_tokens
WHERE expires_at < NOW()
    AND used = false
LIMIT 100;

-- Count login attempts by hour
SELECT 
    DATE_TRUNC('hour', created_at) as hour,
    COUNT(*) as total_attempts,
    SUM(CASE WHEN login_successful = true THEN 1 ELSE 0 END) as successful,
    SUM(CASE WHEN login_successful = false THEN 1 ELSE 0 END) as failed
FROM login_history
WHERE created_at >= NOW() - INTERVAL '24 hours'
GROUP BY DATE_TRUNC('hour', created_at)
ORDER BY hour DESC;

-- ============================================================
-- 3. BOOKING MANAGEMENT QUERIES
-- ============================================================

-- View all bookings with user information
SELECT 
    b.id,
    u.email,
    u.first_name,
    u.last_name,
    b.cottage_name,
    b.check_in_date,
    b.check_out_date,
    b.number_of_guests,
    b.total_price,
    b.status,
    CAST(b.check_out_date AS DATE) - CAST(b.check_in_date AS DATE) as nights
FROM bookings b
JOIN users u ON b.user_id = u.id
ORDER BY b.check_in_date DESC;

-- Get upcoming bookings (next 30 days)
SELECT 
    b.id,
    u.email,
    b.cottage_name,
    b.check_in_date,
    b.check_out_date,
    b.number_of_guests,
    b.status,
    b.created_at
FROM bookings b
JOIN users u ON b.user_id = u.id
WHERE b.check_in_date <= NOW() + INTERVAL '30 days'
    AND b.check_in_date > NOW()
    AND b.status IN ('pending', 'confirmed')
ORDER BY b.check_in_date ASC;

-- Get revenue by cottage
SELECT 
    cottage_name,
    COUNT(*) as booking_count,
    COALESCE(SUM(total_price), 0) as total_revenue,
    ROUND(AVG(total_price), 2) as average_price,
    SUM(number_of_guests) as total_guests
FROM bookings
WHERE status = 'completed'
GROUP BY cottage_name
ORDER BY total_revenue DESC;

-- Get monthly revenue
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as bookings,
    COALESCE(SUM(total_price), 0) as revenue
FROM bookings
WHERE status = 'completed'
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- Find users with most bookings
SELECT 
    u.id,
    u.email,
    u.first_name,
    u.last_name,
    COUNT(b.id) as booking_count,
    COALESCE(SUM(b.total_price), 0) as total_spent,
    MAX(b.check_in_date) as last_booking
FROM users u
LEFT JOIN bookings b ON u.id = b.user_id
GROUP BY u.id
HAVING COUNT(b.id) > 0
ORDER BY booking_count DESC;

-- Get occupancy rate by cottage
SELECT 
    cottage_name,
    COUNT(*) as bookings,
    SUM(CAST(check_out_date AS DATE) - CAST(check_in_date AS DATE)) as total_nights,
    ROUND(
        (SUM(CAST(check_out_date AS DATE) - CAST(check_in_date AS DATE))::NUMERIC / 365) * 100, 
        2
    ) as occupancy_percentage
FROM bookings
WHERE status IN ('confirmed', 'completed')
    AND check_in_date >= DATE_TRUNC('year', NOW())
GROUP BY cottage_name
ORDER BY occupancy_percentage DESC;

-- ============================================================
-- 4. DATA MAINTENANCE QUERIES
-- ============================================================

-- Remove old unverified email tokens (older than 30 days)
DELETE FROM password_reset_tokens
WHERE created_at < NOW() - INTERVAL '30 days'
    AND used = false;

-- Update last_login timestamp for a user
UPDATE users
SET last_login = NOW()
WHERE id = 'user-uuid-here';

-- Soft delete a user (deactivate account)
UPDATE users
SET is_active = false, updated_at = NOW()
WHERE id = 'user-uuid-here';

-- Reactivate a deactivated user
UPDATE users
SET is_active = true, updated_at = NOW()
WHERE id = 'user-uuid-here';

-- Mark all password reset tokens as used for a user
UPDATE password_reset_tokens
SET used = true
WHERE user_id = 'user-uuid-here'
    AND used = false;

-- ============================================================
-- 5. AUDIT & REPORTING QUERIES
-- ============================================================

-- Generate daily user activity report
SELECT 
    DATE(created_at) as date,
    COUNT(DISTINCT user_id) as active_users,
    COUNT(*) as total_logins,
    SUM(CASE WHEN login_successful = true THEN 1 ELSE 0 END) as successful_logins,
    SUM(CASE WHEN login_successful = false THEN 1 ELSE 0 END) as failed_logins
FROM login_history
WHERE created_at >= NOW() - INTERVAL '7 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Generate weekly revenue report
SELECT 
    DATE_TRUNC('week', created_at) as week,
    COUNT(*) as bookings,
    COALESCE(SUM(total_price), 0) as revenue,
    ROUND(AVG(total_price), 2) as avg_price,
    SUM(number_of_guests) as guests
FROM bookings
WHERE status = 'completed'
    AND created_at >= NOW() - INTERVAL '12 weeks'
GROUP BY DATE_TRUNC('week', created_at)
ORDER BY week DESC;

-- Get user acquisition rate (new signups)
SELECT 
    DATE(created_at) as signup_date,
    COUNT(*) as new_users,
    SUM(COUNT(*)) OVER (ORDER BY DATE(created_at)) as cumulative_users
FROM users
WHERE created_at >= NOW() - INTERVAL '90 days'
GROUP BY DATE(created_at)
ORDER BY signup_date DESC;

-- Get peak booking times
SELECT 
    EXTRACT(HOUR FROM created_at) as hour,
    COUNT(*) as bookings,
    AVG(total_price) as avg_price
FROM bookings
GROUP BY EXTRACT(HOUR FROM created_at)
ORDER BY bookings DESC;

-- ============================================================
-- 6. BACKUP & EXPORT QUERIES
-- ============================================================

-- Export users to CSV format
SELECT 
    id,
    email,
    first_name,
    last_name,
    phone_number,
    is_active,
    email_verified,
    created_at
FROM users
ORDER BY created_at DESC;

-- Export booking data for analytics
SELECT 
    b.id as booking_id,
    u.id as user_id,
    u.email,
    b.cottage_name,
    b.check_in_date,
    b.check_out_date,
    b.number_of_guests,
    b.total_price,
    b.status,
    b.created_at
FROM bookings b
JOIN users u ON b.user_id = u.id
ORDER BY b.created_at DESC;

-- ============================================================
-- 7. PERFORMANCE & OPTIMIZATION
-- ============================================================

-- Check index usage
SELECT 
    schemaname,
    tablename,
    indexname,
    idx_scan as scans,
    idx_tup_read as tuples_read,
    idx_tup_fetch as tuples_fetched
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;

-- Find slow queries (requires pg_stat_statements extension)
SELECT 
    query,
    calls,
    mean_exec_time,
    max_exec_time,
    total_exec_time
FROM pg_stat_statements
ORDER BY mean_exec_time DESC
LIMIT 10;

-- Check table sizes
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- ============================================================
-- 8. USEFUL UTILITIES
-- ============================================================

-- Get current database size
SELECT pg_size_pretty(pg_database_size(current_database()));

-- Get row counts for all tables
SELECT 
    schemaname,
    tablename,
    n_live_tup as row_count
FROM pg_stat_user_tables
ORDER BY n_live_tup DESC;

-- Check for duplicate emails (data integrity check)
SELECT 
    email,
    COUNT(*) as count
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- Find bookings with invalid dates (check_in > check_out)
SELECT 
    id,
    user_id,
    cottage_name,
    check_in_date,
    check_out_date
FROM bookings
WHERE check_in_date >= check_out_date;

-- Generate user statistics
SELECT 
    'Total Users' as metric,
    COUNT(*) as value
FROM users
UNION ALL
SELECT 
    'Active Users',
    COUNT(*) FROM users WHERE is_active = true
UNION ALL
SELECT 
    'Verified Users',
    COUNT(*) FROM users WHERE email_verified = true
UNION ALL
SELECT 
    'Total Bookings',
    COUNT(*) FROM bookings
UNION ALL
SELECT 
    'Completed Bookings',
    COUNT(*) FROM bookings WHERE status = 'completed'
UNION ALL
SELECT 
    'Total Revenue',
    COALESCE(ROUND(SUM(total_price)::numeric), 0) FROM bookings WHERE status = 'completed';
