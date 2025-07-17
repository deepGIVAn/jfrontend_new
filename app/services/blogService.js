import httpservice from "../utils/httpservice";
// Blog service for admin blog management (mock, can be replaced with API calls)
import { BlogsData } from "../data/blogs";

export function useBlogService() {
  const getAllBlogs = async () => {
		try {
			const res = await httpservice.get(`/blogs/getall`);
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
			console.log(error);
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

  return { getAllBlogs, addBlog, updateBlog, createBlog, deleteBlog };
}
