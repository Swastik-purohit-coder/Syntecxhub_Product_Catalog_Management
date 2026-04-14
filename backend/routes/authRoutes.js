import express from "express";
import {
	forgotPassword,
	login,
	me,
	register,
	resetPassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import {
	validateForgotPassword,
	validateLogin,
	validateRegister,
	validateResetPassword,
} from "../middleware/validate.js";

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.post("/forgot-password", validateForgotPassword, forgotPassword);
router.post("/reset-password/:token", validateResetPassword, resetPassword);
router.get("/me", protect, me);

export default router;
