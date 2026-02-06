const nodemailer = require("nodemailer");
const crypto = require("crypto");

require("dotenv").config();

// ================= ENV =================
const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = process.env.SMTP_PORT || 587;
const SMTP_USERNAME = process.env.SMTP_USERNAME;
const SMTP_PASSWORD = process.env.SMTP_PASSWORD;
const FROM_EMAIL = process.env.FROM_EMAIL;

// ================= EMAIL TRANSPORT =================
const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: false, // TLS
      auth: {
            user: SMTP_USERNAME,
            pass: SMTP_PASSWORD
      }
});

// ================= SEND EMAIL =================
const sendEmail = async (to, subject, html) => {
      if (!SMTP_USERNAME || !SMTP_PASSWORD) {
            throw new Error("SMTP credentials not configured");
      }

      await transporter.sendMail({
            from: FROM_EMAIL,
            to,
            subject,
            html
      });
};

// ================= OTP GENERATOR =================
const generateOTP = (length = 6) => {
      const digits = "0123456789";
      let otp = "";

      for (let i = 0; i < length; i++) {
            otp += digits[crypto.randomInt(0, digits.length)];
      }

      return otp;
};

module.exports = {
      sendEmail,
      generateOTP
};
