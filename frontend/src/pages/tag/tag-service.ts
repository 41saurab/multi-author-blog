import HttpService from "@/services/http-service";

class TagService extends HttpService {
  listTags = async ({ page = 1, limit = 50, search = "" }: { page?: number; limit?: number; search?: string } = {}) => {
    try {
      const params: Record<string, any> = { page, limit };
      if (search) params.search = search;
      const response = await this.getRequest("/tags", { params });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getPostsByTagSlug = async (slug: string, { page = 1, limit = 10 }: { page?: number; limit?: number } = {}) => {
    try {
      const response = await this.getRequest(`/tags/${slug}/posts`, { params: { page, limit } });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getTagsForPost = async (postId: string) => {
    try {
      const response = await this.getRequest(`/tags/post/${postId}`);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  setPostTags = async (postId: string, tags: string[]) => {
    try {
      const response = await this.putRequest(`/tags/post/${postId}`, { tags }, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const tagSvc = new TagService();
