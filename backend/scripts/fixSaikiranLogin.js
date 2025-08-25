import db from "../db/db.js";
import bcrypt from "bcrypt";

async function fixSaikiranLogin() {
  try {
    console.log("🔧 Fixing Saikiran's login credentials...");
    
    const userData = {
      jntu_id: "22341A1292",
      name: "potnuru saikiran", 
      email: "Saipotnuru257@gmail.com",
      password: "Sai@123",
      gender: "male",
      dob: "2005-04-24",
      course: "b.tech",
      branch: "others",
      passed: 2026,
      address: "Andhra Pradesh, india",
      state: "Andhra Pradesh", 
      country: "india",
      zipcode: "532127"
    };

    // Hash the password
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    console.log("✅ Password hashed successfully");

    // Check if already exists in login table
    const [existingLogin] = await db.query(
      "SELECT * FROM login WHERE alumni_id = ? OR username = ?",
      [userData.jntu_id, userData.email]
    );

    if (existingLogin && existingLogin.length > 0) {
      console.log("⚠️ User already exists in login table, updating password...");
      await db.query(
        "UPDATE login SET password_hash = ?, last_login = NOW() WHERE alumni_id = ?",
        [hashedPassword, userData.jntu_id]
      );
    } else {
      console.log("➕ Creating new login entry...");
      await db.query(
        "INSERT INTO login (alumni_id, user_id, username, password_hash, last_login) VALUES (?, ?, ?, ?, NOW())",
        [userData.jntu_id, userData.jntu_id, userData.email, hashedPassword]
      );
    }

    // Check if already exists in alumnidetails table
    const [existingAlumni] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ?",
      [userData.jntu_id]
    );

    if (existingAlumni && existingAlumni.length > 0) {
      console.log("⚠️ User already exists in alumnidetails table, updating...");
      await db.query(
        "UPDATE alumnidetails SET name_of_the_alumni = ?, mail_id = ?, gender = ?, dob = ?, course = ?, branch = ?, passed = ?, address = ?, state = ?, country = ?, zipcode = ? WHERE login_id = ?",
        [userData.name, userData.email, userData.gender, userData.dob, userData.course, userData.branch, userData.passed, userData.address, userData.state, userData.country, userData.zipcode, userData.jntu_id]
      );
    } else {
      console.log("➕ Creating new alumnidetails entry...");
      await db.query(
        "INSERT INTO alumnidetails (login_id, name_of_the_alumni, gender, dob, course, branch, passed, address, state, country, zipcode, phone_no, mail_id, parent_number, designation, company, dept, dor, current_location) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [userData.jntu_id, userData.name, userData.gender, userData.dob, userData.course, userData.branch, userData.passed, userData.address, userData.state, userData.country, userData.zipcode, null, userData.email, null, null, null, null, null, null]
      );
    }

    console.log("\n🎉 Saikiran's login credentials fixed successfully!");
    console.log("\n🔑 Login Credentials:");
    console.log(`Email: ${userData.email}`);
    console.log(`JNTU ID: ${userData.jntu_id}`);
    console.log(`Password: ${userData.password}`);
    console.log("\n✅ You can now login with either email or JNTU ID!");
    console.log("🌐 Login at: http://localhost:5173/Login");

    await db.end();
    process.exit(0);
    
  } catch (error) {
    console.error("❌ Error fixing login:", error);
    process.exit(1);
  }
}

fixSaikiranLogin();
