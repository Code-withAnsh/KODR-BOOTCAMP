import express from "express"
import urlRoutes from "../routes/url.routes.js"
import urlModel from "../models/url.model.js"
const app = express()
app.use(express.json())
app.use("/api/url", urlRoutes)
//ye isliye bana rhe hai kyunki result me localhost:3000/chdufhd aisa kuch chahiuye /api/url nhi
//toh uske luye ya toh app.use hatao ya na route banao yaha yhi likh do so mai yhi likh rha
app.get("/:code",async (req,res) => {
    const {code} = req.params
    const url = await urlModel.findOne({
        shortCode:code
    })
    if(!url){
return res.status(404).json({
    error:"URL not found"
})
    }

     res.redirect(302, url.originalUrl)
     await urlModel.findOneAndUpdate({
        shortCode:code
     },{
        $inc:{clicks:1}
     })
    
})


export default app