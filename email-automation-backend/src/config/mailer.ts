import nodemailer from "nodemailer";

export const mailer = nodemailer.createTransport({
  host: "smtp.googlemail.com", // 👈 Alternate hostname (sometimes bypasses blocks)
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
  },
  tls: {
    ciphers: "SSLv3",
    rejectUnauthorized: false,
  },
  family: 4, // Forces IPv4
  
  // 👇 CRITICAL: Increase limits for slow free-tier connections
  connectionTimeout: 60000, // Wait 60 seconds (default is too short)
  greetingTimeout: 30000,   // Wait 30s for the server to say "Hello"
  socketTimeout: 60000,     // Keep the socket open longer
  
  // 👇 DEBUG MODE: This will print the exact SMTP conversation to your logs
  logger: true,
  debug: true
} as any);