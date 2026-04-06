# MongoDB Atlas Setup Guide

## Your Connection Details
- **Cluster**: cluster0.zhaodo5.mongodb.net
- **Username**: patelsandesh303_db_user
- **Your IP**: 103.172.209.232
- **Connection URI**: mongodb+srv://patelsandesh303_db_user:MCAMvhNsouVC4gwk@cluster0.zhaodo5.mongodb.net/mobile_store?retryWrites=true&w=majority

## Steps to Whitelist Your IP:

### Option 1: Whitelist Your IP (Recommended for Development)
1. Go to: https://cloud.mongodb.com
2. Log in with your MongoDB account
3. Navigate to: **Clusters** → **cluster0** → **Network Access**
4. Click **ADD IP ADDRESS**
5. Enter your IP: `103.172.209.232`
6. Click **Confirm**
7. Wait 1-2 minutes for changes to apply
8. Restart your server: `npm start`

### Option 2: Allow All IPs (NOT Recommended for Production)
1. Go to: https://cloud.mongodb.com
2. Navigate to: **Network Access** → **IP Whitelist**
3. Click **ADD IP ADDRESS**
4. Enter: `0.0.0.0/0` (allows all IPs)
5. Click **Confirm**
6. Wait 1-2 minutes
7. Restart your server

### Option 3: Use Local MongoDB Instead
If you want to develop locally without Atlas:

```bash
# Start local MongoDB
mkdir -p ~/mongodb-data
mongod --dbpath ~/mongodb-data &

# Update .env file with:
# MONGO_URI=mongodb://localhost:27017/mobile_store

# Then start the server
npm start
```

## After Whitelisting:

```bash
# Restart your server
cd /Users/sandeshpatel/Desktop/Mobile_Store/server
npm start

# You should see:
# ✅ Server running on port 5000
# ✅ MongoDB Connected
```

## Testing the Connection:

Open another terminal:
```bash
# Test API endpoint
curl http://localhost:5000/api/auth/test
```

## MongoDB Collections Created:
- `owners` - User accounts
- `products` - Product inventory
- `dailyrecords` - Daily sales records

---

**Support**: If you still have issues:
1. Check MongoDB Atlas dashboard for connection logs
2. Verify credentials are correct
3. Ensure database user has permissions
4. Check firewall settings on your machine
