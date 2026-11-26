Controller

import User from "../model/userModel.js

<!-- create or signup or register -->

User.create(req.body)

if(!User.create(req.body)){
    console.log("Fail to create user")
}

ex: const user = User.create(req.body)

if(!user){
    console.log("Fail to create user")
}

<!-- find all or get all -->

User.find()

<!-- find by id -->

User.findById(req.params.id)

<!-- find one  -->

User.findOne({email:req.body.email})

<!--  update -->

User.findByIdAndUpdate(req.params.id,req.body,{new:true})

<!-- delete by id -->

async function deleteOne (req,res) {
const user = await User.findByIdAndDelete(req.params.id)

if(!user){
    return res.status(404).json({
        success:false,
        message:"user not found"
    })
}

 return res.status(200).json({
        success:true,
        message:"seccess deleted"
    })

}



<!-- delete all -->

User.deleteMany()


async function deleteAll (req,res) {
 await User.deleteMany()
}

const deleteAll async (req,res)=>{
    await User.deleteMany()
}


Router

import express from "express"
import deleteOne from "cotroller"
import deleteAll from "cpntroller"

const router = express.Router()

router.post("/signup",)
router.get("/:id",)
router.delete("/",deleteAll)
router.delete("/:id",deleteOne)



Asignment:

According to folder and file structure you learnt and the skills you have to use postman as tools used to test your API, make CRUD oparation of product where your model will have this properties: title, price, quantity, description and createdAt. you will be able to post product in mongodb database, retrive products stored in database, be able to delete one product and to get product by their id.
