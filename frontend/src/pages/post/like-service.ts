import HttpService from "@/services/http-service";

class LikeService extends HttpService {
  togglePostLike = async (postId: string) => {
    try {
      const response = await this.postRequest(`/like/post/${postId}`, {}, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getPostLikeStatus = async (postId: string) => {
    try {
      const response = await this.getRequest(`/like/post/${postId}/status`, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  toggleCommentLike = async (commentId: string) => {
    try {
      const response = await this.postRequest(`/like/comment/${commentId}`, {}, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getCommentLikeStatus = async (commentId: string) => {
    try {
      const response = await this.getRequest(`/like/comment/${commentId}/status`, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const likeSvc = new LikeService();
