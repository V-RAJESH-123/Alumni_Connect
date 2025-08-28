import db from '../db/db';

export interface OTPRecord {
  id?: number;
  email: string;
  otp: string;
  expires_at: Date;
  created_at?: Date;
  used?: boolean;
}

export class OTPModel {
  // Generate 6-digit OTP
  static generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Store OTP in database
  static async storeOTP(email: string, otp: string): Promise<void> {
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
    
    // Delete any existing OTPs for this email
    await db.query('DELETE FROM password_reset_otps WHERE email = ?', [email]);
    
    // Insert new OTP
    await db.query(
      'INSERT INTO password_reset_otps (email, otp, expires_at) VALUES (?, ?, ?)',
      [email, otp, expiresAt]
    );
  }

  // Verify OTP
  static async verifyOTP(email: string, otp: string): Promise<boolean> {
    const [rows] = await db.query(
      'SELECT * FROM password_reset_otps WHERE email = ? AND otp = ? AND expires_at > NOW() AND used = FALSE',
      [email, otp]
    );

    if (!rows || (rows as any[]).length === 0) {
      return false;
    }

    // Mark OTP as used
    await db.query(
      'UPDATE password_reset_otps SET used = TRUE WHERE email = ? AND otp = ?',
      [email, otp]
    );

    return true;
  }

  // Clean expired OTPs (optional cleanup function)
  static async cleanExpiredOTPs(): Promise<void> {
    await db.query('DELETE FROM password_reset_otps WHERE expires_at < NOW()');
  }
}
