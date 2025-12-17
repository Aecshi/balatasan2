#!/bin/bash
# Quick Setup Script for Balatasan Beach Resort Authentication
# Run this to get started quickly

echo "🏖️  Balatasan Beach Resort - Authentication Setup"
echo "=================================================="
echo ""

# Check if bun is installed
if ! command -v bun &> /dev/null; then
    echo "❌ Bun is not installed. Please install from https://bun.sh"
    exit 1
fi

echo "✅ Bun is installed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
bun add @supabase/supabase-js bcryptjs jsonwebtoken
bun add -d @types/bcryptjs

echo ""
echo "✅ Dependencies installed!"
echo ""

# Check for .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local file not found"
    echo ""
    echo "📝 Creating .env.local template..."
    cat > .env.local << EOF
# Supabase Configuration
# Get these values from: https://supabase.com
# Settings → API

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
EOF
    echo "✅ .env.local created - Please fill in your Supabase credentials"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "=================================================="
echo "🎉 Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Go to https://supabase.com and create a project"
echo "2. Copy your Project URL and Anon Key"
echo "3. Update .env.local with your credentials"
echo "4. Run the SQL from database/schema.sql in Supabase"
echo "5. Start dev server: bun dev"
echo "6. Visit http://localhost:5173/login"
echo ""
echo "Test Credentials:"
echo "  Email: john@example.com"
echo "  Password: test123"
echo ""
