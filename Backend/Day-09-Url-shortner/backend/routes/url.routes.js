import express from "express";
import generateCode from "../utils/generateCode.js";
import urlModel from "../models/url.model.js";
const router = express.Router();

router.post("/",async function(req,res) {

    const {url} = req.body

    if(!url){
        return res.status(400).json({
            error:"please enter a URL"
        })
    }
    if(!url.startsWith("http://")===false && url.startsWith("https://")===false){
        return res.status(400).json({
            error:"please enter a valid url"
        })
    }
    if(url.length>2048){
        return res.status(400).json({
            error:"URL us too long."
        })
    }
    const code=  generateCode()
    const newURL = await urlModel.create({
        originalUrl:url,
        shortCode:code,
    })
    return res.status(201).json({
      message: "URL shortened successfully",
      data: {
        originalUrl: newURL.originalUrl,
        shortCode: newURL.shortCode,
        _id: newURL._id,
      },
    });
})

router.get("/",async (req,res) => {
    const urls = await urlModel.find()
    return res.status(200).json({
        message:"urls fetched succesffulky",
        data:{
            urls
        }
    })
})

router.delete("/:id",async (req,res) => {

    const {id} = req.params
    const url = urlModel.findOne({
        _id:id
    })
    if(!url){
        return res.status(404).json({
            error:"URL not found"
        })
    }
    await urlModel.findOneAndDelete({
        _id:id
    })
    return res.status(200).json({
        message:"URL deleted successfully"
    })
})

export default router;
