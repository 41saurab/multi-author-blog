import axiosInstance from "@/configs/axios-config";
import { toast } from "sonner";

type RequestConfig = {
  file?: boolean;
  auth?: boolean;
  params?: Record<string, any>;
  refresh?: boolean;
};

class HttpService {
  #headers: Record<string, string> = {};
  #params: Record<string, any> = {};

  #getHeaders = (config?: RequestConfig): void => {
    if (config && config.file) {
      this.#headers["Content-Type"] = "multipart/form-data";
    }

    if (config && config.auth) {
      const token = localStorage.getItem("token") || null;
      if (!token) {
        toast.error("Please login");
        throw { message: "Please login" };
      } else {
        this.#headers["Authorization"] = "Bearer " + token;
      }
    } else if (config && config.refresh) {
      this.#headers["refresh"] = localStorage.getItem("refresh") ?? "";
    }

    if (config && config.params) {
      this.#params = config.params;
    }
  };

  postRequest = async (url: string, data: any, config?: RequestConfig): Promise<any> => {
    try {
      this.#headers = { "Content-Type": "application/json" };
      this.#params = {};

      if (config) {
        this.#getHeaders(config);
      }

      let options: {
        headers?: Record<string, string>;
        params?: Record<string, any>;
      } = {};

      if (this.#headers) {
        options = {
          ...options,
          headers: { ...this.#headers },
        };
      }

      if (this.#params) {
        options = {
          ...options,
          params: { ...this.#params },
        };
      }

      const response = await axiosInstance.post(url, data, options);
      return response;
    } catch (exception: any) {
      throw exception;
    }
  };

  getRequest = async (url: string, config?: RequestConfig): Promise<any> => {
    try {
      this.#params = {};

      if (config) {
        this.#getHeaders(config);
      }

      let options: {
        headers?: Record<string, string>;
        params?: Record<string, any>;
      } = {};

      if (this.#headers) {
        options = {
          ...options,
          headers: { ...this.#headers },
        };
      }

      if (this.#params) {
        options = {
          ...options,
          params: { ...this.#params },
        };
      }

      const response = await axiosInstance.get(url, options);
      return response;
    } catch (exception: any) {
      throw exception;
    }
  };

  putRequest = async (url: string, data: any = {}, config?: RequestConfig): Promise<any> => {
    try {
      this.#headers = { "Content-Type": "application/json" };
      this.#params = {};

      if (config) {
        this.#getHeaders(config);
      }

      let options: {
        headers?: Record<string, string>;
        params?: Record<string, any>;
      } = {};

      if (this.#headers) {
        options = {
          ...options,
          headers: { ...this.#headers },
        };
      }

      if (this.#params) {
        options = {
          ...options,
          params: { ...this.#params },
        };
      }

      const response = await axiosInstance.put(url, data, options);
      return response;
    } catch (exception: any) {
      throw exception;
    }
  };

  patchRequest = async (url: string, data: any = {}, config?: RequestConfig): Promise<any> => {
    try {
      this.#headers = { "Content-Type": "application/json" };
      this.#params = {};

      if (config) {
        this.#getHeaders(config);
      }

      let options: {
        headers?: Record<string, string>;
        params?: Record<string, any>;
      } = {};

      if (this.#headers) {
        options = {
          ...options,
          headers: { ...this.#headers },
        };
      }

      if (this.#params) {
        options = {
          ...options,
          params: { ...this.#params },
        };
      }

      const response = await axiosInstance.patch(url, data, options);
      return response;
    } catch (exception: any) {
      throw exception;
    }
  };

  deleteRequest = async (url: string, config?: RequestConfig): Promise<any> => {
    try {
      this.#params = {};

      if (config) {
        this.#getHeaders(config);
      }

      let options: {
        headers?: Record<string, string>;
        params?: Record<string, any>;
      } = {};

      if (this.#headers) {
        options = {
          ...options,
          headers: { ...this.#headers },
        };
      }

      if (this.#params) {
        options = {
          ...options,
          params: { ...this.#params },
        };
      }

      const response = await axiosInstance.delete(url, options);
      return response;
    } catch (exception: any) {
      throw exception;
    }
  };
}

export default HttpService;
