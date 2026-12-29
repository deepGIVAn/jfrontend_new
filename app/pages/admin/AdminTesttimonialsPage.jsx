import { useEffect, useRef, useState } from "react";
import { sanitizeHtml } from "../../utils/sanitizeHtml";
import { IconEdit, IconPlus, IconSearch, IconFilter } from "@tabler/icons-react";
import PopupOverlayWhite from "../../components/common/PopupOverlayWhite";
import { Link, useRouteLoaderData } from "react-router";
import { Routespath } from "../../lib/routes";
import { useAdminService } from "../../services/adminService";
import { TestiPages } from "../../utils/utils";

export default function AdminTesttimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const testimonialFetched = useRef(false);
  const { user } = useRouteLoaderData("routes/admin");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isPageDropdownOpen, setIsPageDropdownOpen] = useState(false);
  const [pageFilter, setPageFilter] = useState("all");
  const { getAllTestimonials, deleteTestimonial } = useAdminService();
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState(null);

  useEffect(() => {
    // Inline fetchTestimonials to avoid dependency warning
    async function fetchAll() {
      setIsLoading(true);
      const response = await getAllTestimonials();
      if (response?.status === 200) {
        testimonialFetched.current = true;
        setTestimonials(response.data.data || []);
      } else {
        setTestimonials([]);
      }
      setIsLoading(false);
    }
    if (!testimonialFetched.current) {
      fetchAll();
    }
  }, [getAllTestimonials]);

  // Open delete confirmation popup
  const openDeletePopup = (testimonial) => {
    setTestimonialToDelete(testimonial);
    setIsDeletePopupOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!testimonialToDelete) return;
    try {
      const response = await deleteTestimonial({ testimonialId: testimonialToDelete._id, user: user });
      if (response?.status === 200) {
        setTestimonials((prev) => prev.filter((t) => t._id !== testimonialToDelete._id));
        setIsDeletePopupOpen(false);
        setTestimonialToDelete(null);
      } else {
        alert("Failed to delete testimonial. Please try again.");
      }
    } catch {
      alert("Failed to delete testimonial. Please try again.");
    }
  };

  // Cancel delete
  const handleDeleteCancel = () => {
    setIsDeletePopupOpen(false);
    setTestimonialToDelete(null);
  };

  const filteredTestimonials = testimonials.filter((t) => {
    if (pageFilter !== "all" && t.type !== pageFilter) return false;
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      t.name?.toLowerCase().includes(query) ||
      t.review?.toLowerCase().includes(query) ||
      t.designation?.toLowerCase().includes(query) ||
      t.initial?.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      {/* Top section: Title, search, add */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimonials Management</h1>
          <p className="text-gray-600 mt-1">Manage and view all testimonials, edit or add new testimonials</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto items-stretch sm:items-center">
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <IconSearch size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name, review, or designation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
            />
          </div>
          {/* Page Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsPageDropdownOpen(!isPageDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <IconFilter size={18} />
              <span className="text-sm font-medium">
                {pageFilter === "all"
                  ? "All Pages"
                  : (TestiPages.find(p => p.value === pageFilter)?.label || pageFilter)}
              </span>
              <svg className={`w-4 h-4 ml-1 transition-transform ${isPageDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isPageDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                <button
                  onClick={() => { setPageFilter("all"); setIsPageDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${pageFilter === "all" ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                >
                  All Pages
                </button>
                {TestiPages.map(page => (
                  <button
                    key={page.value}
                    onClick={() => { setPageFilter(page.value); setIsPageDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${pageFilter === page.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"}`}
                  >
                    {page.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link
            to={Routespath.adminAddTestimonial}
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <IconPlus size={18} /> Add Testimonial
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Testimonials</p>
              <p className="text-2xl font-bold text-gray-900">{testimonials.length}</p>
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
            <p className="text-gray-600 font-medium">Loading testimonials...</p>
            <p className="text-sm text-gray-500 mt-1">Please wait while we fetch testimonial data</p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Review</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Page</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTestimonials.length > 0 ? (
                  filteredTestimonials.map((t, idx) => (
                    <tr key={t._id || idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{t.name || '-'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{t.designation || '-'}</td>
                      <td
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(t.review) || '-' }}
                      />
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        {t.type ? (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full">
                            {TestiPages.find(p => p.value === t.type)?.label || t.type}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                        <Link
                          to={`/admin/edit-testimonial/${t?._id}`}
                          prefetch="intent"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
                        >
                          <IconEdit size={14} /> Edit
                        </Link>
                        <button
                          onClick={() => openDeletePopup(t)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <p className="text-lg font-medium">No testimonials found</p>
                        <p className="text-sm">No testimonials have been added yet.</p>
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
          <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Testimonial?</h2>
          <p className="text-gray-700 mb-4">Are you sure you want to delete <br/><span className="font-semibold">{testimonialToDelete?.name}?</span><br/> This action cannot be undone.</p>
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
