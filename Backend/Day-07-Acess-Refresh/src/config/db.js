const mongoose = require("mongoose")
const config = require("./config.js")

const connectDB = async (req,res) => {

    await mongoose.connect(config.MONGO_URI)
    console.log("connected to db");
    
}
module.exports = connectDB