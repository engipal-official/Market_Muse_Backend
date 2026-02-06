const Joi = require("joi");

// ================= REGISTER =================
const registerSchema = Joi.object({
      username: Joi.string().min(3).max(100).required(),
      email: Joi.string().email().required(),
      mobile: Joi.string().min(10).max(15).required(),
      password: Joi.string().min(6).required()
});

// ================= LOGIN =================
const loginSchema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().required()
});

// ================= OTP VERIFY =================
const otpVerifySchema = Joi.object({
      email: Joi.string().email().required(),
      otp: Joi.string().min(4).max(6).required()
});

// ================= PREFERENCE =================
const preferenceSchema = Joi.object({
      preference_key: Joi.string().required(),
      preference_value: Joi.string().required()
});

// ================= WATCHLIST =================
const watchListSchema = Joi.object({
      item_id: Joi.string().required(),
      item_type: Joi.string().valid("stock", "crypto", "product").required()
});

// ================= PREDICTION =================
const predictionRequestSchema = Joi.object({
      input_data: Joi.string().required()
});

module.exports = {
      registerSchema,
      loginSchema,
      otpVerifySchema,
      preferenceSchema,
      watchListSchema,
      predictionRequestSchema
};
