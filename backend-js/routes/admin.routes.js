const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const adminController = require("../controllers/adminController");

const router = express.Router();

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getAllUsers
);

router.patch(
  "/block/:userId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.blockUser
);

router.get(
  "/dashboard/stats",
  authMiddleware,
  roleMiddleware("ADMIN"),
  adminController.getDashboardStats
);

module.exports = router;
