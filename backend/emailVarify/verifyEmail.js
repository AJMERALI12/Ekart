import nodemailer from "nodemailer";
import 'dotenv/config';

export const verifyEmail=(token,email)=>{



const transporter = nodemailer.createTransport({
  service:'gmail',
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.MAIL,
    pass: process.env.MAIL_PASSWORD,
  },
});



const mailConfigurations={
    from: process.env.MAIL,
    to: email,
    subject:'Email Verification',
    
     text: `Please verify your email by clicking the following link: http://localhost:5173/verify/${token}`
    
};

transporter.sendMail(mailConfigurations,function(error,info){
    //if(error) throw Error(error);
    if (error) {
    console.error(error);
    return;
}
        console.log('✅ Email sent Successfully');
    console.log(info);
   
});
};






