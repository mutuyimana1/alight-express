import Image from "../models/imageModel.js";
import { StatusCodes } from "http-status-codes";
import cloudinary from "../utils/cloudinary.js";
import {emailNotification} from "../utils/sendEmail.js"
import User from "../models/userModel.js";
import { Error } from "mongoose";

 const uploadImage = async(req,res)=>{
 try{
    if(!req.file){
        return res.status(StatusCodes.BAD_REQUEST).json({
            success:false,
            message:"Please provide an image"
        })
    }

    const result = await cloudinary.uploader.upload(req.file.path,{
        folder:"uploaded-images"
    })


    const newImage = new Image({
        image:{
            public_id:result.public_id,
            url:result.secure_url
        }
    })

    const users = await User.find()
    if(!users){
        return res.status(404).json({success:false,message:"user not found"})
    }

    users.map((user)=>{
        emailNotification(user)
    })

    await newImage.save()
    return res.status(StatusCodes.CREATED).json({
        success:true,
        message:"Image uploaded successfully",
        data:newImage
    })

 } catch(error){
    console.log(Error)
   return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:"Error uploading image"
        })
 }  
}

const getAllImage = async (req,res)=>{
    try {
        const image = await Image.find().populate("likes").populate("likeCount")
        if(!image){
            return res.status(StatusCodes.NOT_FOUND).json({
                success:false,
                message: 'image not found'
            })
        }
        return res.status(StatusCodes.OK).json({
            success:true,
            message:` ${image.length} images successfully retrived`,
            image
        })
    } catch (error) {
         return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success:false,
                message: 'Fail to retrive images',
                error
            })
    }
}

export { uploadImage,getAllImage }