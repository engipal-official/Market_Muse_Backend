// ================= MESSAGE RESPONSE =================
const messageResponse = (message) => ({
      message
});

// ================= TOKEN RESPONSE =================
const tokenResponse = (token) => ({
      access_token: token,
      token_type: "bearer"
});

// ================= USER RESPONSE =================
const userResponse = (user) => ({
      id: user.id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      is_active: user.is_active,
      is_email_verified: user.is_email_verified,
      is_mobile_verified: user.is_mobile_verified,
      created_at: user.created_at,
      last_login: user.last_login
});

module.exports = {
      messageResponse,
      tokenResponse,
      userResponse
};
