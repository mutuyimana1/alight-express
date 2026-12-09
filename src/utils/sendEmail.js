//manage google account
// app password

import nodeMailer from 'nodemailer';
import dotenv from 'dotenv';
import { text } from 'express';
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

//  send email message

const sendEmail=()=>{
    transport.sendMail(messageInfo,(err,info)=>{
        if(err){
            console.log(err)
        }
        console.log("Email sent successfully",info.response)
    })
}

// emailnotification

function emailNotification (userInfo){
     
    const emailDescription = {
        from:process.env.USER_EMAIL,
        to:userInfo.email,
        subject: 'There is new image uploaded to our application',
          html: `<p>Dear, <b>${userInfo.fullName}</b></p><br/><br/> 
    <p>new image  has been added</p><br/><br/>
    <p>click the link <a href="http:express.com">Express app</a></p>`,
    }

    transport.sendMail(emailDescription, (error,info)=>{
        if(error){
            console.log(error)
        }
        console.log('Notification sent successfully',info.response)
    })
   
}
export {sendEmail, emailNotification} 