const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const WatchList = sequelize.define(
      "WatchList",
      {
            id: {
                  type: DataTypes.INTEGER,
                  primaryKey: true,
                  autoIncrement: true
            },

            user_id: {
                  type: DataTypes.INTEGER
            },

            item_id: {
                  type: DataTypes.STRING(100)
            },

            item_type: {
                  type: DataTypes.STRING(50)
            }
      },
      {
            tableName: "watchlist",
            timestamps: false
      }
);

module.exports = WatchList;
