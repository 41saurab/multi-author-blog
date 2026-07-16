import httpResponseMessage from "../../constants/http-response-message.js";
import { postSvc } from "./post-service.js";

class postegoryController {
	createPost = async (req, res, next) => {
		try {
			const coverImageFile = req.files?.coverImage?.[0] || null;
			const contentImageFiles = req.files?.contentImages || [];

			const post = await postSvc.createPost(req.body, req.loggedInUser._id, coverImageFile, contentImageFiles);

			res.status(201).json({
				status: httpResponseMessage.post.createSuccess,
				message: "Post created successfully",
				data: post,
			});
		} catch (exception) {
			next(exception);
		}
	};

	getCategories = async (req, res, next) => {
		try {
			const postegories = await postSvc.getCategories();
			res.json({
				status: httpResponseMessage.postegory.listSuccess,
				message: "Categories fetched successfully",
				data: postegories,
			});
		} catch (exception) {
			next(exception);
		}
	};

	getPostById = async (req, res, next) => {
		try {
			const { id } = req.params;
			const postegory = await postSvc.getPostById(id);

			res.json({
				status: httpResponseMessage.postegory.fetchSuccess,
				message: "Post fetched successfully",
				data: postegory,
			});
		} catch (exception) {
			next(exception);
		}
	};

	getPostBySlug = async (req, res, next) => {
		try {
			const { slug } = req.params;
			const postegory = await postSvc.getPostBySlug(slug);
			res.json({
				status: httpResponseMessage.postegory.fetchSuccess,
				message: "Post fetched successfully",
				data: postegory,
			});
		} catch (exception) {
			next(exception);
		}
	};

	updatePost = async (req, res, next) => {
		try {
			const { id } = req.params;
			const updatedPost = await postSvc.updatePost(id, req.body, req.loggedInUser._id);
			res.json({
				status: httpResponseMessage.postegory.updateSuccess,
				message: "Post updated successfully",
				data: updatedPost,
			});
		} catch (exception) {
			next(exception);
		}
	};

	deletePost = async (req, res, next) => {
		try {
			const { id } = req.params;
			const deletedPost = await postSvc.deletePost(id, req.loggedInUser._id);
			res.json({
				status: httpResponseMessage.postegory.deleteSuccess,
				message: "Post deleted successfully",
				data: deletedPost,
			});
		} catch (exception) {
			next(exception);
		}
	};
}

export const postCtrl = new postegoryController();
