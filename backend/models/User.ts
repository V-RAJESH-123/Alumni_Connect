import db from '../db/db';
import bcrypt from 'bcrypt';

export interface User {
  id?: number;
  email: string;
  password_hash: string;
  created_at?: Date;
  updated_at?: Date;
}

export class UserModel {
  // Check if user exists by email
  static async findByEmail(email: string): Promise<User | null> {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    
    if (!rows || (rows as any[]).length === 0) {
      return null;
    }
    
    return (rows as any[])[0];
  }

  // Update user password
  static async updatePassword(email: string, newPassword: string): Promise<void> {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    await db.query(
      'UPDATE users SET password_hash = ?, updated_at = NOW() WHERE email = ?',
      [hashedPassword, email]
    );
  }

  // Verify password
  static async verifyPassword(email: string, password: string): Promise<boolean> {
    const user = await this.findByEmail(email);
    if (!user) {
      return false;
    }
    
    return await bcrypt.compare(password, user.password_hash);
  }

  // Create new user (for testing purposes)
  static async createUser(email: string, password: string): Promise<void> {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    await db.query(
      'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email, hashedPassword]
    );
  }
}
