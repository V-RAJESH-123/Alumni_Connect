import db from "../db/db";
import bcrypt from "bcrypt";

async function createAdmin() {
  try {
    // Admin credentials
    const adminData = {
      username: "admin",
      password: "Admin@123",
      email: "admin@gmrit.edu.in",
      admin_id: "ADMIN001"
    };

    console.log("Creating admin user...");
    console.log("Username:", adminData.username);
    console.log("Password:", adminData.password);
    console.log("Email:", adminData.email);

    // Hash the password
    const hashedPassword = await bcrypt.hash(adminData.password, 10);

    // Check if admin already exists
    const [existingAdmin] = await db.query(
      "SELECT * FROM admin WHERE username = ? OR admin_id = ?",
      [adminData.username, adminData.admin_id]
    );

    if (existingAdmin && existingAdmin.length > 0) {
      console.log("❌ Admin user already exists!");
      console.log("Existing admin:", existingAdmin[0].username);
      
      // Update the existing admin's password
      await db.query(
        "UPDATE admin SET password_hash = ? WHERE username = ?",
        [hashedPassword, adminData.username]
      );
      console.log("✅ Admin password updated successfully!");
    } else {
      // Insert new admin
      await db.query(
        "INSERT INTO admin (username, password_hash, email, admin_id) VALUES (?, ?, ?, ?)",
        [adminData.username, hashedPassword, adminData.email, adminData.admin_id]
      );
      console.log("✅ New admin user created successfully!");
    }

    console.log("\n🔑 Admin Login Credentials:");
    console.log("Username: admin");
    console.log("Password: Admin@123");
    console.log("\nYou can now login at: http://localhost:5173/Admin/login");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin();
