import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    image:{
        public_id:{
            type:String,
            required:true
        },
        url:{
            type:String,
            required:true
        }
    },
    createdAt:{
        type:Date,
        default:new Date(Date.now())
    }
})

imageSchema.virtual("likes", {
    ref: "Like",
    localField: "_id",
    foreignField: "imageId"
})

imageSchema.virtual("likeCount",{
    ref:"Like",
    localField: "_id",
    foreignField:"imageId",
    count:true
})

imageSchema.set("toJSON", { virtuals: true })
imageSchema.set("toObject", { virtuals: true })

const Image = mongoose.model("Image",imageSchema)
export default Image
