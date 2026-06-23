

import nodemailer from "nodemailer";
import "dotenv/config";

export const sendOTPMail = async (email, otp) => {
  
    const transporter = nodemailer.createTransport({
      service: "gmail",
      secure: false,
      auth: {
        user: process.env.MAIL,
        pass: process.env.MAIL_PASSWORD,
      },
    });

    const mailConfigurations = {
      from: process.env.MAIL,
      to: email,
      subject: "Password Reset OTP",
      html: `<p>Your OTP for password reset is: <b>${otp}</b></p>`,
    };

   transporter.sendMail(mailConfigurations, function(error,info){
    if(error) throw Error(error);
    console.log('OTP Send Successfully')
    console.log(info);
   })
}