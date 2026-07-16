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
postRouter.get("/me/all", checkLogin, postCtrl.getMyPosts);
postRouter.get("/:postId", checkLogin, postCtrl.getPostById);
postRouter.get("/:slug", checkLogin, postCtrl.getPostBySlug);
postRouter.put(
	"/:postId",
	checkLogin,
	uploadFile("image", 5).fields([
		{ name: "coverImage", maxCount: 1 },
		{ name: "contentImages", maxCount: 10 },
	]),
	bodyValidator(updatePostDTO),
	postCtrl.updatePost,
);
postRouter.delete("/:postId", checkLogin, postCtrl.deletePost);

export default postRouter;
