import express from "express";
import { checkLogin } from "../../middlewares/auth-middleware.js";
import { checkPermission } from "../../middlewares/rbac-middleware.js";
import { postCtrl } from "./post-controller.js";
import { bodyValidator } from "../../middlewares/request-validator-middleware.js";
import { createPostDTO, updatePostDTO } from "./post-request.js";
import uploadFile from "../../middlewares/file-upload-middleware.js";

const postRouter = express.Router();

postRouter.post(
	"/",
	checkLogin,
	uploadFile("image", 5).fields([
		{ name: "coverImage", maxCount: 1 },
		{ name: "contentImages", maxCount: 10 },
	]),
	bodyValidator(createPostDTO),
	postCtrl.createPost,
);
postRouter.get("/", postCtrl.getCategories);
postRouter.get("/:id", postCtrl.getPostById);
postRouter.get("/:slug", postCtrl.getPostBySlug);
postRouter.put("/:id", checkLogin, checkPermission(["admin"]), bodyValidator(updatePostDTO), postCtrl.updatePost);
postRouter.delete("/:id", checkLogin, checkPermission(["admin"]), postCtrl.deletePost);

export default postRouter;
