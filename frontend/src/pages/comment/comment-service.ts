import HttpService from "@/services/http-service";

class CommentService extends HttpService {
  getCommentsByPost = async (postId: string, { page = 1, limit = 20 }: { page?: number; limit?: number } = {}) => {
    try {
      const response = await this.getRequest(`/comment/post/${postId}`, { params: { page, limit } });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  createComment = async (data: { post: string; content: string; parentComment?: string | null }) => {
    try {
      const response = await this.postRequest("/comment", data, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  updateComment = async (commentId: string, content: string) => {
    try {
      const response = await this.putRequest(`/comment/${commentId}`, { content }, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  deleteComment = async (commentId: string) => {
    try {
      const response = await this.deleteRequest(`/comment/${commentId}`, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const commentSvc = new CommentService();
