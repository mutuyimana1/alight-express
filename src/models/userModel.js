import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    fullName:{type:String,required:true},
    phone:{type:String, unique:true},
    email:{type:String, required:true,unique:true},
    password:{type:String,required:true},
    passwordResetToken:{type:String,required:false,default:null},
    resetTokenExpiration:{type:Date,required:false,default:null},
    role:{type:String,enum:["user","admin"],default:"user"},
    createdAt:{type:Date,default:Date.now}
});

export default mongoose.model("User",userSchema);
