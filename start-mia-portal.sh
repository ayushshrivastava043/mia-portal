#!/bin/bash

# Start Mia's Portal on port 4001
echo "🚀 Starting Mia's Portal..."
echo "📍 Location: mia_portal"
echo "🌐 URL: http://localhost:4001"
echo ""
echo "Press Ctrl+C to stop"
echo ""

cd "$(dirname "$0")"
python3 -m http.server 4001

