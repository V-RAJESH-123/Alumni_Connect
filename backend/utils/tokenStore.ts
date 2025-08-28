// In-memory token store for password reset tokens
// This is a fallback when database columns don't exist

interface ResetToken {
  email: string;
  token: string;
  expiry: Date;
}

class TokenStore {
  private tokens: Map<string, ResetToken> = new Map();

  // Store a reset token
  storeToken(email: string, token: string, expiry: Date): void {
    this.tokens.set(token, { email, token, expiry });
    
    // Clean up expired tokens
    this.cleanupExpiredTokens();
  }

  // Verify and retrieve token
  verifyToken(token: string): ResetToken | null {
    const tokenData = this.tokens.get(token);
    
    if (!tokenData) {
      return null;
    }

    // Check if token is expired
    if (new Date() > tokenData.expiry) {
      this.tokens.delete(token);
      return null;
    }

    return tokenData;
  }

  // Remove token after use
  removeToken(token: string): void {
    this.tokens.delete(token);
  }

  // Clean up expired tokens
  private cleanupExpiredTokens(): void {
    const now = new Date();
    for (const [token, data] of this.tokens.entries()) {
      if (now > data.expiry) {
        this.tokens.delete(token);
      }
    }
  }
}

// Export singleton instance
export const tokenStore = new TokenStore();
