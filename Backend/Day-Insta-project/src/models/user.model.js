const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
fullName:{
    type:String,
},
username:{
    type:String,
    unique:true
},


})