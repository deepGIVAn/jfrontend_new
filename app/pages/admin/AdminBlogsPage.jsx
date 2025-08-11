import { useEffect, useRef, useState } from "react";
import { IconSearch, IconEdit, IconPlus, IconFilter } from "@tabler/icons-react";
import { useBlogService } from "../../services/blogService";
import { BlogCategories } from "../../utils/utils";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { format, parseISO } from "date-fns";
import { Link, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const blogFetched = useRef(false);
  const { user } = useRouteLoaderData("routes/admin");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Use all categories from utils.js for dropdown
  const categories = BlogCategories;
  const { getAllBlogs, deleteBlog } = useBlogService();

  // Popup state for delete confirmation
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  const fetchBlogs = () => {
    async function fetchBlogs() {
      setIsLoading(true);
      const response = await getAllBlogs();
      if (response?.status === 200) {
        blogFetched.current = true;
        setBlogs(response.data.data || []);
      } else {
        setBlogs([]);
      }
      setIsLoading(false);
    }
    if (!blogFetched.current) {
      fetchBlogs();
    }
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Open delete confirmation popup
  const openDeletePopup = (blog) => {
    setBlogToDelete(blog);
    setIsDeletePopupOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!blogToDelete) return;
    try {
      const response = await deleteBlog({data: {blogId: blogToDelete._id}, user: {token: user.token}});
      if (response?.status == 200) {
        setBlogs(prev => prev.filter(b => b._id !== blogToDelete._id));
        setIsDeletePopupOpen(false);
        setBlogToDelete(null);
      } else {
        alert("Failed to delete blog. Please try again.");
      }
    } catch {
      alert("Failed to delete blog. Please try again.");
    }
  };

  // Cancel delete
  const handleDeleteCancel = () => {
    setIsDeletePopupOpen(false);
    setBlogToDelete(null);
  };

  const filteredBlogs = blogs.filter(blog => {
    // Category filter (compare with value)
    if (categoryFilter !== "all" && blog.category !== categoryFilter) return false;
    // Search filter
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      blog.title?.toLowerCase().includes(query) ||
      blog.description?.toLowerCase().includes(query)
    );
  });

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = parseISO(dateString);
      return format(date, 'MMM dd, yyyy');
    } catch {
      return "N/A";
    }
  };

  return (
    <div>
      {/* Top section: Title, stats, search, add, filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blogs Management</h1>
          <p className="text-gray-600 mt-1">Manage and view all blogs, edit or add new blog posts</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
          {/* Search and Add */}
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <IconSearch size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by title, description, or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
            />
          </div>
          {/* Category Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <IconFilter size={18} />
              <span className="text-sm font-medium">
                {categoryFilter === "all"
                  ? "All Categories"
                  : (categories.find(c => c.value === categoryFilter)?.name || categoryFilter)}
              </span>
              <svg className={`w-4 h-4 ml-1 transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isCategoryDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                <button
                  onClick={() => { setCategoryFilter("all"); setIsCategoryDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${categoryFilter === "all" ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => { setCategoryFilter(cat.value); setIsCategoryDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${categoryFilter === cat.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link
            to={Routespath.adminAddBlog}
            prefetch="intent"
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <IconPlus size={18} /> Add Blog
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Blogs</p>
              <p className="text-2xl font-bold text-gray-900">{Array.isArray(blogs) ? blogs.length : 0}</p>
            </div>
            <IconEdit className="text-blue-500" size={24} />
          </div>
        </div>
        {/* You can add more stats here if needed */}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="text-gray-600 font-medium">Loading blogs...</p>
            <p className="text-sm text-gray-500 mt-1">Please wait while we fetch blog data</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBlogs.length > 0 ? (
                  filteredBlogs.map((blog, idx) => (
                    <tr key={blog._id || idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{blog.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{blog.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{
                        categories.find(c => c.value === blog.category)?.name || blog.category || 'N/A'
                      }</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(blog.createdAt)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {blog.imageUrl ? <img src={blog.imageUrl} alt="" className="w-12 h-12 object-cover rounded" /> : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                        <Link
                          to={`/admin/seo/edit-blog/${blog?._id}`}
                          prefetch="intent"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
                        >
                          <IconEdit size={14} /> Edit
                        </Link>
                        <button
                          onClick={() => openDeletePopup(blog)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <p className="text-lg font-medium">No blogs found</p>
                        <p className="text-sm">
                          {searchQuery || categoryFilter !== "all"
                            ? `No blogs match your search${searchQuery ? ` for "${searchQuery}"` : ''}${categoryFilter !== "all" ? ` in category "${categoryFilter}"` : ''}.`
                            : "No blogs have been added yet."}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* Delete Confirmation Popup */}
      <PopupOverlayWhite isOpen={isDeletePopupOpen} onClose={handleDeleteCancel}>
        <div className="max-w-sm w-full text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Blog?</h2>
          <p className="text-gray-700 mb-4">Are you sure you want to delete <br/><span className="font-semibold">{blogToDelete?.title}?</span><br/> This action cannot be undone.</p>
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={handleDeleteCancel}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </PopupOverlayWhite>
    </div>
  );
}
