import type { Request, Response } from "express";
import db from "../db/db";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { sendEmail } from "../utils/sendMail";

// Generate password reset token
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
      // Don't reveal if email exists or not for security
      return res.status(200).json({ 
        message: "If the email exists in our system, you will receive a password reset link." 
      });
    }

    const userData = (user as any[])[0];
    
    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Store reset token in database
    await db.query(
      "UPDATE login SET reset_token = ?, reset_token_expiry = ? WHERE username = ?",
      [resetToken, resetTokenExpiry, email]
    );

    // Send reset email
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      to: email,
      subject: "Password Reset Request - Alumni Portal",
      text: `Password Reset Request\n\nYou have requested to reset your password. Please visit the following link to reset your password:\n\n${resetUrl}\n\nThis link will expire in 1 hour.\n\nIf you didn't request this password reset, please ignore this email.\n\nAlumni Portal - GMRIT`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #295F98;">Password Reset Request</h2>
          <p>Hello,</p>
          <p>You have requested to reset your password for the Alumni Portal. Click the button below to reset your password:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" style="background-color: #295F98; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
          </div>
          <p>Or copy and paste this link in your browser:</p>
          <p style="word-break: break-all; color: #295F98;">${resetUrl}</p>
          <p><strong>This link will expire in 1 hour.</strong></p>
          <p>If you didn't request this password reset, please ignore this email.</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px;">Alumni Portal - GMRIT</p>
        </div>
      `
    };

    await sendEmail(mailOptions);

    res.status(200).json({ 
      message: "If the email exists in our system, you will receive a password reset link." 
    });

  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Reset password with token
export const resetPassword = async (req: Request, res: Response) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res.status(400).json({ message: "Token and new password are required" });
  }

  // Validate password strength
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{7,10}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({ 
      message: "Password must be 7-10 characters long, contain an uppercase letter, a number, and a special character." 
    });
  }

  try {
    // Find user with valid reset token
    const [user] = await db.query(
      "SELECT * FROM login WHERE reset_token = ? AND reset_token_expiry > NOW()",
      [token]
    );

    if (!user || (user as any[]).length === 0) {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    const userData = (user as any[])[0];

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password and clear reset token
    await db.query(
      "UPDATE login SET password_hash = ?, reset_token = NULL, reset_token_expiry = NULL WHERE alumni_id = ?",
      [hashedPassword, userData.alumni_id]
    );

    // Send confirmation email
    const mailOptions = {
      to: userData.username,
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

// Verify reset token (optional - for frontend validation)
export const verifyResetToken = async (req: Request, res: Response) => {
  const { token } = req.params;

  if (!token) {
    return res.status(400).json({ message: "Token is required" });
  }

  try {
    const [user] = await db.query(
      "SELECT alumni_id FROM login WHERE reset_token = ? AND reset_token_expiry > NOW()",
      [token]
    );

    if (!user || (user as any[]).length === 0) {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    res.status(200).json({ message: "Token is valid" });

  } catch (error) {
    console.error("Verify token error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
