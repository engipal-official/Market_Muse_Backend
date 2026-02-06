const { Sequelize } = require("sequelize");
const path = require("path");

// ================= DATABASE CONFIG =================

// SQLite database file path
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../market_muse.db"),
  logging: false
});

// ================= DB CONNECTION TEST =================

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ SQLite Database connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
};

module.exports = {
  sequelize,
  connectDB
};
