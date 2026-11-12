import httpservice from "../utils/httpservice";
// Blog service for admin blog management (mock, can be replaced with API calls)
import { BlogsData } from "../data/blogs";

export function useBlogService() {
  const getAllBlogs = async (params = {}) => {
		try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.search) queryParams.append("search", params.search);
      
      const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
			const res = await httpservice.get(`/blogs/getall${queryString}`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
  };

  const getAllGSABlogs = async (params = {}) => {
		try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.search) queryParams.append("search", params.search);
      
      const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
			const res = await httpservice.get(`/gsablogs/getall${queryString}`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
  };

  const getAllSTSBlogs = async (params = {}) => {
		try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.search) queryParams.append("search", params.search);
      
      const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
			const res = await httpservice.get(`/stsblogs/getall${queryString}`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
  };

  const getAllGBABlogs = async (params = {}) => {
		try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append("page", params.page);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.search) queryParams.append("search", params.search);
      
      const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
			const res = await httpservice.get(`/gbablogs/getall${queryString}`);
			return res;
		} catch (error) {
			console.log(error);
			return error;
		}
  };

  const addBlog = async (blog) => {
    // In real app, POST to backend
    BlogsData.unshift({ ...blog, _id: Date.now().toString() });
    return { status: 201, data: blog };
  };

  const updateBlog = async (blogId, updatedBlog) => {
    // In real app, PUT/PATCH to backend
    const idx = BlogsData.findIndex((b) => b._id === blogId);
    if (idx !== -1) {
      BlogsData[idx] = { ...BlogsData[idx], ...updatedBlog };
      return { status: 200, data: BlogsData[idx] };
    }
    return { status: 404 };
  };

  const createGsaBlog = async({data, user}) => {
		try {
			const res = await httpservice.post(`/gsablogs/create`, data, {
				headers: {
					"Content-Type" : "multipart/form-data",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			return error;
		}
  }

  const createStsBlog = async({data, user}) => {
		try {
			const res = await httpservice.post(`/stsblogs/create`, data, {
				headers: {
					"Content-Type" : "multipart/form-data",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			return error;
		}
  }

  const createGbaBlog = async({data, user}) => {
		try {
			const res = await httpservice.post(`/gbablogs/create`, data, {
				headers: {
					"Content-Type" : "multipart/form-data",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			return error;
		}
  }

  const createBlog = async({data, user}) => {
		try {
			const res = await httpservice.post(`/blogs/create`, data, {
				headers: {
					"Content-Type" : "multipart/form-data",
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
			return res;
		} catch (error) {
			return error;
		}
  }
  
  const deleteBlog = async ({data, user}) => {
    // In real app, DELETE to backend
    try {
      const res = await httpservice.delete(`/blogs/delete/${data.blogId}`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  const deleteGSABlog = async ({data, user}) => {
    try {
      const res = await httpservice.delete(`/gsablogs/delete/${data.blogId}`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  const deleteSTSBlog = async ({data, user}) => {
    try {
      const res = await httpservice.delete(`/stsblogs/delete/${data.blogId}`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  const deleteGBABlog = async ({data, user}) => {
    try {
      const res = await httpservice.delete(`/gbablogs/delete/${data.blogId}`, {
				headers: {
					"Authorization" : user?.token ? `Bearer ${user.token}` : ''
				}
			});
      return res;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  return { getAllBlogs, getAllGBABlogs, getAllGSABlogs, getAllSTSBlogs, addBlog, updateBlog, createBlog, deleteBlog, deleteGBABlog, deleteGSABlog, deleteSTSBlog, createGbaBlog, createGsaBlog, createStsBlog };
}
