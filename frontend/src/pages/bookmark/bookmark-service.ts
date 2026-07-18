import HttpService from "@/services/http-service";

class BookmarkService extends HttpService {
  toggleBookmark = async (postId: string) => {
    try {
      const response = await this.postRequest(`/bookmarks/post/${postId}`, {}, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getBookmarkStatus = async (postId: string) => {
    try {
      const response = await this.getRequest(`/bookmarks/post/${postId}/status`, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getMyBookmarks = async ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}) => {
    try {
      const response = await this.getRequest("/bookmarks", { auth: true, params: { page, limit } });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const bookmarkSvc = new BookmarkService();
