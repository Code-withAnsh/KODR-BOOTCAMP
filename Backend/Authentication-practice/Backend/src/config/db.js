import mongoose from 'mongoose'

import config from "../config/config.js"

async function connectDB() {
    await mongoose.connect(config.MONGO_URI)
    console.log("database is connected");
}
export default connectDB