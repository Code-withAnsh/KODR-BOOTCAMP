import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import users from "./user.data.js";
import { connectDB } from "../config/db.js";
const seedUsers = async () => {
  try {
    await connectDB();

const insertedUsers = await User.insertMany(users);

    console.log("Users inserted successfully:", insertedUsers);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedUsers();