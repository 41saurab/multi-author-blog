import HttpService from "@/services/http-service";
import { buildFormData } from "@/utilities/helpers";

class PostService extends HttpService {
  listPosts = async ({ page = 1, limit = 10, category = null, author = null, keyword = null, sort = "latest" }: { page?: number; limit?: number; category?: string | null; author?: string | null; keyword?: string | null; sort?: string }) => {
    try {
      const params: Record<string, any> = { page, limit, sort };
      if (category) params.category = category;
      if (author) params.author = author;
      if (keyword) params.keyword = keyword;

      const response = await this.getRequest("/posts", { params });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  listMyPosts = async ({ page = 1, limit = 10, keyword = "", status = "" }: { page?: number; limit?: number; keyword?: string; status?: string }) => {
    try {
      const params: Record<string, any> = { page, limit };
      if (keyword) params.keyword = keyword;
      if (status) params.status = status;

      const response = await this.getRequest("/posts/me/all", { auth: true, params });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getPostBySlug = async (slug: string, authIfAvailable = true) => {
    try {
      const token = localStorage.getItem("token");
      const response = await this.getRequest("/posts/slug/" + slug, authIfAvailable && token ? { auth: true } : {});
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getPostById = async (postId: string) => {
    try {
      const response = await this.getRequest("/posts/" + postId, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  createPost = async (data: any) => {
    try {
      const response = await this.postRequest("/posts", buildFormData(data), { auth: true, file: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  updatePost = async (postId: string, data: any) => {
    try {
      const response = await this.putRequest("/posts/" + postId, buildFormData(data), { auth: true, file: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  deletePost = async (postId: string) => {
    try {
      const response = await this.deleteRequest("/posts/" + postId, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const postSvc = new PostService();
