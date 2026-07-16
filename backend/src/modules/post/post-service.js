import httpResponseCode from "../../constants/http-response-code.js";
import httpResponseMessage from "../../constants/http-response-message.js";
import FileUploadService from "../../services/cloudinary-service.js";
import { categoryModel } from "../category/cat-model.js";
import { postModel } from "./post-model.js";
import slugify from "slugify";

class postService {
	generateUniqueSlug = async (title) => {
		const baseSlug = slugify(title, { lower: true, strict: true });
		let slug = baseSlug;
		let counter = 1;

		while (await postModel.findOne({ slug })) {
			slug = `${baseSlug}-${counter}`;
			counter++;
		}

		return slug;
	};

	createPost = async (data, authorId, coverImageFile, contentImageFiles) => {
		try {
			const category = await categoryModel.findById(data.category);
			if (!category) {
				throw {
					statusCode: httpResponseCode.BAD_REQUEST,
					status: httpResponseMessage.validationFailed,
					message: "Selected category does not exist.",
				};
			}

			const slug = await this.generateUniqueSlug(data.title);
			const status = data.status || "draft";

			const coverImage = coverImageFile ? await FileUploadService.uploadFile(coverImageFile.path, "uploads") : null;
			const images = await Promise.all((contentImageFiles || []).map((file) => FileUploadService.uploadFile(file.path, "uploads")));

			const post = await postModel.create({
				title: data.title,
				slug,
				desc: data.desc || null,
				content: data.content,
				category: data.category,
				author: authorId,
				coverImage,
				images,
				status,
				publishedAt: status === "published" ? new Date() : null,
			});

			await categoryModel.findByIdAndUpdate(data.category, { $inc: { postCount: 1 } });

			return post;
		} catch (exception) {
			throw exception;
		}
	};

	getPosts = async ({ limit = 10, skip = 0, filter = {} }) => {
		try {
			const data = await postModel.find(filter).limit(limit).skip(skip).sort({ createdAt: -1 });
			return data;
		} catch (exception) {
			throw exception;
		}
	};

	countPosts = async (filter) => {
		try {
			const totalCount = await postModel.countDocuments(filter);
			return totalCount;
		} catch (exception) {
			throw exception;
		}
	};

	getSinglePostById = async (postId) => {
		try {
			const data = await postModel.findById(postId);

			if (!data) {
				throw {
					status: httpResponseMessage.notFound,
					message: "Post not found",
					statusCode: httpResponseCode.NOT_FOUND,
				};
			}

			return data;
		} catch (exception) {
			throw exception;
		}
	};

	transformUpdatePost = async (req, oldValue) => {
		try {
			const data = req.body;

			const coverImageFile = req.files?.coverImage?.[0];
			const contentImageFiles = req.files?.contentImages || [];

			let coverImage = oldValue.coverImage;
			if (coverImageFile) {
				coverImage = `/uploads/${coverImageFile.filename}`;
			}

			let images = [...oldValue.images];

			let removeImages = [];

			if (data.removeImages) {
				removeImages = Array.isArray(data.removeImages) ? data.removeImages : [data.removeImages];
			}

			if (contentImageFiles.length) {
				const uploadedImages = contentImageFiles.map((file) => `/uploads/${file.filename}`);

				images.push(...uploadedImages);
			}

			let slug = oldValue.slug;

			if (data.title && data.title !== oldValue.title) {
				slug = await this.generateUniqueSlug(data.title);
			}

			let publishedAt = oldValue.publishedAt;

			if (data.status) {
				if (data.status === "published" && !oldValue.publishedAt) {
					publishedAt = new Date();
				}

				if (data.status !== "published") {
					publishedAt = null;
				}
			}

			return {
				title: data.title ?? oldValue.title,
				slug,
				desc: data.desc ?? oldValue.desc,
				content: data.content ?? oldValue.content,
				category: data.category ?? oldValue.category,
				status: data.status ?? oldValue.status,
				publishedAt,
				coverImage,
				images,
			};
		} catch (exception) {
			throw exception;
		}
	};

	updatePost = async (id, data) => {
		try {
			const updated = await postModel.findByIdAndUpdate(id, { $set: data }, { new: true });
			if (!updated) {
				throw {
					status: httpResponseMessage.notFound,
					message: "Post not updated",
					statusCode: httpResponseCode.NOT_FOUND,
				};
			}

			return updated;
		} catch (exception) {
			throw exception;
		}
	};

	deletePostById = async (postId) => {
		try {
			const post = await postModel.findByIdAndDelete(postId);
			if (!post) {
				throw {
					status: httpResponseMessage.notFound,
					message: "Post not found",
					statusCode: httpResponseCode.NOT_FOUND,
				};
			}

			return post;
		} catch (exception) {
			throw exception;
		}
	};

	getPostBySlug = async (slug) => {
		try {
			const post = await postModel.findOne({ slug });
			return post;
		} catch (exception) {
			throw exception;
		}
	};
}

export const postSvc = new postService();
