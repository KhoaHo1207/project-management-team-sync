import mongoose from "mongoose";
import { env } from "@/config/env.config.js";

export default async function connectDB() {
  try {
    const MONGO_URI = env.MONGO_URI;

    if (!MONGO_URI) {
      throw new Error("MONGO_URI is not set");
    }
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB: ${conn.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}
