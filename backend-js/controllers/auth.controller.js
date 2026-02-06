const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const {
      registerSchema,
      loginSchema
} = require("../schemas/auth.schema");

const {
      messageResponse,
      tokenResponse,
      userResponse
} = require("../responses/auth.response");

const SECRET_KEY = process.env.JWT_SECRET || "supersecretkey123";

// ================= REGISTER =================
exports.register = async (req, res) => {
      try {
            // 🔎 Validation
            const { error } = registerSchema.validate(req.body);
            if (error) {
                  return res.status(400).json(messageResponse(error.details[0].message));
            }

            const { username, email, mobile, password } = req.body;

            // 🔁 Check existing user
            const exists = await User.findOne({
                  where: { email }
            });
            if (exists) {
                  return res.status(409).json(
                        messageResponse("Email already registered")
                  );
            }

            // 🔐 Hash password
            const hashed = await bcrypt.hash(password, 10);

            // 🧑 Create user
            const { sendEmail, generateOTP } = require("../utils/mail.util");

// inside register()
const otp = generateOTP();

await User.create({
  username,
  email,
  mobile,
  password: hashed,
  email_token: otp,
  is_email_verified: false
});

// 📧 Send OTP email
await sendEmail(
  email,
  "Verify your email - Market Muse",
  `
    <h2>Email Verification</h2>
    <p>Your OTP is:</p>
    <h3>${otp}</h3>
    <p>This OTP will expire soon.</p>
  `
);


            return res.status(201).json(
                  messageResponse("User registered successfully")
            );

      } catch (err) {
            console.error(err);
            return res.status(500).json(
                  messageResponse("Internal server error")
            );
      }
};

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json(
        messageResponse(error.details[0].message)
      );
    }

    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json(
        messageResponse("Invalid credentials")
      );
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json(
        messageResponse("Invalid credentials")
      );
    }

    // 🔴 NEW: block inactive users
    if (!user.is_active) {
      return res.status(403).json(
        messageResponse("Account is inactive. Contact admin.")
      );
    }

    // 🔑 JWT with role
    const token = jwt.sign(
      {
        sub: user.email,
        role: user.role
      },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    user.last_login = new Date();
    await user.save();

    return res.json(
      tokenResponse(token)
    );

  } catch (err) {
    console.error(err);
    return res.status(500).json(
      messageResponse("Internal server error")
    );
  }
};

// ================= VERIFY EMAIL OTP =================
exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json(
        messageResponse("User not found")
      );
    }

    if (user.is_email_verified) {
      return res.json(
        messageResponse("Email already verified")
      );
    }

    if (user.email_token !== otp) {
      return res.status(400).json(
        messageResponse("Invalid OTP")
      );
    }

    user.is_email_verified = true;
    user.email_token = null;
    user.is_active = true;

    await user.save();

    return res.json(
      messageResponse("Email verified successfully")
    );

  } catch (err) {
    console.error(err);
    return res.status(500).json(
      messageResponse("Email verification failed")
    );
  }
};

//const User = require("../models/User");
//const { messageResponse } = require("../responses/auth.response");

// ================= VERIFY EMAIL =================
exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.mobile_otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.is_email_verified = true;
    user.mobile_otp = null;
    await user.save();

    return res.json({ message: "Email verified successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
