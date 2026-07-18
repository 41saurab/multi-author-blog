import HttpService from "@/services/http-service";
import { buildFormData } from "@/utilities/helpers";

class AuthService extends HttpService {
  registerUser = async (data: any) => {
    try {
      const response = await this.postRequest("/auth/register", buildFormData(data), { file: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  login = async (data: any) => {
    try {
      const response = await this.postRequest("/auth/login", data);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getLoggedInUserDetail = async () => {
    try {
      const response = await this.getRequest("/auth/me", { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getUserDetailById = async (id: string) => {
    try {
      const response = await this.getRequest("/auth/" + id, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getPublicProfile = async (id: string) => {
    try {
      const response = await this.getRequest("/auth/public/" + id);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  refreshToken = async () => {
    try {
      const response = await this.getRequest("/auth/refresh-token", { refresh: true });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("refresh", response.data.refreshToken);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  updateProfile = async (id: string, data: any) => {
    try {
      return await this.putRequest("/auth/update-user/" + id, buildFormData(data), { auth: true, file: true });
    } catch (exception) {
      throw exception;
    }
  };

  resetLink = async (data: any) => {
    try {
      const response = await this.postRequest("/auth/forgot-password", data);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  resetPassword = async (data: any) => {
    try {
      const response = await this.postRequest("/auth/reset-password", data);
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const authSvc = new AuthService();
