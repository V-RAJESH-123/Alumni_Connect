import type { Request, Response } from "express";
import db from "../db/db";

interface AlumniProfile {
  login_id: string;
  name_of_the_alumni: string;
  gender: string;
  course: string;
  branch: string;
  dob: string;
  passed: number;
  address: string;
  state: string;
  country: string;
  zipcode: string;
  phone_no: string;
  mail_id: string;
  designation: string;
  company: string;
  current_location: string;
}

// Generate HTML template for ID card styled like the provided image (no profile photo)
const generateIDCardHTML = (alumni: AlumniProfile): string => {
  const course = alumni.course || "B.Tech";
  const branch = alumni.branch || "-";
  const passed = alumni.passed || "-";
  const mail = alumni.mail_id || "-";
  const name = alumni.name_of_the_alumni || "-";
  const id = alumni.login_id || "-";
  const regNo = `${passed}/${branch}/${String(id).slice(-3)}`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alumni ID Card - ${name}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    body { font-family: 'Inter', sans-serif; background: #edf2f7; }
    .vertical-text { writing-mode: vertical-rl; transform: rotate(180deg); letter-spacing: 1px; }
  </style>
  <script>
    tailwind.config = { theme: { extend: { colors: { cardTop: '#76a7d6', cardBottom: '#5f96cd' } } } }
  </script>
  </head>
<body class="min-h-screen flex items-center justify-center p-6">
  <div class="w-[640px] h-[380px] rounded-xl overflow-hidden shadow-2xl bg-gradient-to-b from-cardTop to-cardBottom relative">
    <div class="w-full px-5 pt-4 pb-2 bg-[#6ea2d4]/30 backdrop-blur-[1px]">
      <div class="text-center">
        <div class="text-[22px] font-extrabold tracking-wide text-[#0b2b4a]">GMR INSTITUTE OF TECHNOLOGY</div>
        <div class="text-[12px] font-semibold tracking-[0.18em] text-[#0b2b4a]/90">ALUMNI ASSOCIATION</div>
      </div>
    </div>

    <div class="absolute left-0 top-0 h-full w-[56px] bg-[#2563eb]">
      <div class="vertical-text text-white font-semibold text-[12px] h-full flex items-center justify-center">MEMBERSHIP INFORMATION</div>
    </div>

    <div class="absolute left-[64px] right-0 top-[74px] bottom-0 px-6">
      <div class="grid grid-cols-12 gap-x-2 text-[13px] text-[#0b2b4a]">
        <div class="col-span-3 font-semibold">NAME</div>
        <div class="col-span-1 text-left">:</div>
        <div class="col-span-8 text-[#06223a]">${name}</div>

        <div class="col-span-3 font-semibold mt-1">ID</div>
        <div class="col-span-1 mt-1">:</div>
        <div class="col-span-8 mt-1">${id}</div>
      </div>

      <div class="mt-2 mb-3 h-[1px] bg-white/40"></div>

      <div class="grid grid-cols-12 gap-x-2 text-[13px] text-[#0b2b4a]">
        <div class="col-span-3 font-semibold">COURSE</div>
        <div class="col-span-1">:</div>
        <div class="col-span-8">${course}</div>

        <div class="col-span-3 font-semibold mt-1">BRANCH</div>
        <div class="col-span-1 mt-1">:</div>
        <div class="col-span-8 mt-1">${branch}</div>

        <div class="col-span-3 font-semibold mt-1">PASSED IN</div>
        <div class="col-span-1 mt-1">:</div>
        <div class="col-span-8 mt-1">${passed}</div>

        <div class="col-span-3 font-semibold mt-1">E-MAIL ID</div>
        <div class="col-span-1 mt-1">:</div>
        <div class="col-span-8 mt-1 truncate">${mail}</div>
      </div>

      <div class="absolute left-0 right-0 bottom-4 px-6">
        <div class="text-[14px] font-extrabold text-[#0b2b4a]">
          <span class="text-[#0b2b4a]">REG. NO</span>
          <span class="mx-1">:</span>
          <span class="text-[#0b2b4a]">${regNo}</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`;
};

// Generate ID card for authenticated alumni
export const generateIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0] as AlumniProfile;

    // Generate HTML content
    const htmlContent = generateIDCardHTML(alumni);

    // Set response headers for HTML download
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename="alumni-id-card-${alumni.login_id}.html"`);
    
    res.send(htmlContent);

  } catch (error) {
    console.error("Error generating ID card:", error);
    res.status(500).json({ message: "Error generating ID card", error });
  }
};

// Generate ID card preview (for viewing in browser)
export const previewIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0] as AlumniProfile;

    // Generate HTML content
    const htmlContent = generateIDCardHTML(alumni);

    // Set response headers for HTML display
    res.setHeader('Content-Type', 'text/html');
    
    res.send(htmlContent);

  } catch (error) {
    console.error("Error generating ID card preview:", error);
    res.status(500).json({ message: "Error generating ID card preview", error });
  }
};

// Get alumni profile data for ID card
export const getAlumniForIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT login_id, name_of_the_alumni, gender, course, branch, dob, passed, address, state, country, zipcode, phone_no, mail_id, designation, company, current_location FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0];

    res.status(200).json({
      message: "Alumni profile retrieved successfully",
      alumni,
      canDownloadIDCard: true
    });

  } catch (error) {
    console.error("Error fetching alumni profile:", error);
    res.status(500).json({ message: "Error fetching alumni profile", error });
  }
};