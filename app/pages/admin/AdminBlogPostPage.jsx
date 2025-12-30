import React, { useState } from "react";
import { BlogCategories } from "../../utils/utils";
import clsx from "clsx";
import { IconUpload, IconFileText, IconCategory, IconEdit, IconPhoto, IconChevronDown } from "@tabler/icons-react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { useBlogService } from "../../services/blogService";
import { useNavigate, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const categories = BlogCategories;

export default function AdminBlogPostPage({ blog = null }) {
	let istoEdit = blog && blog._id ? true : false;
	const { createBlog } = useBlogService();
	const navigate = useNavigate();
	const { user } = useRouteLoaderData("routes/admin");
	const [title, setTitle] = useState(blog ? blog.title : "");
	const [metaTitle, setMetaTitle] = useState(blog ? blog.metatitle : "");
	const [metaDescription, setMetaDescription] = useState(blog ? blog.metadescription : "");
	const [slug, setSlug] = useState(blog ? blog.slug : "");
	const [category, setCategory] = useState(blog ? categories.find(cat => cat.value === blog.category)?.name : categories[0].name);
	const [description, setDescription] = useState(blog ? blog.description : "");
	const [image, setImage] = useState(blog ? blog.image : null);
	// ...existing code...
	const [imagePreview, setImagePreview] = useState(blog ? blog.imageUrl : null);
	const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
	const [content, setContent] = useState(blog ? blog.content : "");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formError, setFormError] = useState("");
	const [successMessage, setSuccessMessage] = useState("");
	
	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setImage(file);
			setImagePreview(URL.createObjectURL(file));
		}
	};
	
	const validateForm = () => {
		if (!title.trim()) return "Title is required.";
		if (!category || !categories.find(cat => cat.name === category)) return "Category is required.";
		if (!description.trim()) return "Description is required.";
		if (!content || (typeof content === "string" && !content.trim())) return "Content is required.";
		if (!istoEdit && !image) return "Blog image is required.";
		return "";
	};

	const handleContentChange = (html) => {
		setContent(html);
	};

