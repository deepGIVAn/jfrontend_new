import { useEffect, useState } from "react";
import { IconSearch, IconEdit, IconPlus, IconFilter, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import clsx from "clsx";
import { useBlogService } from "../../services/blogService";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { format, parseISO } from "date-fns";
import { Link, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

export default function AdminGBABlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const { user } = useRouteLoaderData("routes/admin");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const limit = 10;

  const GBABlogCategories = [
    { name: "Brand Transformation", value: "brand_transformation" },
    { name: "AI & Digital Transformation", value: "ai_digital_transformation" },
    { name: "Sales Transformation Series", value: "sales_transformation_series" },
    { name: "Leadership Transformation Series", value: "leadership_transformation_series" },
    { name: "Culture Transformation Series", value: "culture_transformation_series" },
    { name: "Motivation & Personal Development Series", value: "motivation_personal_development_series" },
    { name: "Customer Experience Series", value: "customer_experience_series" },
    { name: "Personal Branding Series", value: "personal_branding_series" },
    { name: "Other", value: "other" },
  ];

  const categories = GBABlogCategories;
  const { getAllGBABlogs, deleteGBABlog } = useBlogService();

  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  const fetchBlogs = async () => {
    setIsLoading(true);
    let searchParam = searchQuery;
    if (categoryFilter !== "all") {
       searchParam = searchParam ? `${searchParam} ${categoryFilter}` : categoryFilter;
    }
    const response = await getAllGBABlogs({ page: currentPage, limit, search: searchParam });
    if (response?.status === 200) {
      setBlogs(response.data.data || []);
      if (response.data.pagination) {
        setTotalPages(response.data.pagination.pages);
        setTotalBlogs(response.data.pagination.total);
      } else {
        setTotalPages(1);
        setTotalBlogs(response.data.data?.length || 0);
      }
    } else {
      setBlogs([]);
      setTotalPages(1);
      setTotalBlogs(0);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchBlogs();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, categoryFilter, currentPage]);

  const openDeletePopup = (blog) => {
    setBlogToDelete(blog);
    setIsDeletePopupOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!blogToDelete) return;
    try {
      const response = await deleteGBABlog({data: {blogId: blogToDelete._id}, user: {token: user.token}});
      if (response?.status === 200) {
        fetchBlogs();
        setIsDeletePopupOpen(false);
        setBlogToDelete(null);
      } else {
        alert("Failed to delete blog. Please try again.");
      }
    } catch {
      alert("Failed to delete blog. Please try again.");
    }
  };

  const handleDeleteCancel = () => {
    setIsDeletePopupOpen(false);
    setBlogToDelete(null);
  };

  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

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
          <h1 className="text-2xl font-bold text-gray-900">GBA Blogs Management</h1>
          <p className="text-gray-600 mt-1">Manage and view all GBA blogs, edit or add new GBA blog posts</p>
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
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to page 1 on search
              }}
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
                  onClick={() => { setCategoryFilter("all"); setCurrentPage(1); setIsCategoryDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${categoryFilter === "all" ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => { setCategoryFilter(cat.value); setCurrentPage(1); setIsCategoryDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${categoryFilter === cat.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link
            to={Routespath.adminGBAAddBlog}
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
              <p className="text-sm text-gray-600">Total GBA Blogs</p>
              <p className="text-2xl font-bold text-gray-900">{totalBlogs}</p>
            </div>
            <IconEdit className="text-blue-500" size={24} />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="text-gray-600 font-medium">Loading GBA blogs...</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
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
                {blogs.length > 0 ? (
                  blogs.map((blog, idx) => (
                    <tr key={blog._id || idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">
                        <a
                          href={`https://theglobalbrandacademy.com/blog/${blog.blog_slug || blog.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 hover:underline"
                          title={blog.title}
                        >
                          {blog.title}
                        </a>
                      </td>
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
                          to={`/admin/seo/edit-gba-blog/${blog?._id}`}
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
                        <p className="text-lg font-medium">No GBA blogs found</p>
                        <p className="text-sm">
                          {searchQuery || categoryFilter !== "all"
                            ? `No GBA blogs match your criteria.`
                            : "No GBA blogs have been added yet."}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-gray-200 bg-white rounded-b-lg gap-3">
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{((currentPage - 1) * limit) + 1}</span>–<span className="font-medium">{Math.min(currentPage * limit, totalBlogs)}</span> of <span className="font-medium">{totalBlogs}</span> results
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  <IconChevronLeft size={14} /> Previous
                </button>
                {getPageNumbers().map((pageNum, idx) => (
                  pageNum === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-2 text-gray-500 text-sm">...</span>
                  ) : (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={clsx(
                        "px-3 py-1.5 text-sm border rounded-md transition-colors",
                        currentPage === pageNum
                          ? "bg-blue-600 text-white border-blue-600 font-medium"
                          : "border-gray-300 hover:bg-gray-50 text-gray-700"
                      )}
                    >
                      {pageNum}
                    </button>
                  )
                ))}
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Next <IconChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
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
