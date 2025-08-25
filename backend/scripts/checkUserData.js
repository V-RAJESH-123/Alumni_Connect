import db from "../db/db.js";

async function checkUserData() {
  try {
    console.log("🔍 Checking user data for Saikiran...");
    
    // Check alumni_registration_requests table
    console.log("\n1. Checking alumni_registration_requests table:");
    const [regRequests] = await db.query(
      "SELECT request_id, name_of_the_alumni, mail_id, jntu_id, password FROM alumni_registration_requests WHERE jntu_id = ? OR mail_id = ?",
      ["22341A1292", "Saipotnuru257@gmail.com"]
    );
    
    if (regRequests && regRequests.length > 0) {
      console.log("✅ Found in registration requests:");
      regRequests.forEach(req => {
        console.log(`   Name: ${req.name_of_the_alumni}`);
        console.log(`   Email: ${req.mail_id}`);
        console.log(`   JNTU ID: ${req.jntu_id}`);
        console.log(`   Password: ${req.password} (${req.password.startsWith('$') ? 'HASHED' : 'PLAIN TEXT'})`);
      });
    } else {
      console.log("❌ Not found in registration requests");
    }

    // Check login table
    console.log("\n2. Checking login table:");
    const [loginData] = await db.query(
      "SELECT alumni_id, username, password_hash FROM login WHERE alumni_id = ? OR username = ?",
      ["22341A1292", "Saipotnuru257@gmail.com"]
    );
    
    if (loginData && loginData.length > 0) {
      console.log("✅ Found in login table:");
      loginData.forEach(login => {
        console.log(`   Alumni ID: ${login.alumni_id}`);
        console.log(`   Username: ${login.username}`);
        console.log(`   Password Hash: ${login.password_hash.substring(0, 20)}... (${login.password_hash.startsWith('$') ? 'PROPERLY HASHED' : 'NOT HASHED'})`);
      });
    } else {
      console.log("❌ Not found in login table - THIS IS WHY LOGIN FAILS!");
    }

    // Check alumnidetails table
    console.log("\n3. Checking alumnidetails table:");
    const [alumniDetails] = await db.query(
      "SELECT login_id, name_of_the_alumni, mail_id FROM alumnidetails WHERE login_id = ? OR mail_id = ?",
      ["22341A1292", "Saipotnuru257@gmail.com"]
    );
    
    if (alumniDetails && alumniDetails.length > 0) {
      console.log("✅ Found in alumnidetails:");
      alumniDetails.forEach(alumni => {
        console.log(`   Login ID: ${alumni.login_id}`);
        console.log(`   Name: ${alumni.name_of_the_alumni}`);
        console.log(`   Email: ${alumni.mail_id}`);
      });
    } else {
      console.log("❌ Not found in alumnidetails");
    }

    console.log("\n📊 Summary:");
    console.log("For login to work, user must exist in BOTH 'login' and 'alumnidetails' tables");
    
    await db.end();
    process.exit(0);
    
  } catch (error) {
    console.error("❌ Error checking user data:", error);
    process.exit(1);
  }
}

checkUserData();
