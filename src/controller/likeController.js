import { StatusCodes } from "http-status-codes"
import Like from "../models/like.js"


const createLike = async (req,res) =>{
    const userId = req.user.id
    const imageId = req.params.id

  const like = await Like.findOne({userId:userId,imageId:imageId})
  if(like){
    return res.status(StatusCodes.CONFLICT).json({
        success:false,
        message:'Please you have already like this image'
    })
  }
  const newLike = Like.create({userId,imageId,likeCount})
  return res.status(StatusCodes.CREATED).json({
    success:true,
    messgae: "Successfully like this image"
  })

    
}

const getAllLike = async (req,res)=>{
    const likes = await Like.find()
    if(!likes){
        return res.status(StatusCodes.NOT_FOUND).json({
            success:fals,
            message:"Likes not found"
        })

    }

    return res.status(StatusCodes.OK).json({
        success:true,
        message:'successfully retrived',
        likes
    })
}

export {createLike,getAllLike}