const { sequelize } = require("../config/db");

const User = require("./User");
const LoginHistory = require("./LoginHistory");
const UserPreference = require("./UserPreference");
const WatchList = require("./WatchList");
const PredictionHistory = require("./PredictionHistory");

// ================= RELATIONSHIPS =================

// User ↔ LoginHistory
User.hasMany(LoginHistory, { foreignKey: "user_id", onDelete: "CASCADE" });
LoginHistory.belongsTo(User, { foreignKey: "user_id" });

// User ↔ UserPreference
User.hasMany(UserPreference, { foreignKey: "user_id", onDelete: "CASCADE" });
UserPreference.belongsTo(User, { foreignKey: "user_id" });

// User ↔ WatchList
User.hasMany(WatchList, { foreignKey: "user_id", onDelete: "CASCADE" });
WatchList.belongsTo(User, { foreignKey: "user_id" });

// User ↔ PredictionHistory
User.hasMany(PredictionHistory, { foreignKey: "user_id", onDelete: "CASCADE" });
PredictionHistory.belongsTo(User, { foreignKey: "user_id" });

module.exports = {
      sequelize,
      User,
      LoginHistory,
      UserPreference,
      WatchList,
      PredictionHistory
};
