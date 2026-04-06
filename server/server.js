import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

connectDB();
app.listen(PORT, () =>
  console.log("\x1b[36m%s\x1b[0m", `Server running on port ${PORT}`)
);
