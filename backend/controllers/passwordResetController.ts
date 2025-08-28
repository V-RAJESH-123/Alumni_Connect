import type { Request, Response } from 'express';
import { OTPModel } from '../models/OTP';
import { UserModel } from '../models/User';
import { sendEmail } from '../utils/sendMail';

// Step 1: Send OTP to email
export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email is required' 
    });
  }

  try {
    // Check if user exists
    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Email not found in our system' 
      });
    }

    // Generate and store OTP
    const otp = OTPModel.generateOTP();
    await OTPModel.storeOTP(email, otp);

    // Send OTP email
    const mailOptions = {
      to: email,
      subject: 'Password Reset OTP - Alumni Portal',
      text: `Your OTP for password reset is: ${otp}. This OTP will expire in 10 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #295F98; text-align: center;">Password Reset OTP</h2>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p>Hello,</p>
            <p>You requested a password reset. Your OTP is:</p>
            <div style="text-align: center; margin: 20px 0;">
              <span style="font-size: 32px; font-weight: bold; color: #295F98; letter-spacing: 4px; background: #e9ecef; padding: 10px 20px; border-radius: 5px;">${otp}</span>
            </div>
            <p><strong>This OTP will expire in 10 minutes.</strong></p>
            <p>If you didn't request this password reset, please ignore this email.</p>
          </div>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px; text-align: center;">Alumni Portal - GMRIT</p>
        </div>
      `
    };

    await sendEmail(mailOptions);

    res.status(200).json({ 
      success: true,
      message: 'OTP sent successfully to your email' 
    });

  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send OTP. Please try again.' 
    });
  }
};

// Step 2: Verify OTP
export const verifyOTP = async (req: Request, res: Response) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and OTP are required' 
    });
  }

  if (otp.length !== 6) {
    return res.status(400).json({ 
      success: false, 
      message: 'OTP must be 6 digits' 
    });
  }

  try {
    const isValid = await OTPModel.verifyOTP(email, otp);
    
    if (!isValid) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid or expired OTP' 
      });
    }

    res.status(200).json({ 
      success: true, 
      message: 'OTP verified successfully' 
    });

  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

// Step 3: Reset Password
export const resetPassword = async (req: Request, res: Response) => {
  const { email, newPassword, confirmPassword } = req.body;

  if (!email || !newPassword || !confirmPassword) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email, new password, and confirm password are required' 
    });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({ 
      success: false, 
      message: 'Passwords do not match' 
    });
  }

  // Password validation
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 8 characters long and contain uppercase letter, number, and special character' 
    });
  }

  try {
    // Check if user exists
    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Update password
    await UserModel.updatePassword(email, newPassword);

    // Send confirmation email
    const mailOptions = {
      to: email,
      subject: 'Password Reset Successful - Alumni Portal',
      text: 'Your password has been successfully reset. You can now login with your new password.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #28a745; text-align: center;">Password Reset Successful</h2>
          <div style="background: #d4edda; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #28a745;">
            <p>Hello,</p>
            <p>Your password has been successfully reset. You can now login with your new password.</p>
            <p>If you didn't make this change, please contact support immediately.</p>
          </div>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px; text-align: center;">Alumni Portal - GMRIT</p>
        </div>
      `
    };

    await sendEmail(mailOptions);

    res.status(200).json({ 
      success: true, 
      message: 'Password reset successful. You can now login with your new password.' 
    });

  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to reset password. Please try again.' 
    });
  }
};
