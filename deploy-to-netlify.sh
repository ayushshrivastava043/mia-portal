#!/bin/bash

# 🚀 Ayush Portal - Netlify Deployment Guide
# This script prepares and guides you through Netlify deployment

echo "🚀 Ayush Portal - Netlify Deployment"
echo "===================================="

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

# Check if build directory exists
if [ ! -d "build" ]; then
    print_warning "Build directory not found. Creating build..."
    ./build.sh
fi

print_header "🎉 Ready for Netlify Deployment!"

echo ""
echo "📁 Your build directory is ready: ./build/"
echo "📦 All files are prepared for deployment"
echo ""

print_header "🌐 Netlify Deployment Options"

echo ""
echo "OPTION 1: Netlify Drop (Fastest - 30 seconds)"
echo "----------------------------------------------"
echo "1. Open: https://app.netlify.com/drop"
echo "2. Drag and drop the 'build' folder"
echo "3. Get instant URL!"
echo ""

echo "OPTION 2: Netlify Dashboard"
echo "---------------------------"
echo "1. Go to: https://app.netlify.com"
echo "2. Click 'New site from Git'"
echo "3. Connect your GitHub repository"
echo "4. Build command: echo 'Static site ready'"
echo "5. Publish directory: build"
echo ""

print_header "📋 What's Included in Build"

echo "✅ index.html - Main portal page"
echo "✅ assets/ - All CSS, JS, images"
echo "✅ pages/ - All portal pages"
echo "✅ projects/ - Project showcase"
echo "✅ src/ - Source components"
echo "✅ server/ - Backend services"
echo "✅ workflow_diagrams_api/ - API endpoints"
echo "✅ netlify.toml - Netlify configuration"
echo "✅ _redirects - URL routing"
echo "✅ _headers - Security headers"
echo ""

print_header "🚀 Quick Start (Recommended)"

echo "1. Open this link: https://app.netlify.com/drop"
echo "2. Drag the 'build' folder to the drop zone"
echo "3. Wait 10-30 seconds"
echo "4. Get your live URL!"
echo ""

print_status "Build directory location: $(pwd)/build"
print_status "Ready for deployment! 🎉"

echo ""
echo "💡 Pro Tips:"
echo "- Your portal will be available at a random URL like: https://random-name-123456.netlify.app"
echo "- You can customize the URL later in Netlify dashboard"
echo "- All changes will auto-deploy when you push to GitHub"
echo ""

# Open build directory in Finder (macOS)
if command -v open &> /dev/null; then
    echo "📂 Opening build directory in Finder..."
    open build
fi

print_header "🎯 Ready to Deploy!"
echo "Your Ayush Portal is ready for Netlify deployment!"
