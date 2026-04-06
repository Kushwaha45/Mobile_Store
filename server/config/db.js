import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("\x1b[31m%s\x1b[0m", "MONGO_URI is not set in .env");
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log("\x1b[32m%s\x1b[0m", "MongoDB Connected");
  } catch (err) {
    console.error("\x1b[31m%s\x1b[0m", "MongoDB connection failed: " + err.message);
    process.exit(1);
  }
};

export default connectDB;
