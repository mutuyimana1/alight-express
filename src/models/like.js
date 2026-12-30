import mongoose from "mongoose";

const likeSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    imageId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Image",
        required:true
    },
    createdAt:{
        type:Date,
        default: new Date(Date.now())
    }
})

export default mongoose.model("Like",likeSchema)