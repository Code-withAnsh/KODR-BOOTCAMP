import bcrypt from 'bcryptjs'
import { Router } from 'express'
import userModel from '../models/user.model.js';
import { generateToken, verifyAccessToken } from '../utils/auth.js';
const router = Router()
router.post("/register",async (req,res)=>{

try {
        const { name, email, password } = req.body;
        const checkUserExist = await userModel.findOne({ email });
        if (checkUserExist) {
          return res.status(400).json({
            message: "user already exists",
          });
        }
        const user = await userModel.create({
          name,
          email,
          passwordHash: await bcrypt.hash(password, 12),
        });

        const { accessToken, refreshToken } = generateToken({
          userId: user._id,
        });
        user.refreshToken = refreshToken;
        await user.save();

        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
        });
        res.status(201).json({
          message: "user registered Successfully",
          data: {
            user: {
              name: user.name,
              email: user.email,
            },
          },
          accessToken,
        });

} catch (error) {
    console.log(error);
    
}
})

router.get("/me",async(req,res)=>{
    const accessToken = req.headers.authorization?.split(" ")[1]
    try {
       const decoded = verifyAccessToken(accessToken) 
       const user =await userModel.findById(decoded.id)
       res.status(201).json({
        message:"user fetched succesfully",
        data:{
            user:{
                name:user.name,
            email:user.email
            }
        }
       })
    } catch (error) {
        console.log(error);
            return res.status(401).json({
              message: "unauthorised,invalid or expired Acess Token",
            });
        
        
    }
})


export default router