const express = require("express");
const { registerUserController, loginUserController, logoutUserController, getMeUserController } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

// This is JS Comment string - for documentation
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post("/register", registerUserController)

/**
 * @route POST /api/auth/login
 * @description Login user
 * @access Public
 */
router.post("/login", loginUserController)

/**
 * @route GET /api/auth/logout
 * @description clear cookie
 * @access Public
 */
router.get("/logout", logoutUserController)

/**
 * @route GET /api/auth/get-me
 * @description Get current user
 * @access Private
 */
router.get("/get-me", authMiddleware, getMeUserController)

module.exports = router;
