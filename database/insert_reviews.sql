-- Balatasan Beach Resort - New Tables & Sample Data
-- This file contains only the new reviews table and sample data
-- Run this after running schema.sql

-- Sample Reviews
INSERT INTO reviews (user_id, rating, title, comment, review_type, verified_guest) 
SELECT id, 5, 'Paradise on Water!', 'Had the most amazing time at Balatasan. The floating cottage was beautiful and the staff was incredibly helpful. Will definitely come back!', 'resort', true 
FROM users WHERE email = 'john@example.com';

INSERT INTO reviews (user_id, rating, title, comment, review_type, verified_guest) 
SELECT id, 5, 'Unforgettable Experience', 'The view from our cottage was breathtaking. Fresh local food, friendly staff, and perfect weather. Highly recommended for families!', 'resort', true 
FROM users WHERE email = 'maria@example.com';

-- Add more sample reviews
INSERT INTO reviews (user_id, rating, title, comment, review_type, verified_guest) 
SELECT id, 4, 'Great Stay with Minor Issues', 'Overall a wonderful experience. The cottage was clean and comfortable. Would appreciate faster WiFi connection.', 'resort', true 
FROM users WHERE email = 'admin@balatasan.com';
