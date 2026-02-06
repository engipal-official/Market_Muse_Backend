const bcrypt = require("bcryptjs");
const { sequelize } = require("../config/db");
const User = require("../models/User");

(async () => {
  await sequelize.sync();

  const admin = await User.create({
    username: "Admin",
    email: "admin@gmail.com",
    mobile: "9999999999",
    password: await bcrypt.hash("admin123", 10),
    role: "ADMIN",
    is_active: true
  });

  console.log("✅ Admin created:", admin.email);
  process.exit();
})();
