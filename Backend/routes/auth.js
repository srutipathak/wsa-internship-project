const express = require("express");
const authController = require("../controllers/authController");
const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.get("/logout", authController.logout);
router.get("/me", authController.protect, authController.getUserProfile);

router.post("/forgotPassword", authController.forgotPassword);
router.patch("/resetPassword/:token", authController.resetPassword);
router.put("/password/update", authController.protect, authController.updatePassword);
router.put("/me/update", authController.protect, authController.updateProfile);

module.exports = router;