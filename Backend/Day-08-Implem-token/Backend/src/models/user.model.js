import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLenght:[3,"name must be 3 or more than 3 characters"],
        maxLength:[50,"maxlenght of character is 50"]
    },
    email:{
        type:String,
        required:true,
        unique:true,

    },
    passwordHash:{
        type:String,
        required:true
    },
    refreshToken:{
        type:String
    }
})

const userModel = mongoose.model("users",userSchema)

export default userModel