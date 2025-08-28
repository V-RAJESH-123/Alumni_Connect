const db = require('../db/db.js').default;

async function addResetTokenColumns() {
  try {
    console.log('Adding reset token columns to login table...');
    
    // Add the columns
    await db.query(`
      ALTER TABLE login 
      ADD COLUMN reset_token VARCHAR(255) NULL,
      ADD COLUMN reset_token_expiry DATETIME NULL
    `);
    
    console.log('Reset token columns added successfully!');
    
    // Add index for faster lookups
    await db.query("CREATE INDEX idx_reset_token ON login(reset_token)");
    console.log('Index created successfully!');
    
  } catch (error) {
    if (error.code === 'ER_DUP_FIELDNAME') {
      console.log('Reset token columns already exist!');
    } else {
      console.error('Error adding reset token columns:', error);
      throw error;
    }
  } finally {
    process.exit(0);
  }
}

addResetTokenColumns();
