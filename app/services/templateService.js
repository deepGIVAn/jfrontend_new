import httpservice from "../utils/httpservice";

export function useTemplateService() {
  const getAllPages = async () => {
    try {
      const res = await httpservice.get(`/blogs/pages`);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  };

  const getBySlug = async (slug) => {
    try {
      const res = await httpservice.get(`/blogs/page/${slug}`);
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  };


  const createPage = async ({data, user}) => {
    try {
      const res = await httpservice.post(`/blogs/create-page`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": user?.token ? `Bearer ${user.token}` : ''
        }
      });
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  };
  
  const deletePage = async ({data, user}) => {
    try {
      const res = await httpservice.delete(`/blogs/delete-page/${data.pageId}`, {
        headers: {
          "Authorization": user?.token ? `Bearer ${user.token}` : ''
        }
      });
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  };

  return { getAllPages, createPage, deletePage, getBySlug };
}