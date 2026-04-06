#!/bin/bash

echo "=========================================="
echo "Mobile Store - MongoDB Setup Helper"
echo "=========================================="
echo ""
echo "Your Current IP: 103.172.209.232"
echo ""
echo "IMPORTANT: You need to whitelist this IP in MongoDB Atlas"
echo ""
echo "Steps:"
echo "1. Go to: https://cloud.mongodb.com"
echo "2. Click on your cluster 'cluster0'"
echo "3. Go to: Network Access > IP Whitelist"
echo "4. Click: ADD IP ADDRESS"
echo "5. Paste: 103.172.209.232"
echo "6. Click: Confirm"
echo "7. Wait 1-2 minutes for changes"
echo ""
echo "=========================================="
echo ""
echo "Press Enter when you've added your IP to the whitelist..."
read

echo ""
echo "Starting server..."
cd /Users/sandeshpatel/Desktop/Mobile_Store/server
~/.nvm/versions/node/v18.20.8/bin/npm start
