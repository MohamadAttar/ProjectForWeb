#!/bin/bash

# Production Build Script
# This script builds both frontend and prepares everything for deployment

echo "🚀 Starting Production Build Process..."
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if .env files exist
echo "📋 Checking environment files..."

if [ ! -f "server/.env" ]; then
    echo -e "${YELLOW}⚠️  Warning: server/.env not found${NC}"
    echo "   Creating from env.example..."
    if [ -f "server/env.example" ]; then
        cp server/env.example server/.env
        echo -e "${YELLOW}   Please update server/.env with production values!${NC}"
    else
        echo -e "${RED}   Error: server/env.example not found${NC}"
    fi
else
    echo -e "${GREEN}✅ server/.env exists${NC}"
fi

if [ ! -f "client/.env" ]; then
    echo -e "${YELLOW}⚠️  Warning: client/.env not found${NC}"
    echo "   Creating from env.example..."
    if [ -f "client/env.example" ]; then
        cp client/env.example client/.env
        echo -e "${YELLOW}   Please update client/.env with production API URL!${NC}"
    else
        echo -e "${RED}   Error: client/env.example not found${NC}"
    fi
else
    echo -e "${GREEN}✅ client/.env exists${NC}"
fi

echo ""
echo "📦 Installing dependencies..."

# Install server dependencies
echo "   Installing server dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "   Server node_modules already exists"
fi
cd ..

# Install client dependencies
echo "   Installing client dependencies..."
cd client
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "   Client node_modules already exists"
fi

echo ""
echo "🏗️  Building frontend for production..."
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Frontend build successful!${NC}"
    echo "   Build output: client/build/"
else
    echo -e "${RED}❌ Frontend build failed!${NC}"
    exit 1
fi

cd ..

echo ""
echo -e "${GREEN}✅ Production build complete!${NC}"
echo ""
echo "📁 Files ready for deployment:"
echo "   - Frontend: client/build/"
echo "   - Backend: server/"
echo ""
echo "📝 Next steps:"
echo "   1. Review PRE_DEPLOYMENT_CHECKLIST.md"
echo "   2. Update .env files with production values"
echo "   3. Follow PRODUCTION_DEPLOYMENT.md for deployment"
echo ""

