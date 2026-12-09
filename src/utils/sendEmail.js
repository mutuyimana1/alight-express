//manage google account
// app password

import nodeMailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transport=nodeMailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.USER_EMAIL,
        pass:process.env.USER_PASS
    }
})

const messageInfo={
    from:process.env.USER_EMAIL,
    to:["hmugisha782@gmail.com",process.env.USER_EMAIL,"asherendayisenga@gmail.com"], 
    subject:"Send email with nodemailer",
    text:"Hello, Coding Nyabiheke, This is a test email from nodemailer"
}

const sendEmail=()=>{
    transport.sendMail(messageInfo,(err,info)=>{
        if(err){
            console.log(err)
        }
        console.log("Email sent successfully",info.response)
    })
}

export default sendEmail