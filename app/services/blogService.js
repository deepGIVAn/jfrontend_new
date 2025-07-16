// Blog service for admin blog management (mock, can be replaced with API calls)
import { BlogsData } from "../data/blogs";

export function useBlogService() {
  // Simulate async API
  const getAllBlogs = async () => {
    return { status: 200, data: { data: BlogsData } };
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

  return { getAllBlogs, addBlog, updateBlog };
}
