const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const PredictionHistory = sequelize.define(
      "PredictionHistory",
      {
            id: {
                  type: DataTypes.INTEGER,
                  primaryKey: true,
                  autoIncrement: true
            },

            user_id: {
                  type: DataTypes.INTEGER
            },

            input_data: {
                  type: DataTypes.TEXT
            },

            prediction_result: {
                  type: DataTypes.TEXT
            },

            created_at: {
                  type: DataTypes.DATE,
                  defaultValue: DataTypes.NOW
            }
      },
      {
            tableName: "prediction_history",
            timestamps: false
      }
);

module.exports = PredictionHistory;
