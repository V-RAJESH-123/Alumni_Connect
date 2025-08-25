import db from "../db/db";
import bcrypt from "bcrypt";

async function approveRegistration() {
  try {
    console.log("Looking for pending registration requests...");

    // Find the registration request for rajesh@gmail.com
    const [requests] = await db.query(
      "SELECT * FROM alumni_registration_requests WHERE mail_id = ?",
      ["rajesh@gmail.com"]
    );

    if (!requests || requests.length === 0) {
      console.log("❌ No registration request found for rajesh@gmail.com");
      console.log("Let me check all pending requests...");
      
      // Show all pending requests
      const [allRequests] = await db.query("SELECT request_id, name_of_the_alumni, mail_id, jntu_id FROM alumni_registration_requests");
      if (allRequests && allRequests.length > 0) {
        console.log("\n📋 All pending registration requests:");
        allRequests.forEach((req, index) => {
          console.log(`${index + 1}. Name: ${req.name_of_the_alumni}, Email: ${req.mail_id}, JNTU ID: ${req.jntu_id}, Request ID: ${req.request_id}`);
        });
        
        // Auto-approve the first request if it matches our criteria
        const targetRequest = allRequests.find(req => req.mail_id === "rajesh@gmail.com" || req.mail_id.includes("rajesh"));
        if (targetRequest) {
          console.log(`\n✅ Found matching request: ${targetRequest.name_of_the_alumni} (${targetRequest.mail_id})`);
          await approveRequest(targetRequest);
          return;
        }
      } else {
        console.log("No pending registration requests found.");
      }
      process.exit(1);
    }

    const registrationRequest = requests[0];
    console.log(`✅ Found registration request for: ${registrationRequest.name_of_the_alumni} (${registrationRequest.mail_id})`);
    
    await approveRequest(registrationRequest);

  } catch (error) {
    console.error("❌ Error approving registration:", error);
    process.exit(1);
  }
}

async function approveRequest(alumni_registration_request) {
  try {
    console.log("\n🔄 Approving registration request...");

    const plainPassword = alumni_registration_request.password;
    const hashedPass = await bcrypt.hash(plainPassword, 10);

    // Format dob to 'YYYY-MM-DD'
    const formattedDob = alumni_registration_request.dob
      ? new Date(alumni_registration_request.dob).toISOString().slice(0, 10)
      : null;

    // Insert into alumnidetails
    const insertAlumniQuery = `
      INSERT INTO alumnidetails (
        login_id, name_of_the_alumni, gender, dob, course, branch, passed, 
        address, state, country, zipcode, phone_no, mail_id, parent_number, 
        designation, company, dept, dor, current_location
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await db.query(insertAlumniQuery, [
      alumni_registration_request.jntu_id, // login_id
      alumni_registration_request.name_of_the_alumni, // name_of_the_alumni
      alumni_registration_request.gender, // gender
      formattedDob, // dob, formatted as 'YYYY-MM-DD'
      alumni_registration_request.course, // course
      alumni_registration_request.branch, // branch
      alumni_registration_request.passed, // passed
      alumni_registration_request.address, // address
      alumni_registration_request.state, // state
      alumni_registration_request.country, // country
      alumni_registration_request.zipcode, // zipcode
      alumni_registration_request.phone_no, // phone_no
      alumni_registration_request.mail_id, // mail_id
      alumni_registration_request.parent_number, // parent_number
      alumni_registration_request.designation, // designation
      alumni_registration_request.company, // company
      alumni_registration_request.dept, // dept
      alumni_registration_request.dor, // dor
      alumni_registration_request.current_location, // current_location
    ]);

    console.log("✅ Added to alumnidetails table!");

    // Insert into login table
    const insertLoginQuery = `
      INSERT INTO login (
        alumni_id, user_id, username, password_hash, last_login
      ) VALUES (?, ?, ?, ?, NOW())
    `;

    await db.query(insertLoginQuery, [
      alumni_registration_request.jntu_id, // alumni_id
      alumni_registration_request.jntu_id, // user_id
      alumni_registration_request.mail_id, // username
      hashedPass, // password_hash
    ]);

    console.log("✅ Added to login table!");

    // Delete the registration request
    await db.query(
      "DELETE FROM alumni_registration_requests WHERE request_id = ?",
      [alumni_registration_request.request_id]
    );

    console.log("✅ Registration request approved and removed from pending list!");

    console.log("\n🎉 Alumni registration approved successfully!");
    console.log("\n🔑 Alumni Login Credentials:");
    console.log(`Email: ${alumni_registration_request.mail_id}`);
    console.log(`JNTU ID: ${alumni_registration_request.jntu_id}`);
    console.log(`Note: Password was set during registration`);
    console.log("\nYou can now login at: http://localhost:5173/Login");
    console.log("You can login with either email or JNTU ID!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error in approval process:", error);
    process.exit(1);
  }
}

approveRegistration();
