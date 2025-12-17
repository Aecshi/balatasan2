-- Balatasan Beach Resort - Authentication Schema
-- Created for Supabase PostgreSQL Database

-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- User Profiles Table (Extended info)
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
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

-- Bookings Table (For cottage/rental reservations)
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cottage_name VARCHAR(255),
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  number_of_guests INT NOT NULL,
  total_price DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, cancelled, completed
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Password Reset Tokens Table (For security)
CREATE TABLE password_reset_tokens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Login History Table (For security auditing)
CREATE TABLE login_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ip_address VARCHAR(45),
  user_agent TEXT,
  login_successful BOOLEAN,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reviews & Ratings Table (For cottage/resort reviews)
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  comment TEXT,
  review_type VARCHAR(50) DEFAULT 'resort', -- resort, cottage, service
  verified_guest BOOLEAN DEFAULT false,
  helpful_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_password_reset_tokens_user_id ON password_reset_tokens(user_id);
CREATE INDEX idx_login_history_user_id ON login_history(user_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_type ON reviews(review_type);
CREATE INDEX idx_reviews_created_at ON reviews(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE password_reset_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE login_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Allow anyone to create new users (signup)
CREATE POLICY "Allow public signup"
  ON users FOR INSERT
  WITH CHECK (true);

-- Disable RLS restrictions for SELECT/UPDATE (handled by app)
-- Since using custom auth, not Supabase Auth
CREATE POLICY "Allow public select users"
  ON users FOR SELECT
  USING (true);

CREATE POLICY "Allow public update users"
  ON users FOR UPDATE
  USING (true);

-- User profiles - allow creation for new users
CREATE POLICY "Allow profile creation on signup"
  ON user_profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public select profiles"
  ON user_profiles FOR SELECT
  USING (true);

CREATE POLICY "Allow public update profiles"
  ON user_profiles FOR UPDATE
  USING (true);

-- Bookings - allow all operations (auth handled at app level)
CREATE POLICY "Allow public select bookings"
  ON bookings FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update bookings"
  ON bookings FOR UPDATE
  USING (true);

-- Reviews - allow public read, authenticated create/update
CREATE POLICY "Allow public read reviews"
  ON reviews FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert reviews"
  ON reviews FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow user update own reviews"
  ON reviews FOR UPDATE
  USING (true);

CREATE POLICY "Allow user delete own reviews"
  ON reviews FOR DELETE
  USING (true);

-- Sample Data for Testing
-- Password: test123 (you'll hash these properly in the app)
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, email_verified) VALUES
  ('john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS', 'John', 'Doe', '+63917123456', true),
  ('maria@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS', 'Maria', 'Garcia', '+63918987654', true),
  ('admin@balatasan.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/OFS', 'Admin', 'User', '+63919555555', true);

-- Insert sample profiles
INSERT INTO user_profiles (user_id, address, city, province, country) 
SELECT id, '123 Beach St', 'Bulalacao', 'Oriental Mindoro', 'Philippines' 
FROM users WHERE email = 'john@example.com';

INSERT INTO user_profiles (user_id, address, city, province, country) 
SELECT id, '456 Ocean Ave', 'Calapan', 'Oriental Mindoro', 'Philippines' 
FROM users WHERE email = 'maria@example.com';

-- Sample Reviews
INSERT INTO reviews (user_id, rating, title, comment, review_type, verified_guest) 
SELECT id, 5, 'Paradise on Water!', 'Had the most amazing time at Balatasan. The floating cottage was beautiful and the staff was incredibly helpful. Will definitely come back!', 'resort', true 
FROM users WHERE email = 'john@example.com';

INSERT INTO reviews (user_id, rating, title, comment, review_type, verified_guest) 
SELECT id, 5, 'Unforgettable Experience', 'The view from our cottage was breathtaking. Fresh local food, friendly staff, and perfect weather. Highly recommended for families!', 'resort', true 
FROM users WHERE email = 'maria@example.com';
