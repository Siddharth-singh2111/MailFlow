import nodemailer from "nodemailer";

export const mailer = nodemailer.createTransport({
  host: "smtp.gmail.com", // 👈 Explicitly connect to Gmail
  port: 465,              // 👈 Use the Secure SSL Port (Fixes Timeout)
  secure: true,           // 👈 Must be true for port 465
  auth: {
    user: process.env.EMAIL_USER, // Ensure this matches your Render Env Var
    pass: process.env.EMAIL_PASS,
  },
});