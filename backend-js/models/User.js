const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define(
      "User",
      {
            id: {
                  type: DataTypes.INTEGER,
                  primaryKey: true,
                  autoIncrement: true
            },

            username: {
                  type: DataTypes.STRING(100),
                  allowNull: false
            },

            email: {
                  type: DataTypes.STRING(255),
                  allowNull: false,
                  unique: true,
                  validate: {
                        isEmail: true
                  }
            },

            mobile: {
                  type: DataTypes.STRING(20),
                  allowNull: false,
                  unique: true
            },

            password: {
                  type: DataTypes.STRING(255),
                  allowNull: false
            },

            is_active: {
                  type: DataTypes.BOOLEAN,
                  defaultValue: false
            },

            is_email_verified: {
                  type: DataTypes.BOOLEAN,
                  defaultValue: false
            },

            is_mobile_verified: {
                  type: DataTypes.BOOLEAN,
                  defaultValue: false
            },

            email_token: {
                  type: DataTypes.STRING(255),
                  allowNull: true
            },

            mobile_otp: {
                  type: DataTypes.STRING(10),
                  allowNull: true
            },

            role: {
                  type: DataTypes.ENUM("USER", "ADMIN"),
                  defaultValue: "USER"
            },

            last_login: {
                  type: DataTypes.DATE,
                  allowNull: true
            }
      },
      {
            tableName: "users",
            timestamps: true,
            createdAt: "created_at",
            updatedAt: false,
            indexes: [
                  { fields: ["email"] },
                  { fields: ["mobile"] }
            ]
      }
);

module.exports = User;
