import type { text } from "body-parser";
import nodemailer from "nodemailer";

interface EmailOptions {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendEmail(options: EmailOptions): Promise<any> {
  console.log(options, process.env.MAIL, process.env.PASSWORD);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false, // Set to true if using TLS
    auth: {
      user: "kotlapramodhini@gmail.com",
      pass: "iyghtoaylewtixag",
    },
  });
  console.log(transporter, "this is transporter");

  const mailOptions = {
    from: "kotlapramodhini@gmail.com", //from email to be sent to the alumni
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: options.html,
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully", result);
    return result;
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}
