// Backend/config/db.config.js
import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

let gfsBucket;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    gfsBucket = new GridFSBucket(conn.connection.db, {
      bucketName: "uploads", // must match multer bucket
    });
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

const getGFS = () => gfsBucket;

export { connectDB, getGFS };
