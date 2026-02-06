const User = require("../models/User");

exports.getAllUsers = async (req, res) => {
  const users = await User.findAll({
    attributes: { exclude: ["password"] }
  });

  res.json(users);
};

exports.blockUser = async (req, res) => {
  const { userId } = req.params;

  await User.update(
    { is_active: false },
    { where: { id: userId } }
  );

  res.json({ message: "User blocked" });
};

const { Op } = require("sequelize");
//const User = require("../models/User");

// ================= DASHBOARD STATS =================
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();

    const activeUsers = await User.count({
      where: { is_active: true }
    });

    const blockedUsers = await User.count({
      where: { is_active: false }
    });

    const adminUsers = await User.count({
      where: { role: "ADMIN" }
    });

    // New users in last 7 days
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);

    const newUsers = await User.count({
      where: {
        created_at: {
          [Op.gte]: last7Days
        }
      }
    });

    return res.json({
      total_users: totalUsers,
      active_users: activeUsers,
      blocked_users: blockedUsers,
      admin_users: adminUsers,
      new_users_last_7_days: newUsers
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to load dashboard stats"
    });
  }
};
