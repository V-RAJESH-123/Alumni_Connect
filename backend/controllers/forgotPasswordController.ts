import type { Request, Response } from "express";
import db from "../db/db";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { sendEmail } from "../utils/sendMail";

// In-memory OTP storage (for production, use Redis or database)
interface OTPData {
  email: string;
  otp: string;
  expiry: Date;
}

const otpStore = new Map<string, OTPData>();

// Generate 6-digit OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Store OTP with expiry
const storeOTP = (email: string, otp: string): void => {
  const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  otpStore.set(email, { email, otp, expiry });
};

// Generate OTP and send email directly from backend
export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    // Check if user exists
    const [user] = await db.query(
      "SELECT * FROM login WHERE username = ?",
      [email]
    );

    if (!user || (user as any[]).length === 0) {
      return res.status(404).json({ 
        message: "Email not found in our system" 
      });
    }

    // Generate OTP
    const otp = generateOTP();
    storeOTP(email, otp);

    // Send OTP email directly from backend
    const mailOptions = {
      to: email,
      subject: "Password Reset OTP - Alumni Portal",
      text: `Your OTP for password reset is: ${otp}. This OTP will expire in 10 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #295F98;">Password Reset OTP</h2>
          <p>Hello,</p>
          <p>Your OTP for password reset is: <strong style="font-size: 24px; color: #295F98;">${otp}</strong></p>
          <p>This OTP will expire in 10 minutes.</p>
          <p>If you didn't request this password reset, please ignore this email.</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px;">Alumni Portal - GMRIT</p>
        </div>
      `
    };

    await sendEmail(mailOptions);

    res.status(200).json({ 
      message: "OTP sent successfully to your email",
      success: true
    });

  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Failed to send OTP email. Please try again." });
  }
};

// Verify OTP
export const verifyOTP = async (req: Request, res: Response) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const storedOTPData = otpStore.get(email);

    if (!storedOTPData) {
      return res.status(400).json({ message: "No OTP found for this email" });
    }

    // Check if OTP is expired
    if (new Date() > storedOTPData.expiry) {
      otpStore.delete(email);
      return res.status(400).json({ message: "OTP has expired" });
    }

    // Check if OTP matches
    if (storedOTPData.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    res.status(200).json({ 
      message: "OTP verified successfully",
      success: true
    });

  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Reset password after OTP verification
export const resetPassword = async (req: Request, res: Response) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: "Email and new password are required" });
  }

  // Validate password strength
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{7,10}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({ 
      message: "Password must be 7-10 characters long, contain an uppercase letter, a number, and a special character." 
    });
  }

  try {
    // Check if OTP was verified (still exists in store)
    const storedOTPData = otpStore.get(email);
    if (!storedOTPData) {
      return res.status(400).json({ message: "Please verify OTP first" });
    }

    // Find user
    const [user] = await db.query(
      "SELECT * FROM login WHERE username = ?",
      [email]
    );

    if (!user || (user as any[]).length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const userData = (user as any[])[0];

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await db.query(
      "UPDATE login SET password_hash = ? WHERE alumni_id = ?",
      [hashedPassword, userData.alumni_id]
    );

    // Remove OTP from store after successful password reset
    otpStore.delete(email);

    // Send confirmation email
    const mailOptions = {
      to: email,
      subject: "Password Reset Successful - Alumni Portal",
      text: `Password Reset Successful\n\nYour password has been successfully reset. You can now login with your new password.\n\nIf you didn't make this change, please contact the administrator immediately.\n\nAlumni Portal - GMRIT`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #295F98;">Password Reset Successful</h2>
          <p>Hello,</p>
          <p>Your password has been successfully reset. You can now login with your new password.</p>
          <p>If you didn't make this change, please contact the administrator immediately.</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px;">Alumni Portal - GMRIT</p>
        </div>
      `
    };

    await sendEmail(mailOptions);

    res.status(200).json({ message: "Password reset successful. You can now login with your new password." });

  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

