import express from "express";
import authRouter from "../modules/auth/auth-router.js";
import catRouter from "../modules/category/cat-router.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/category", catRouter);

export default router;
