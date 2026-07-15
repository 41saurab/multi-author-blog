import httpResponseCode from "../../constants/http-response-code.js";
import httpResponseMessage from "../../constants/http-response-message.js";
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

			const coverImage = coverImageFile ? `/uploads/${coverImageFile.filename}` : null;
			const images = (contentImageFiles || []).map((file) => `/uploads/${file.filename}`);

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

	getCategories = async () => {
		try {
			const postegories = await postModel.find().sort({ createdAt: -1 });
			return {
				total: postegories.length,
				postegories,
			};
		} catch (exception) {
			throw exception;
		}
	};

	getPostById = async (id) => {
		try {
			const post = await postModel.findById(id);
			console.log(post);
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

	updatePost = async (id, data, adminId) => {
		try {
			const slug = slugify(data.name, { lower: true, strict: true });

			const existing = await postModel.findOne({
				$or: [{ name: data.name }, { slug }],
			});

			if (existing) {
				throw {
					statusCode: httpResponseCode.CONFLICT,
					status: httpResponseMessage.conflict,
					message: "A post with this name already exists.",
				};
			}

			const post = await postModel.findOneAndUpdate({ _id: id }, { name: data.name, slug, desc: data.desc || null, updatedBy: adminId }, { new: true });
			return post;
		} catch (exception) {
			throw exception;
		}
	};

	deletePost = async (id, adminId) => {
		try {
			const post = await postModel.findOneAndDelete({ _id: id });
			return post;
		} catch (exception) {
			throw exception;
		}
	};
}

export const postSvc = new postService();
