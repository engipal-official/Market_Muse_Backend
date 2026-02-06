require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { connectDB, sequelize } = require("./config/db");

// 🔥 Load all models (important for sequelize.sync)
require("./models/User");
// future:
// require("./models/LoginHistory");
// require("./models/WatchList");
// require("./models/UserPreference");
// require("./models/PredictionHistory");

// Routes
const authRoutes = require("./routes/auth.Routes");

const app = express();

const adminRoutes = require("./routes/admin.routes");

app.use("/api/admin", adminRoutes);


// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
app.get("/", (req, res) => {
  res.send("Market Muse Backend Running 🚀");
});

app.use("/api/auth", authRoutes);

// ================= SERVER & DB INIT =================
(async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });
    console.log("✅ Database synced");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error);
  }
})();
