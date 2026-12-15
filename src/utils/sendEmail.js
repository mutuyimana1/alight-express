//manage google account
// app password

import nodeMailer from 'nodemailer';
import dotenv from 'dotenv';
import NotificationTamplent from './notificationTamplent.js';
import ForgotPasswordTamplent from './forgotPasswordTamplent.js';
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
     
    const emailDescription = NotificationTamplent({from:process.env.USER_EMAIL,userInfo:userInfo})

    transport.sendMail(emailDescription, (error,info)=>{
        if(error){
            console.log(error)
        }
        console.log('Notification sent successfully',info.response)
    })
   
}

function forgotPasswordNotification ({userInfo,resetLink}){
  const emailDetails = ForgotPasswordTamplent({from:process.env.USER_EMAIL,userInfo:userInfo,resetLink:resetLink})
  transport.sendMail(emailDetails, (error,success)=>{
      if(error){
        console.log(error)
      }
      console.log("We already sent link on your email that will help you to change your password",success.response)
  })
}
export {sendEmail, emailNotification,forgotPasswordNotification} 