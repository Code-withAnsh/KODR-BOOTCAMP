const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLenght:3,
        maxLength:50,
    },
    email:{
        typr:String,
        required:true,
    },
    passwordHash:{
        type:String,
        required:true,

    }
})
const userModel = mongoose.model("users",userSchema)
module.exports = userModel