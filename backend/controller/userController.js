import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { verifyEmail } from "../emailVarify/verifyEmail.js";
import Session from "../models/sessionModel.js";
import { sendOTPMail } from "../emailVarify/sendOtpMail.js";



export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are requires",
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    // const token=jwt.sign({id:newUser._id},
    //     process.env.JWT_SECRET_,
    //     {expiresIn:"id"})

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });

    verifyEmail(token, email);

    newUser.token = token;
    await newUser.save();
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to register user",
      error: error.message,
    });
  }
};

export const verify = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(400).json({
        success: false,
        message: "Authorization token is missing or invalid",
      });
    }
    const token = authHeader.split(" ")[1]; //bearer, fcth89er9ue8greh8
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(400).json({
          success: false,
          message: "The registration token has expired",
        });
      }
      return res.status(400).json({
        success: false,
        message: "Token verification failed",
      });
    }
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.token = null;
    user.isVerified = true;
    await user.save();

   


    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const reVerify = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not fond",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });

    verifyEmail(token, email);
    user.token = token;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Verification email resent successfully",
      token: user.token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({
        success: false,
        message: "User not exists",
      });
    }
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }
    if (existingUser.isVerified === false) {
      return res.status(400).json({
        success: false,
        message: "Verify your account then login",
      });
    }

    // genterate token
    const accessToken = jwt.sign(
      { id: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "10d" },
    );

    const refreshToken = jwt.sign(
      { id: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    existingUser.isLoggedIn = true;
    await existingUser.save();

    //check if user already has an active session, if yes delete it and create a new one
    const existingSession = await Session.findOne({ userId: existingUser._id });
    if (existingSession) {
      await Session.deleteOne({ userId: existingUser._id });
    }
    
    //create a new session for the user
    await Session.create({ userId: existingUser._id });
    return res.status(200).json({
      httpOnly: true,

      success: true,
      message: `Welcome back ${existingUser.firstName}`,
      user: existingUser,
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const logout = async (req, res) => {
  try {
    const userId = req.id;
    await Session.deleteMany({ userId: userId });
    await User.findByIdAndUpdate(userId, { isLoggedIn: false });
    return res.status(200).json({
      success: true,
      message: " Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      })
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000) //10mins
    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    // Send OTP to email
  await sendOTPMail(email,otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent to email successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
};


export const verifyOTP =async(req, res)=>{
  try{
    const {otp}=req.body;
    const email=req.params.email
    if(!otp){
      return res.status(400).json({
        success:false,
        message:'OTP is required'
      })
    }
    const user=await User.findOne({email});
console.log("User Data:", user);
console.log("OTP:", user?.otp);
console.log("OTP Expiry:", user?.otpExpiry);
    if(!user){
      return res.status(400).json({
        success:false,
        message:'User not found'
      })
    }
    if(!user.otp || !user.otpExpiry){
      return res.status(400).json({
        success:false,
        message:'OTP is not generated or already verified'
      })
    }
    if(user.otpExpiry< new Date()){
      return res.status(400).json({
        success:false,
        message:'OTP has expired, please generate a new one'
      })
    }
    if(otp !==user.otp){
      return res.status(400).json({
        success:false,
        message:'Invalid OTP'
      })
    }

    user.otp=null;
    user.otpExpiry=null;
    // user.isVerified=true;
    await user.save();
    return res.status(200).json({
      success:true,
      message:'OTP verified successfully you can now reset your password'
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}


export const changePassword=async(req, res)=>{
  try{
    const { newPassword, confirmPassword } = req.body;
    const {email}=req.params
    const user=await User.findOne({email})
    if(!user){
      return res.status(400).json({
        success:false,
        message:'User not found'
      })
    }
     if(!newPassword || !confirmPassword){
   
      return res.status(400).json({
        success:false,
        message:'Password do not match'
      })
    }
   
    const hashedPassword=await bcrypt.hash(newPassword,10);
    user.password=hashedPassword;
    await user.save();
    return res.status(200).json({
      success:true,
      message:'Password changed successfully'
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}



export const allUser =async(_, res)=>{
try{
  const users= await User.find()
  return res.status(200).json({
    success:true,
    users
  })

}
catch(error){
  return res.status(500).json({
    success:false,
    message:error.message
  })
}
}


export const getUserById=async(req,res)=>{
try{
  const userId=req.params.id;
  const user=await User.findById(userId).select('-password-otp-otpExpiry-token');
  if(!user){
    return res.status(400).json({
      success:false,
      message:'User not found'
    })
  }
  res.status(200).json({
    success:true,
    user
  })


}
catch(error){
  return res.status(500).json({
    success:false,
    message:error.message
  })
}
}





