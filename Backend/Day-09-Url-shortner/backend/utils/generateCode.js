import crypto from 'crypto'//package use for random value
//a-z A-Z 0-9
const generateCode = () =>{
// console.log(crypto.randomBytes(6).toString("base64").slice(0,6));
const mainString = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
let shortCode = ""
for(let i=0;i<6;i++){
    shortCode += mainString.charAt(Math.floor(Math.random()*mainString.length))
}
console.log(shortCode)
return shortCode
}
generateCode()

export default generateCode