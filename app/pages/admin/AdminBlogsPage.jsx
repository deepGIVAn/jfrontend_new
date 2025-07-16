import { useEffect, useState } from "react";
import { IconSearch, IconEdit, IconPlus } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";

import { useBlogService } from "../../services/blogService";
import { format, parseISO } from "date-fns";
import { SimpleEditor } from "../../components/tiptap-templates/simple/simple-editor";


export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", content: "", category: "", imageUrl: "" });
  const [imageFile, setImageFile] = useState(null);

  // Collect unique categories from blogs data for dropdown
  const categories = Array.from(new Set(blogs.map(b => b.category).filter(Boolean)));
  const { getAllBlogs, addBlog, updateBlog } = useBlogService();

  useEffect(() => {
    async function fetchBlogs() {
      setIsLoading(true);
      const response = await getAllBlogs();
      if (response?.status === 200) {
        setBlogs(response.data.data || []);
      } else {
        setBlogs([]);
      }
      setIsLoading(false);
    }
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter(blog => {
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


  const openAddModal = () => {
    setEditBlog(null);
    setForm({ title: "", description: "", content: "", category: categories[0] || "", imageUrl: "" });
    setImageFile(null);
    setShowModal(true);
  };


  const openEditModal = (blog) => {
    setEditBlog(blog);
    setForm({
      title: blog.title || "",
      description: blog.description || "",
      content: blog.content || "",
      category: blog.category || categories[0] || "",
      imageUrl: blog.imageUrl || ""
    });
    setImageFile(null);
    setShowModal(true);
  };


  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      // For preview, not upload
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(f => ({ ...f, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    let blogData = { ...form };
    if (!blogData.category && categories.length > 0) blogData.category = categories[0];
    if (imageFile) {
      // In real app, upload image and get URL. Here, use base64 preview.
      blogData.imageUrl = form.imageUrl;
    }
    if (editBlog) {
      await updateBlog(editBlog._id, blogData);
    } else {
      await addBlog({ ...blogData, createdAt: new Date().toISOString() });
    }
    const response = await getAllBlogs();
    setBlogs(response.data.data || []);
    setShowModal(false);
    setIsLoading(false);
  };

  const [htmlContent, setHtmlContent] = useState("");

  const handleContentChange = (html) => {
    setHtmlContent(html);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blogs Management</h1>
          <p className="text-gray-600 mt-1">Manage and view all blogs, edit or add new blog posts</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <IconSearch size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by title, description, or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            />
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <IconPlus size={18} /> Add Blog
          </button>
        </div>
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(blog.createdAt)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {blog.imageUrl ? <img src={blog.imageUrl} alt="" className="w-12 h-12 object-cover rounded" /> : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => openEditModal(blog)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors"
                        >
                          <IconEdit size={16} /> Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <p className="text-lg font-medium">No blogs found</p>
                        <p className="text-sm">
                          {searchQuery
                            ? `No blogs match your search for "${searchQuery}".`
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

      {/* Add/Edit Modal */}
      <PopupOverlayWhite isOpen={showModal} onClose={() => setShowModal(false)} fullScreen={true}>
        <div className="w-[70vw] max-w-[1100px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">{editBlog ? "Edit Blog" : "Add Blog"}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="blog-title" className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  id="blog-title"
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="blog-category" className="block text-sm font-medium text-gray-700">Category</label>
                <div className="relative">
                  <select
                    id="blog-category"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 pr-10 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    {!categories.length && <option value="">No categories</option>}
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                    <svg width="20" height="20" fill="none" viewBox="0 0 20 20"><path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </div>
              </div>
            </div>
            <div>
              <label htmlFor="blog-description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                id="blog-description"
                name="description"
                value={form.description}
                onChange={handleFormChange}
                required
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="blog-content" className="block text-sm font-medium text-gray-700">Content</label>
              <div className="border rounded-xl overflow-hidden">
                <SimpleEditor content={htmlContent} onContentChange={handleContentChange} />
              </div>
              {/* <textarea
                id="blog-content"
                name="content"
                value={form.content}
                onChange={handleFormChange}
                required
                rows={10}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-blue-500 focus:border-blue-500 min-h-[200px]"
                placeholder="Blog content (HTML allowed)"
              /> */}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* <div></div> */}
              <div>
                <label htmlFor="blog-image-upload" className="block text-sm font-medium text-gray-700 mb-1">Image Upload</label>
                <div className="flex items-center gap-4">
                  <label htmlFor="blog-image-upload" className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 cursor-pointer hover:bg-blue-50 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                    <svg className="mr-2" width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 16v-8m0 0l-3 3m3-3l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="12" width="18" height="7" rx="2" stroke="currentColor" strokeWidth="2"/></svg>
                    {imageFile ? (imageFile.name.length > 20 ? imageFile.name.slice(0, 17) + '...' : imageFile.name) : 'Choose Image'}
                  </label>
                  <input
                    id="blog-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  {form.imageUrl && (
                    <img src={form.imageUrl} alt="Preview" className="w-20 h-14 object-cover rounded border border-gray-200" />
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-md"
              >
                {editBlog ? "Update Blog" : "Add Blog"}
              </button>
            </div>
          </form>
        </div>
      </PopupOverlayWhite>
    </div>
  );
}
