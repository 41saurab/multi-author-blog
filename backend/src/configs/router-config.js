import express from "express";
import authRouter from "../modules/auth/auth-router.js";
import catRouter from "../modules/category/cat-router.js";
import postRouter from "../modules/post/post-router.js";
import commentRouter from "../modules/comment/comment-router.js";
import likeRouter from "../modules/like/like-router.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/category", catRouter);
router.use("/posts", postRouter);
router.use("/comment", commentRouter);
router.use("/like", likeRouter);

export default router;
