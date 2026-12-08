import Image from "../models/imageModel.js";
import { StatusCodes } from "http-status-codes";
import cloudinary from "../utils/cloudinary.js";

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

    const image = new Image({
        image:{
            public_id:result.public_id,
            url:result.secure_url
        }
    })

    await image.save()
    return res.status(StatusCodes.CREATED).json({
        success:true,
        message:"Image uploaded successfully",
        data:image
    })

 } catch(error){
   return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success:false,
            message:"Error uploading image"
        })
 }  
}

const getAllImage = async (req,res)=>{
    try {
        const image = await Image.find()
        if(!image){
            return res.status(StatusCodes.NOT_FOUND).json({
                success:false,
                message: 'image not found'
            })
        }
        return res.status(StatusCodes.OK).json({
            success:true,
            message:"Image successfully retrived",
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