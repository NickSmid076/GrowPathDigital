#!/bin/bash
# Quick setup script for GrowPath Digital backend

echo "🚀 GrowPath Digital Backend Quick Setup"
echo "========================================"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from template..."
    cp .env.local.example .env.local
    echo "✅ Created .env.local"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env.local and add your SMTP credentials"
    echo "   Required: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS"
    echo ""
else
    echo "✅ .env.local already exists"
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "🔍 Running backend health check..."
echo ""

# Run health check
npm run backend-check

echo ""
echo "📚 Next Steps:"
echo "  1. Edit .env.local and add SMTP credentials"
echo "  2. Start Sanity Studio: cd ../growpath-digital && npm run dev"
echo "  3. Create content in Studio (posts, services, case studies)"
echo "  4. Run health check again: npm run backend-check"
echo ""
echo "📖 Full documentation: See BACKEND_STATUS.md"
