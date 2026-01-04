import bcrypt from 'bcryptjs';
import User from '../../models/user.model.js';
import Otp from '../../models/otp.model.js';
import { mail } from '../../utilities/sendmail.js';
import generateToken from '../../utilities/generateToken.js';
import mongoose from "mongoose";


export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 1️⃣ Required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "Name, email, password and role are required",
        success: false
      });
    }

    // 2️⃣ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Please provide a valid email address",
        success: false
      });
    }

    // 3️⃣ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
        success: false
      });
    }

    // 4️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 5️⃣ Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 6️⃣ TRY sending mail
    try {
      await mail(email, otp);
    } catch (mailError) {
      console.error("Mail sending failed:", mailError);

      return res.status(500).json({
        message: "Unable to send OTP email. Please try again later.",
        success: false
      });
    }

    // 7️⃣ Create user ONLY if mail success
    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      isVerified: false
    });

    // 8️⃣ Save OTP
    await Otp.create({
      email,
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000
    });

    return res.status(201).json({
      message: "Registration successful. OTP sent to your email.",
      success: true
    });

  } catch (error) {
    console.error("Error in register controller:", error);

    return res.status(500).json({
      message: "Registration failed. Please try again later.",
      success: false
    });
  }
};

export const resendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        // 1️⃣ Validate email
        if (!email) {
            return res.status(400).json({
                message: "Email is required",
                success: false
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email address",
                success: false
            });
        }

        // 2️⃣ Check user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        // 3️⃣ Remove old OTP (important)
        await Otp.deleteMany({ email });

        // 4️⃣ Generate new OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // 5️⃣ Send OTP email
        await mail(email, otp);

        // 6️⃣ Save OTP only if mail sent
        await Otp.create({
            email,
            otp,
            expiresAt: Date.now() + 10 * 60 * 1000 // 10 min
        });

        return res.status(200).json({
            message: "OTP resent successfully",
            success: true
        });

    } catch (error) {
        console.error("Error in resend OTP:", error);
        return res.status(500).json({
            message: "Failed to resend OTP",
            success: false
        });
    }
};

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const vaild = await Otp.findOne({ email, otp });
        if (!vaild) {
            return res.status(400).json({
                message: "Otp is not present in database",
                success: false
            });
        }

        await User.findOneAndUpdate({ email }, { isVerified: true });
        await Otp.deleteOne({ email });

        return res.status(200).json({
            message: 'Verified successfully',
            success: true
        })

    } catch (error) {
        console.log(`Error in in verifyOTP controller`, error);
        return res.status(500).json({
            message: "Error in verifyOTP",
            success: false
        })
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user || !user.isVerified) {
            return res.status(400).json({
                message: "user does't exist ",
                success: false
            })
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({
                message: "invalid credentials",
                success: false
            })
        }

        return res.status(200).json({
            message: "Login successfully",
            token: generateToken(user),
            role: user.role
        });
    } catch (error) {
        console.log(`Error in login controller `, error);
        return res.status(500).json({
            message: "Error in login controller",
            success: false
        })
    }
};