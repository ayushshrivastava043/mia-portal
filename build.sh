#!/bin/bash

# 🚀 Ayush Portal - Build Script for Deployment
# This script prepares the portal for deployment

echo "🚀 Building Ayush Portal for Deployment..."
echo "=========================================="

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_header() {
    echo -e "${BLUE}=== $1 ===${NC}"
}

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ index.html not found. Please run this script from the ayush_portal directory."
    exit 1
fi

print_status "Found index.html - building portal..."

# Create build directory
print_header "Creating Build Directory"
mkdir -p build

# Copy essential files
print_status "Copying essential files..."
cp index.html build/
cp -r assets build/
cp -r pages build/
cp -r projects build/
cp -r src build/
cp -r server build/
cp -r workflow_diagrams_api build/
cp -r services build/
cp -r templates build/

# Copy configuration files
cp vercel.json build/ 2>/dev/null || true
cp railway.json build/ 2>/dev/null || true
cp server.py build/ 2>/dev/null || true

# Create _redirects file for Netlify
print_status "Creating Netlify redirects..."
cat > build/_redirects << EOF
# API redirects
/api/* /server/:splat 200
/workflow_diagrams_api/* /workflow_diagrams_api/:splat 200

# SPA redirects
/* /index.html 200
EOF

# Create _headers file for Netlify
print_status "Creating Netlify headers..."
cat > build/_headers << EOF
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=31536000, immutable

/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
EOF

# Create netlify.toml
print_status "Creating Netlify configuration..."
cat > build/netlify.toml << EOF
[build]
  publish = "."
  command = "echo 'Static site ready'"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/api/*"
  to = "/server/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
EOF

print_header "🎉 Build Complete!"
echo "📁 Build directory created: ./build"
echo "📦 Ready for deployment to:"
echo "   - Netlify (drag & drop build folder)"
echo "   - Vercel (vercel build)"
echo "   - Railway (railway up)"
echo "   - Any static hosting service"
echo ""
echo "🚀 Quick deployment options:"
echo "1. Netlify Drop: https://app.netlify.com/drop"
echo "2. Vercel: vercel build"
echo "3. Railway: railway up"
echo ""
print_status "Build completed successfully!"
