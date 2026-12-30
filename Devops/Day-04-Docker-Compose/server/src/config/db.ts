import ENV from "./env.js";
import mongoose from "mongoose";
export default async function connectDB() {
    try {
        await mongoose.connect(ENV.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with an error code
    }
}