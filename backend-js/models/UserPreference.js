const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const UserPreference = sequelize.define(
      "UserPreference",
      {
            id: {
                  type: DataTypes.INTEGER,
                  primaryKey: true,
                  autoIncrement: true
            },

            user_id: {
                  type: DataTypes.INTEGER
            },

            preference_key: {
                  type: DataTypes.STRING(100)
            },

            preference_value: {
                  type: DataTypes.STRING(255)
            }
      },
      {
            tableName: "user_preferences",
            timestamps: false
      }
);

module.exports = UserPreference;
