-- Add reset token columns to login table for forgot password functionality
-- Run this SQL script on your database

ALTER TABLE login 
ADD COLUMN reset_token VARCHAR(255) NULL,
ADD COLUMN reset_token_expiry DATETIME NULL;

-- Add index for faster token lookups
CREATE INDEX idx_reset_token ON login(reset_token);
