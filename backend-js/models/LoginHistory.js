const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const LoginHistory = sequelize.define(
      "LoginHistory",
      {
            id: {
                  type: DataTypes.INTEGER,
                  primaryKey: true,
                  autoIncrement: true
            },

            user_id: {
                  type: DataTypes.INTEGER,
                  allowNull: false
            },

            email: {
                  type: DataTypes.STRING(255)
            },

            ip_address: {
                  type: DataTypes.STRING(50)
            },

            user_agent: {
                  type: DataTypes.STRING(255)
            },

            login_time: {
                  type: DataTypes.DATE,
                  defaultValue: DataTypes.NOW
            }
      },
      {
            tableName: "login_history",
            timestamps: false
      }
);

module.exports = LoginHistory;
