
import { useState } from "react";
import { IconBook, IconEdit, IconPlus, IconTrash } from "@tabler/icons-react";

// Real course data
export const CourseListData = [
  {
    _id: "685f88be1d3f0f3c7392dc99",
    price: 297.00,
    title: "The LinkedIn Personal Branding Masterclass",
    imgSrc: "/images/course_image_tbumb.jpg",
    lessons: 8,
    slug: "the-linkedin-personal-branding-masterclass",
  },
  {
    _id: "685f88be1d3f0f3c7392dc9c",
    price: 297.00,
    title: "Global Brand Trends Mini Course",
    imgSrc: "/images/course_image_tbumb2.avif",
    lessons: 43,
    slug: "global-brand-trends-mini-course",
  },
  {
    _id: "685f88be1d3f0f3c7392dc9f",
    price: 197.00,
    title: "The Brand Playbook Course",
    imgSrc: "/images/course_image_tbumb3.avif",
    lessons: 90,
    slug: "brand-playbook-course",
  },
];

// Add sequence numbers to the data
const coursesData = CourseListData.map((c, i) => ({ ...c, seq: i + 1 }));

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState(coursesData);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);
  // Drag and drop logic
  const [draggedIdx, setDraggedIdx] = useState(null);
  const handleDragStart = (idx) => setDraggedIdx(idx);
  const handleDragOver = (e, idx) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) return;
    setCourses((prev) => {
      const arr = [...prev];
      const [removed] = arr.splice(draggedIdx, 1);
      arr.splice(idx, 0, removed);
      // Update sequence numbers
      return arr.map((b, i) => ({ ...b, seq: i + 1 }));
    });
    setDraggedIdx(idx);
  };
  const handleDragEnd = () => setDraggedIdx(null);

  // Placeholder for edit navigation
  const handleEdit = () => {
    alert("Coming soon");
  };
  // Open delete confirmation popup
  const openDeletePopup = (course) => {
    setCourseToDelete(course);
    setIsDeletePopupOpen(true);
  };
  // Confirm delete
  const handleDeleteConfirm = () => {
    if (!courseToDelete) return;
    setCourses((prev) => prev.filter((b) => b._id !== courseToDelete._id));
    setIsDeletePopupOpen(false);
    setCourseToDelete(null);
  };
  // Cancel delete
  const handleDeleteCancel = () => {
    setIsDeletePopupOpen(false);
    setCourseToDelete(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses Management</h1>
          <p className="text-gray-600 mt-1">Manage and view all courses</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto items-stretch sm:items-center">
          <button
            onClick={() => alert("Coming soon")}
            className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <IconPlus size={18} /> Add Course
          </button>
        </div>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Courses</p>
              <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
            </div>
            <IconBook className="text-blue-500" size={24} />
          </div>
        </div>
      </div>
      {/* Courses Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seq</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cover</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lessons</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {courses.length > 0 ? (
                courses.map((course, idx) => (
                  <tr
                    key={course._id}
                    className="hover:bg-gray-50 transition-colors cursor-move"
                    draggable
                    onDragStart={() => handleDragStart(idx)}
                    onDragOver={(e) => handleDragOver(e, idx)}
                    onDragEnd={handleDragEnd}
                  >
                    <td className="px-4 py-4 whitespace-nowrap font-bold text-gray-700">{course.seq}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img
                        src={course.imgSrc}
                        alt={course.title}
                        className="w-16 h-20 object-cover rounded shadow"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{course.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">${course.price.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{course.lessons}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-xs text-gray-700 font-mono">{course.slug}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(course)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors text-sm"
                        >
                          <IconEdit size={14} /> Edit
                        </button>
                        <button
                          onClick={() => openDeletePopup(course)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-sm"
                        >
                          <IconTrash size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center">
                      <IconBook size={48} className="text-gray-300 mb-4" />
                      <p className="text-lg font-medium">No courses found</p>
                      <p className="text-sm">No courses have been added yet.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Delete Confirmation Popup */}
      {isDeletePopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Course?</h2>
            <p className="text-gray-700 mb-4">Are you sure you want to delete <br /><span className="font-semibold">{courseToDelete?.title}?</span><br /> This action cannot be undone.</p>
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
        </div>
      )}
    </div>
  );
}
