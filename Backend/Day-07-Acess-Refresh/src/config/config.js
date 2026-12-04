require("dotenv").config()
//yaha per hum kya kar rhe hai jitni bhi env ki dependency hai
//wo hum yah config me kar le rhe hai
const config = {
    MONGO_URI:process.env.MONGO_URI,
    REFRESH_TOKEN_SECRET:process.env.REFRESH_TOKEN_SECRET,
    ACCESS_TOKEN_SECRET:process.env.ACCESS_TOKEN
}

module.exports = config