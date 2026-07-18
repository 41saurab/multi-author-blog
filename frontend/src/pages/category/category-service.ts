import HttpService from "@/services/http-service";

class CategoryService extends HttpService {
  listCategories = async () => {
    try {
      const response = await this.getRequest("/category");
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  getCategoryBySlug = async (slug: string) => {
    try {
      const response = await this.getRequest("/category/" + slug);
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  createCategory = async (data: { name: string; desc?: string }) => {
    try {
      const response = await this.postRequest("/category", data, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  updateCategory = async (id: string, data: { name?: string; desc?: string }) => {
    try {
      const response = await this.putRequest("/category/id/" + id, data, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };

  deleteCategory = async (id: string) => {
    try {
      const response = await this.deleteRequest("/category/id/" + id, { auth: true });
      return response;
    } catch (exception) {
      throw exception;
    }
  };
}

export const categorySvc = new CategoryService();
