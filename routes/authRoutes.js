const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getProtectedData } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const bruteForce = require("../middleware/bruteForce")();

// Register
router.post("/register", registerUser);

// Login + bruteForce check
router.post("/login", bruteForce, loginUser);

// Protected
router.get("/protected", authMiddleware, getProtectedData);

module.exports = router;
