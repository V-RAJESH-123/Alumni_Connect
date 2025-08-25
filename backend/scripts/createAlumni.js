import db from "../db/db";
import bcrypt from "bcrypt";

async function createAlumni() {
  try {
    // Alumni data based on your registration request
    const alumniData = {
      jntu_id: "22341A1292", // This will be used as login_id and alumni_id
      name: "Rajesh Kumar",
      email: "rajesh@gmail.com", 
      password: "Rajesh#9",
      gender: "male",
      dob: "2000-01-15",
      course: "B.Tech",
      branch: "CSE",
      passed: "2024",
      address: "Vizag, Andhra Pradesh, India",
      state: "Andhra Pradesh",
      country: "India",
      zipcode: "530001",
      phone_no: "8341887555",
      parent_number: "9347425851",
      company: "Tech Corp",
      designation: "Software Engineer",
      dept: "IT"
    };

    console.log("Creating alumni user...");
    console.log("Email:", alumniData.email);
    console.log("Password:", alumniData.password);
    console.log("JNTU ID:", alumniData.jntu_id);

    // Hash the password
    const hashedPassword = await bcrypt.hash(alumniData.password, 10);

    // Check if alumni already exists in login table
    const [existingLogin] = await db.query(
      "SELECT * FROM login WHERE username = ? OR alumni_id = ?",
      [alumniData.email, alumniData.jntu_id]
    );

    if (existingLogin && existingLogin.length > 0) {
      console.log("⚠️  Alumni already exists in login table. Updating password...");
      
      // Update existing login
      await db.query(
        "UPDATE login SET password_hash = ? WHERE username = ?",
        [hashedPassword, alumniData.email]
      );
      console.log("✅ Login password updated!");
    } else {
      // Insert into login table
      await db.query(
        "INSERT INTO login (alumni_id, user_id, username, password_hash, last_login) VALUES (?, ?, ?, ?, NOW())",
        [alumniData.jntu_id, alumniData.jntu_id, alumniData.email, hashedPassword]
      );
      console.log("✅ Added to login table!");
    }

    // Check if alumni already exists in alumnidetails table
    const [existingAlumni] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ? OR mail_id = ?",
      [alumniData.jntu_id, alumniData.email]
    );

    if (existingAlumni && existingAlumni.length > 0) {
      console.log("⚠️  Alumni already exists in alumnidetails table. Updating details...");
      
      // Update existing alumni details
      await db.query(
        `UPDATE alumnidetails SET 
         name_of_the_alumni = ?, gender = ?, dob = ?, course = ?, branch = ?, passed = ?,
         address = ?, state = ?, country = ?, zipcode = ?, phone_no = ?, mail_id = ?,
         parent_number = ?, company = ?, designation = ?, dept = ?
         WHERE login_id = ?`,
        [
          alumniData.name, alumniData.gender, alumniData.dob, alumniData.course, 
          alumniData.branch, alumniData.passed, alumniData.address, alumniData.state,
          alumniData.country, alumniData.zipcode, alumniData.phone_no, alumniData.email,
          alumniData.parent_number, alumniData.company, alumniData.designation, 
          alumniData.dept, alumniData.jntu_id
        ]
      );
      console.log("✅ Alumni details updated!");
    } else {
      // Insert into alumnidetails table
      await db.query(
        `INSERT INTO alumnidetails (
          login_id, name_of_the_alumni, gender, dob, course, branch, passed, 
          address, state, country, zipcode, phone_no, mail_id, parent_number, 
          company, designation, dept, dor, current_location
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          alumniData.jntu_id, // login_id
          alumniData.name, // name_of_the_alumni
          alumniData.gender, // gender
          alumniData.dob, // dob
          alumniData.course, // course
          alumniData.branch, // branch
          alumniData.passed, // passed
          alumniData.address, // address
          alumniData.state, // state
          alumniData.country, // country
          alumniData.zipcode, // zipcode
          alumniData.phone_no, // phone_no
          alumniData.email, // mail_id
          alumniData.parent_number, // parent_number
          alumniData.company, // company
          alumniData.designation, // designation
          alumniData.dept, // dept
          "2024-06-01", // dor (date of registration)
          "Vizag" // current_location
        ]
      );
      console.log("✅ Added to alumnidetails table!");
    }

    console.log("\n🎉 Alumni user created/updated successfully!");
    console.log("\n🔑 Alumni Login Credentials:");
    console.log("Email: rajesh@gmail.com");
    console.log("Password: Rajesh#9");
    console.log("JNTU ID: 22341A1292");
    console.log("\nYou can now login at: http://localhost:5173/Login");
    console.log("You can login with either email or JNTU ID!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating alumni:", error);
    process.exit(1);
  }
}

createAlumni();
