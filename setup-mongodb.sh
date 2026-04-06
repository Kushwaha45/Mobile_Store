#!/bin/bash

# MongoDB Atlas Setup Script
# This script helps configure MongoDB Atlas for your project

echo "=========================================="
echo "MongoDB Setup Options"
echo "=========================================="
echo ""
echo "Your current MongoDB URI:"
echo "mongodb+srv://patelsandesh998_db_user:***@mobile98.ab5pn8a.mongodb.net/..."
echo ""
echo "Option 1: Use Local MongoDB (Recommended for Development)"
echo "Option 2: Fix MongoDB Atlas Connection"
echo ""
read -p "Choose option (1 or 2): " choice

if [ "$choice" = "1" ]; then
    echo ""
    echo "Setting up Local MongoDB..."
    
    # Check if MongoDB is installed
    if ! command -v mongod &> /dev/null; then
        echo "❌ MongoDB not installed. Installing via Homebrew..."
        brew tap mongodb/brew
        brew install mongodb-community
    fi
    
    echo "✅ Starting MongoDB..."
    # Create MongoDB data directory
    mkdir -p ~/mongodb-data
    
    # Start MongoDB in background
    mongod --dbpath ~/mongodb-data --logpath ~/mongodb-data/mongod.log --fork
    
    echo "✅ MongoDB started on localhost:27017"
    echo ""
    echo "Updating .env file..."
    
    # Update .env for local MongoDB
    sed -i '' 's|MONGO_URI=.*|MONGO_URI=mongodb://localhost:27017/mobile_store|' .env
    
    echo "✅ .env updated with local MongoDB URI"
    echo ""
    echo "Next steps:"
    echo "1. Start the server: npm start"
    echo "2. Server will create collections automatically"
    
elif [ "$choice" = "2" ]; then
    echo ""
    echo "MongoDB Atlas Troubleshooting:"
    echo ""
    echo "1. Check your credentials are correct in .env"
    echo "2. Go to https://cloud.mongodb.com"
    echo "3. Select your cluster 'mobile98'"
    echo "4. Go to: Network Access > IP Whitelist"
    echo "5. Add your current IP or 0.0.0.0/0"
    echo "6. Wait 1-2 minutes for changes to apply"
    echo ""
    echo "Current MongoDB URI: mongodb+srv://patelsandesh998_db_user:***@mobile98.ab5pn8a.mongodb.net/"
    echo ""
    read -p "Have you added your IP to MongoDB Atlas? (y/n): " response
    if [ "$response" = "y" ]; then
        echo "Try starting the server: npm start"
    fi
    
else
    echo "Invalid option"
    exit 1
fi
