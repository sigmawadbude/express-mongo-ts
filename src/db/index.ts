import mongoose from "mongoose";
import { env } from "../config/env";
import { log } from "../config/logger";

export async function connectDB() {
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGO_URI);
  log.info("MongoDB connected");
}
