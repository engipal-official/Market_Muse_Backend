const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET_KEY = process.env.JWT_SECRET || "supersecretkey123";

module.exports = async (req, res, next) => {
      try {
            const authHeader = req.headers.authorization;

            // 1️⃣ Header check
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                  return res.status(401).json({ message: "Authorization token missing" });
            }

            // 2️⃣ Extract token
            const token = authHeader.split(" ")[1];

            // 3️⃣ Verify token
            const payload = jwt.verify(token, SECRET_KEY);

            // 4️⃣ Get user
            const user = await User.findOne({
                  where: { email: payload.sub }
            });

            if (!user) {
                  return res.status(401).json({ message: "User not found" });
            }

            // 5️⃣ Attach user & role
            req.user = {
                  id: user.id,
                  email: user.email,
                  role: user.role,
            };

            next();

      } catch (error) {
            return res.status(401).json({
                  message: error.name === "TokenExpiredError"
                        ? "Token expired"
                        : "Invalid token"
            });
      }
};
