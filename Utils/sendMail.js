const nodemailer=require('nodemailer')
const dotenv=require("dotenv").config()

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },

})

const sendMail=async(email,otp)=>{

    const mailOptions={
        from:process.env.EMAIL_USER,
        to:email,
        subject:"Email Verification OTP",
        html:`
         <h2>Email Verification</h2>
            <p>Your OTP for signup verification is:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for 5 minutes.</p>
        `
    }
    await transporter.sendMail(mailOptions)
}

module.exports=sendMail