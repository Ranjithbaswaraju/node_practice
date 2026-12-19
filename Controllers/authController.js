const AuthModel = require("../Models/authModel");
const OTPModel = require("../Models/OTPmodel");
const sendMail = require("../Utils/sendMail");
const sendLoginMail = require("../Utils/sendLoginMail");
const bcrypt=require("bcryptjs")
const crypto = require("node:crypto");
const jwt=require("jsonwebtoken")

const SignUpController = async (req, res) => {

   const { userName, email, password, role } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    try {

        // Validate fields
        if (!userName || !normalizedEmail || !password || !role) {
            return res.status(400).json({
                message: "Please Fill All Fields"
            });
        }

        // Check email verification
        const otpRecord = await OTPModel.findOne({
            email: normalizedEmail,
            isVerified: true,
            otpExpiry: { $gt: new Date() }
        });

        if (!otpRecord) {
            return res.status(400).json({
                message: "Please Verify Your Email First"
            });
        }

        // Check existing user
        const userCheck = await AuthModel.findOne({
            email: normalizedEmail
        });

        if (userCheck) {
            return res.status(400).json({
                message: "Email Already Exists"
            });
        }

        // Hash password
        const hashPassword = await bcrypt.hash(password, 12);

        // Create user
        const newUser = await AuthModel.create({
            userName,
            email: normalizedEmail,
            password: hashPassword,
            role,
            isEmailVerified: true
        });

        // Delete OTP record
        await OTPModel.deleteOne({
            email: normalizedEmail
        });

        return res.status(201).json({
            message: "Signup Successfully Completed",
            data: newUser
        });

    } catch (err) {
        console.log("Signup Error:", err.message);

        return res.status(500).json({
            message: "Unable to Register"
        });
    }
};


const LoginController = async (req, res) => {

    const { email, password } = req.body;

    try {

        // 1. Validate fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        // 2. Find user
        const user = await AuthModel.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        // 3. Check email verification
        if (!user.isEmailVerified) {
            return res.status(403).json({
                message: "Please Verify Your Email First"
            });
        }

        // 4. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        // 5. Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 6. Send login notification email
        await sendLoginMail(user.email, user.userName);

        // 7. Login response
        return res.status(200).json({
            message: "Login Successfully",
            token: token,
            data: {
                userName: user.userName,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {

        console.log("Login Error:", err.message);

        return res.status(500).json({
            message: "Unable to Login"
        });
    }
};


const SendOTPController=async(req,res)=>{
    const email = req.body.email?.trim().toLowerCase();

    try{
        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

         const existingUser = await AuthModel.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

    const otp = crypto.randomInt(100000, 1000000).toString();

    const hashedOTP = await bcrypt.hash(otp, 10);

    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        // Save or replace previous OTP
         await OTPModel.findOneAndUpdate(
            { email },
            {
                otp: hashedOTP,
                otpExpiry,
                isVerified: false
            },
            { upsert: true, new: true, runValidators: true }
        );
         // Send OTP email
        await sendMail(email, otp);

        return res.status(200).json({
            message: "OTP sent successfully to your email"
        });

    }
    catch (err) {
        console.log("Send OTP Error:", err.message);

        return res.status(500).json({
            message: "Unable to Send OTP"
        });
    }
}

const VerifyOTPController=async(req,res)=>{
    const email=req.body.email?.trim().toLowerCase();
    const {otp}=req.body

    try{
        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP are required"
            });
        }

        const otpRecord = await OTPModel.findOne({ email });

     if (!otpRecord) {
            return res.status(404).json({
                message: "Please request OTP first"
            });
        }

         if (otpRecord.otpExpiry < new Date()) {
            return res.status(400).json({
                message: "OTP Expired. Please request a new OTP"
            });
        }

        const isMatch = await bcrypt.compare(otp, otpRecord.otp);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }
         otpRecord.isVerified = true;
        await otpRecord.save();

        return res.status(200).json({
            message: "Email Verified Successfully",
            isVerified: true
        });
    }
    catch (err) {
        console.log("Verify OTP Error:", err.message);

        return res.status(500).json({
            message: "Unable to Verify OTP"
        });
    }
}
module.exports={SignUpController,LoginController,SendOTPController,VerifyOTPController}