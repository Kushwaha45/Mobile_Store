#!/bin/bash

NODE_BIN="$HOME/.nvm/versions/node/v18.20.8/bin/node"
NPM_BIN="$HOME/.nvm/versions/node/v18.20.8/bin/npm"

echo "=========================================="
echo "Mobile Store Setup & Run"
echo "=========================================="

# Verify Node 18 is available
if [ ! -f "$NODE_BIN" ]; then
    echo "❌ Node v18 not found at $NODE_BIN"
    exit 1
fi

echo "✅ Using Node: $($NODE_BIN --version)"
echo "✅ Using npm: $($NPM_BIN --version)"

# Setup Server
echo ""
echo "Setting up SERVER..."
cd /Users/sandeshpatel/Desktop/Mobile_Store/server
if [ -d "node_modules" ]; then
    rm -rf node_modules package-lock.json
fi
$NPM_BIN install --omit=dev 2>&1 | grep -E "^(added|up|error)" || echo "Installing..."

if [ $? -ne 0 ]; then
    echo "❌ Server install failed"
    exit 1
fi
echo "✅ Server dependencies ready"

# Setup Client
echo ""
echo "Setting up CLIENT..."
cd /Users/sandeshpatel/Desktop/Mobile_Store/client
if [ -d "node_modules" ]; then
    rm -rf node_modules package-lock.json
fi
$NPM_BIN install 2>&1 | grep -E "^(added|up|error)" || echo "Installing..."

if [ $? -ne 0 ]; then
    echo "❌ Client install failed"
    exit 1
fi
echo "✅ Client dependencies ready"

echo ""
echo "=========================================="
echo "✅ Setup complete! Starting servers..."
echo "=========================================="
echo ""
echo "Starting SERVER on port 5000..."
cd /Users/sandeshpatel/Desktop/Mobile_Store/server
$NODE_BIN server.js &
SERVER_PID=$!
sleep 2

echo "Starting CLIENT on port 5173..."
cd /Users/sandeshpatel/Desktop/Mobile_Store/client
$NPM_BIN run dev &
CLIENT_PID=$!
sleep 3

echo ""
echo "=========================================="
echo "✅ Both servers are running!"
echo "=========================================="
echo "Server PID: $SERVER_PID"
echo "Client PID: $CLIENT_PID"
echo ""
echo "Open browser: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "=========================================="

# Wait for either server to exit
wait $SERVER_PID $CLIENT_PID
