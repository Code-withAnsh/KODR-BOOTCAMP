import {Router} from "express"
import userModel from "../models/user.model.js"
import bcrypt from "bcryptjs"
import {
  generateTokens,
  verifyAccessToken,
  verifyRefreshToken,
} from "../utils/auth.js";
const router = Router()

router.post("/register",async (req,res)=>{
    const {name,email,password} = req.body

    const isUserExist = await userModel.findOne({email})

    if(isUserExist){
        return res.status(400).json({
            message:"user already exists",
            errors:[
                {
                    feild:"email",
                    message:"user already exists"
                }
            ]
        })
    }

    const user = await userModel.create({
        name,
        email,
        passwordHash:await bcrypt.hash(password,12)
    })

    const {accessToken,refreshToken} = generateTokens({userId:user._id})

    user.refreshToken = refreshToken
    await user.save()
res.cookie("refreshToken",refreshToken,{
     httpOnly:true, //iska matlab client side ki js cookie ko access nahi kar payegi 
})
res.status(201).json({
    message:"user registered Successfully",
    data:{
        user:{
            name:user.name,
            email:user.email
        }
    },
    accessToken
})

})

router.post("/login",async(req,res)=>{
    const {name,email, password } = req.body;

    const isRegistered = await userModel.findOne({email})
    if(!isRegistered){
        return res.status(400).json({
            message:"user is not registered"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password,isRegistered.passwordHash);

    if(!isPasswordCorrect){
        return res.status(400).json({
            message:"password is not correct"
        })
    }
        const {accessToken,refreshToken} = generateTokens({userId:isRegistered._id})

        user.refreshToken = refreshToken;
        await user.save();
        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
        });
        res.status(201).json({
            message:"user logged in Successfully",
            user:{
                name:isRegistered.name
            },
            accessToken
        })


})
router.get("/me", async (req, res) => {
  //only resgitered user can do this and only get his info
  const accessToken = req.headers.authorization?.split(" ")[1]; //headers me token aata hai
  //kyunki hum Bearer bhi space deke bhej rhe hote hai toh array me ek bearer at 0th index and
  //1st indec per token jata hai

  try {
    const decoded = verifyAccessToken(accessToken);
    const user = await userModel.findById(decoded.id);

    res.status(200).json({
      message: "user fetched successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      message: "unauthorised,invalid or expired Acess Token",
    });
  }
});

router.post("/refresh",async (req,res)=>{
    const refreshToken = req.cookies.refreshToken
    if(!refreshToken){
        return res.status(401).json({
            message:"unathorized,refresh token not found"
        })
    }
try {
    const decoded = await verifyRefreshToken(refreshToken)

    const user = await userModel.findById(decoded.id)

    if(refreshToken!==user.refreshToken){
        user.refreshToken = null
        await user.save()

        return res.status(401).json({
            message:"unauthorized ,refresh token mismatch"
        })
    }
    //ab agr sab sahi hai toh naya acess aur refresh token generate hoga
    const {accessToken,refreshToken:newRefreshToken} = generateTokens({userId:user._id})

    res.cookie("refreshToken",newRefreshToken,{httpOnly:true})

    user.refreshToken = newRefreshToken
    await user.save()
    res.status(200).json({
        message:"Tokens refreshed Successfully",
        accessToken
    })
} catch (error) {
    return res.status(401).json({
        message:"unauthorzed, expire or invalid token"
    })
    
}
})

export default router