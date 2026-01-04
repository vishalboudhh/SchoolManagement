import express from "express";
import { login, register, verifyOtp } from "../../controllers/app/auth.controller.js";

const router = express.Router();

router.post("/register",register);
router.post("/verify",verifyOtp);
router.post("/login",login);

export default router;