const handleSubmit = async (e) => {
	if (e) e.preventDefault();
	setFormError("");
	setSuccessMessage("");
	const error = validateForm();
	if (error) {
		setFormError(error);
		return;
	}
	setIsSubmitting(true);
	try {
		const formData = {
			'title': title,
			'metatitle': metaTitle,
			'metadescription': metaDescription,
			'slug': slug,
			'category': categories.find(cat => cat.name === category)?.value || null,
			'description': description,
			'content': content,
			'image': image,
			'blog_id': istoEdit ? blog._id : null,
		};
		const response = await createBlog({data: formData, user});
		// Optionally reset form or show success message here
		console.log(response);
		if (response.status == 200) {
			setTitle("");
			setMetaTitle("");
			setMetaDescription("");
			setSlug("");
			setCategory(categories[0].name || "");
			setDescription("");
			handleContentChange("<p></p>");
			setImage(null);
			setImagePreview(null);
			setIsCategoryDropdownOpen(false);
			// setSuccessMessage("Blog has been published successfully!");
			navigate(Routespath.adminBlogs); 
		} else {
			setFormError(response?.response?.data?.message || "Failed to create blog. Please try again.");
		}
	} catch (err) {
		setFormError("Failed to create blog. Please try again.");
	} finally {
		setIsSubmitting(false);
	}
};

	return (
	<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
			<IconFileText size={28} className="text-blue-600" />
			{istoEdit ? "Edit Blog" : "Add New Blog"}
			</h1>
			<p className="text-gray-600 mb-6">
			{istoEdit ? "Update and republish this blog post." : "Create and publish a new blog post for your site."}
			</p>

	<form className="space-y-6" noValidate>
		{/* Success Message */}
		{successMessage && (
			<div className="bg-green-100 border border-green-400 text-green-700 text-sm px-4 py-2 rounded mb-2">
				{successMessage}
			</div>
		)}
		{/* Form Error */}
		{formError && (
			<div className="bg-red-100 border border-red-400 text-red-700 text-sm px-4 py-2 rounded mb-2">
				{formError}
			</div>
		)}
		{/* Meta Title */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
		<input
		type="text"
		value={metaTitle}
		onChange={(e) => setMetaTitle(e.target.value)}
		placeholder="Enter meta title for SEO"
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
		/>
		</div>

		{/* Meta Description */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
		<textarea
		value={metaDescription}
		onChange={(e) => setMetaDescription(e.target.value)}
		placeholder="Enter meta description for SEO"
		rows={3}
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
		/>
		</div>
		
		{/* Slug */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
		<input
		type="text"
		value={slug}
		onChange={(e) => setSlug(e.target.value)}
		placeholder="Enter slug for the blog post"
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
		/>
		</div>
		
		{/* Title */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1">Blog Title</label>
		<input
		type="text"
		value={title}
		onChange={(e) => setTitle(e.target.value)}
		placeholder="Enter blog title"
		className={clsx(
			"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors",
			!title.trim() && formError && formError.toLowerCase().includes("title") ? "border-red-500" : "border-gray-300"
		)}
		required
		/>
		</div>

		{/* Category */}
		<div className="relative">
		<label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
		<button
		type="button"
		className={clsx(
			"w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 transition-colors",
			(!category || !categories.find(cat => cat.name === category)) && formError && formError.toLowerCase().includes("category") ? "border-red-500" : "border-gray-300"
		)}
		onClick={() => setIsCategoryDropdownOpen((open) => !open)}
		>
		<span className="flex items-center gap-2">
			<IconCategory size={18} className="text-purple-600" />
			{category}
		</span>
		<IconChevronDown size={18} className={clsx("transition-transform", isCategoryDropdownOpen ? "rotate-180" : "")}/>
		</button>
			{isCategoryDropdownOpen && (
			<div className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
				{categories.map((cat) => (
				<button
					key={cat.value}
					type="button"
					onClick={() => { setCategory(cat.name); setIsCategoryDropdownOpen(false); }}
					className={clsx(
					"w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors first:rounded-t-lg last:rounded-b-lg",
					category === cat.value ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-700"
					)}
				>
					{cat.name}
				</button>
				))}
			</div>
			)}
		</div>

		{/* Description */}
		<div>
			<label className="block text-sm font-medium text-gray-700 mb-1">Blog Description</label>
		<textarea
		value={description}
		onChange={(e) => setDescription(e.target.value)}
		placeholder="Short description for the blog post"
		rows={6}
		className={clsx(
			"w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors resize-none",
			!description.trim() && formError && formError.toLowerCase().includes("description") ? "border-red-500" : "border-gray-300"
		)}
		required
		/>
		</div>

		{/* Content (Rich Editor) */}
		<div>
			<label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
		<div className={clsx(
			"border rounded-lg overflow-hidden",
			(!content || (typeof content === "string" && !content.trim())) && formError && formError.toLowerCase().includes("content") ? "border-red-500" : "border-gray-300"
		)}>
		<SimpleEditor content={content} onContentChange={handleContentChange} />
		</div>
		</div>

		{/* Image Upload */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1">Blog Image</label>
		<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
			<label className={clsx(
				"relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-xl cursor-pointer hover:from-blue-200 hover:to-blue-100 border-2 border-dashed shadow-sm transition-all duration-200 group",
				!image && formError && formError.toLowerCase().includes("image") ? "border-red-500" : "border-blue-300"
			)}>
				<IconUpload size={22} className="group-hover:scale-110 transition-transform" />
				<span className="font-medium text-md">Upload Image</span>
				<input
					type="file"
					accept="image/*"
					className="absolute inset-0 opacity-0 cursor-pointer"
					onChange={handleImageChange}
				/>
			</label>

			{imagePreview && (
				<div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-blue-200 bg-white flex items-center justify-center shadow-md relative group">
					<img src={imagePreview} alt="Preview" className="object-cover w-full h-full transition-transform duration-200 group-hover:scale-105" />
					<span className="absolute bottom-1 right-1 bg-white/80 text-xs text-blue-600 px-2 py-0.5 rounded shadow">Preview</span>
				</div>
			)}
		</div>
		</div>

		{/* Submit Button */}
		<div className="pt-4">
			<button
			type="button"
			onClick={handleSubmit}
			className={clsx(
				"w-full py-3 px-6 font-semibold rounded-lg shadow transition-colors text-md flex items-center justify-center gap-2",
				isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-700 text-white"
			)}
			disabled={isSubmitting}
			>
			{isSubmitting && (
				<svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
					<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
					<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
				</svg>
			)}
				{isSubmitting
				? (istoEdit ? "Saving..." : "Publishing...")
				: (istoEdit ? "Save Changes" : "Publish Blog")}
			</button>
		</div>
		</form>
	</div>
	);
}
