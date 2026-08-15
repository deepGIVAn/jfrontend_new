import { useState } from "react";
import clsx from "clsx";
import { IconUpload, IconFileText, IconCategory, IconChevronDown, IconPlus, IconTrash, IconVideo, IconLayoutColumns, IconSpeakerphone } from "@tabler/icons-react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { useBlogService } from "../../services/blogService";
import { useNavigate, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import FieldCharCount from "../../components/admin/FieldCharCount";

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

export default function AdminGBABlogPostPage({ blog = null }) {
	let istoEdit = blog && blog._id ? true : false;
	const { createGbaBlog } = useBlogService();
	const navigate = useNavigate();
	const { user } = useRouteLoaderData("routes/admin");
	const [title, setTitle] = useState(blog ? blog.title : "");
	const [metaTitle, setMetaTitle] = useState(blog ? blog.metatitle : "");
	const [metaDescription, setMetaDescription] = useState(blog ? blog.metadescription : "");
	const [slug, setSlug] = useState(blog ? blog.slug : "");
	const [category, setCategory] = useState(blog ? categories.find(cat => cat.value === blog.category)?.name : categories[0].name);
	const [description, setDescription] = useState(blog ? blog.description : "");
	const [image, setImage] = useState(blog ? blog.image : null);
	const [imagePreview, setImagePreview] = useState(blog ? blog.imageUrl : null);
	const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
	const [content, setContent] = useState(blog ? blog.content : "");
	const [videoUrl, setVideoUrl] = useState(blog ? blog.videoUrl : "");
	const [content2, setContent2] = useState(blog ? blog.content2 : "");
	const [content3, setContent3] = useState(blog ? blog.content3 : "");
	
	const [cta1Content, setCta1Content] = useState(blog ? blog.cta1_content : "");
	const [cta1BtnTxt, setCta1BtnTxt] = useState(blog ? blog.cta1_btntxt : "");
	const [cta1BtnLink, setCta1BtnLink] = useState(blog ? blog.cta1_btnlink : "");
	
	const [cta2Content, setCta2Content] = useState(blog ? blog.cta2_content : "");
	const [cta2BtnTxt, setCta2BtnTxt] = useState(blog ? blog.cta2_btntxt : "");
	const [cta2BtnLink, setCta2BtnLink] = useState(blog ? blog.cta2_btnlink : "");
	const [sections, setSections] = useState(blog?.sections || [{ title: "", description: "", imageUrl: "" }]);
	const [articleSchema, setArticleSchema] = useState(blog?.articleSchema || "");
	const [faqSchema, setFaqSchema] = useState(blog?.faqSchema || "");
	const [howToSchema, setHowToSchema] = useState(blog?.howToSchema || "");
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

	const handleContent2Change = (html) => {
		setContent2(html);
	};

	const handleContent3Change = (html) => {
		setContent3(html);
	};

	const addSection = () => {
		setSections([...sections, { title: "", description: "", imageUrl: "" }]);
	};

	const removeSection = (index) => {
		if (sections.length > 1) {
			setSections(sections.filter((_, i) => i !== index));
		}
	};

	const updateSection = (index, field, value) => {
		const updated = sections.map((section, i) => 
			i === index ? { ...section, [field]: value } : section
		);
		setSections(updated);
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
			'videoUrl': videoUrl,
			'content2': content2,
			'content3': content3,
			'cta1_content': cta1Content,
			'cta1_btntxt': cta1BtnTxt,
			'cta1_btnlink': cta1BtnLink,
			'cta2_content': cta2Content,
			'cta2_btntxt': cta2BtnTxt,
			'cta2_btnlink': cta2BtnLink,
			'articleSchema': articleSchema,
			'faqSchema': faqSchema,
			'howToSchema': howToSchema,
			'image': image,
			'blog_id': istoEdit ? blog._id : null,
		};

		// Add Dynamic Sections data
		sections.forEach((section, index) => {
			formData[`sections[${index}][title]`] = section.title;
			formData[`sections[${index}][description]`] = section.description;
			if (section.image && section.image instanceof File) {
				formData[`section_images_${index}`] = section.image;
			}
		});
		const response = await createGbaBlog({data: formData, user});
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
			handleContent2Change("<p></p>");
			handleContent3Change("<p></p>");
			setVideoUrl("");
			setCta1Content("");
			setCta1BtnTxt("");
			setCta1BtnLink("");
			setCta2Content("");
			setCta2BtnTxt("");
			setCta2BtnLink("");
			setSections([{ title: "", description: "", imageUrl: "" }]);
			setArticleSchema("");
			setFaqSchema("");
			setHowToSchema("");
			setImage(null);
			setImagePreview(null);
			setIsCategoryDropdownOpen(false);
			// setSuccessMessage("Blog has been published successfully!");
			navigate(Routespath.adminGBABlogs); 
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
			{istoEdit ? "Edit GBA Blog" : "Add New GBA Blog"}
			</h1>
			<p className="text-gray-600 mb-6">
			{istoEdit ? "Update and republish this GBA blog post." : "Create and publish a new GBA blog post for your site."}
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
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="metatitle">Meta Title</label>
		<input
		id="metatitle"
		type="text"
		value={metaTitle}
		onChange={(e) => setMetaTitle(e.target.value)}
		placeholder="Enter meta title for SEO"
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
		/>
		<FieldCharCount value={metaTitle} />
		</div>

		{/* Meta Description */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="metadescription">Meta Description</label>
		<textarea
		id="metadescription"
		value={metaDescription}
		onChange={(e) => setMetaDescription(e.target.value)}
		placeholder="Enter meta description for SEO"
		rows={3}
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
		/>
		<FieldCharCount value={metaDescription} />
		</div>
		
		{/* Slug */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="slug">Slug</label>
		<input
		id="slug"
		type="text"
		value={slug}
		onChange={(e) => setSlug(e.target.value)}
		placeholder="Enter slug for the blog post"
		className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
		/>
		</div>
		
		{/* Title */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="title">Blog Title</label>
		<input
		id="title"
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
		<FieldCharCount value={title} />
		</div>

		{/* Category */}
		<div className="relative">
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="category-btn">Category</label>
		<button
		id="category-btn"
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
			<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="description">Blog Description</label>
		<textarea
		id="description"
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

		{/* CTA Banner 1 Section */}
		<div className="border border-gray-200 rounded-lg p-6 bg-indigo-50/50">
			<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
				<IconSpeakerphone size={20} className="text-indigo-500" />
				Banner Section 1
			</h3>
			<div className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta1Content">Banner Content</label>
					<input
						id="cta1Content"
						type="text"
						value={cta1Content}
						onChange={(e) => setCta1Content(e.target.value)}
						placeholder="E.g., Raise your standards to create long-lasting changes..."
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
					/>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta1BtnTxt">Button Text</label>
						<input
							id="cta1BtnTxt"
							type="text"
							value={cta1BtnTxt}
							onChange={(e) => setCta1BtnTxt(e.target.value)}
							placeholder="E.g., Download book"
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta1BtnLink">Button Link</label>
						<input
							id="cta1BtnLink"
							type="text"
							value={cta1BtnLink}
							onChange={(e) => setCta1BtnLink(e.target.value)}
							placeholder="Enter button link (URL)"
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						/>
					</div>
				</div>
			</div>
		</div>

		{/* Video Section */}
		<div className="border border-gray-200 rounded-lg p-6 bg-gray-50/50">
			<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
				<IconVideo size={20} className="text-red-500" />
				Video Section
			</h3>
			<div>
				<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="videoUrl">Youtube URL</label>
				<input
					id="videoUrl"
					type="url"
					value={videoUrl}
					onChange={(e) => setVideoUrl(e.target.value)}
					placeholder="Enter Youtube video URL"
					className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
				/>
			</div>
		</div>

		{/* Blog Content2 Section */}
		<div>
			<label className="block text-sm font-medium text-gray-700 mb-1">Blog Content 2</label>
			<div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
				<SimpleEditor content={content2} onContentChange={handleContent2Change} />
			</div>
		</div>

		{/* CTA Banner 2 Section */}
		<div className="border border-gray-200 rounded-lg p-6 bg-indigo-50/50">
			<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
				<IconSpeakerphone size={20} className="text-indigo-500" />
				Banner Section 2
			</h3>
			<div className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta2Content">Banner Content</label>
					<input
						id="cta2Content"
						type="text"
						value={cta2Content}
						onChange={(e) => setCta2Content(e.target.value)}
						placeholder="E.g., Ready to transform your life?"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
					/>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta2BtnTxt">Button Text</label>
						<input
							id="cta2BtnTxt"
							type="text"
							value={cta2BtnTxt}
							onChange={(e) => setCta2BtnTxt(e.target.value)}
							placeholder="E.g., Contact us"
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="cta2BtnLink">Button Link</label>
						<input
							id="cta2BtnLink"
							type="text"
							value={cta2BtnLink}
							onChange={(e) => setCta2BtnLink(e.target.value)}
							placeholder="Enter button link (URL)"
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						/>
					</div>
				</div>
			</div>
		</div>

		{/* Dynamic Sections */}
		<div className="border border-gray-200 rounded-lg p-6 bg-gray-50/50">
			<div className="flex items-center justify-between mb-4">
				<h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
					<IconLayoutColumns size={20} className="text-green-500" />
					Dynamic Blog Sections
				</h3>
				<button
					type="button"
					onClick={addSection}
					className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm shadow-sm"
				>
					<IconPlus size={16} /> Add Section
				</button>
			</div>
			<p className="text-xs text-gray-500 mb-4 italic">Add multiple sections that alternate between image-left and image-right layouts.</p>
			
			<div className="space-y-6">
				{sections.map((section, index) => (
					<div key={index} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm relative group transition-all hover:border-blue-200 hover:shadow-md">
						<div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
							<h4 className="text-sm font-bold text-gray-700">Section {index + 1} ({index % 2 === 0 ? "Image Left" : "Image Right"})</h4>
							{sections.length > 1 && (
								<button
									type="button"
									onClick={() => removeSection(index)}
									className="text-gray-400 hover:text-red-600 transition-colors p-1 rounded-full hover:bg-red-50"
									title="Remove Section"
								>
									<IconTrash size={18} />
								</button>
							)}
						</div>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
							<div className="md:col-span-2">
								<label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider" htmlFor={`section-heading-${index}`}>Heading</label>
								<input
									id={`section-heading-${index}`}
									type="text"
									value={section.title}
									onChange={(e) => updateSection(index, 'title', e.target.value)}
									placeholder="Enter section heading"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
								/>
							</div>
							<div className="md:col-span-2">
								<label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider" htmlFor={`section-desc-${index}`}>Description</label>
								<textarea
									id={`section-desc-${index}`}
									value={section.description}
									onChange={(e) => updateSection(index, 'description', e.target.value)}
									placeholder="Enter section description"
									rows={4}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
								/>
							</div>
							<div className="md:col-span-2">
								<label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider" htmlFor={`section-image-${index}`}>Image Assets</label>
								<div className="flex flex-col sm:flex-row items-start gap-4">
									<label className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 rounded-lg cursor-pointer hover:from-blue-50 hover:to-blue-100 border border-dashed border-gray-300 hover:border-blue-400 transition-all duration-200 group/upload flex-1">
										<IconUpload size={18} className="group-hover/upload:scale-110 transition-transform text-blue-500" />
										<span className="text-sm font-medium">Select Image</span>
										<input
											id={`section-image-${index}`}
											type="file"
											accept="image/*"
											className="absolute inset-0 opacity-0 cursor-pointer"
											onChange={(e) => updateSection(index, 'image', e.target.files[0])}
										/>
									</label>

									{(section.image || section.imageUrl) && (
										<div className="w-24 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 flex-shrink-0 relative group/img">
											<img 
												src={section.image instanceof File ? URL.createObjectURL(section.image) : section.imageUrl} 
												alt="Section Preview" 
												className="object-cover w-full h-full transition-transform duration-200 group-hover/img:scale-110" 
											/>
											<div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
												<span className="text-[10px] text-white font-bold bg-black/40 px-1.5 py-0.5 rounded uppercase">Preview</span>
											</div>
										</div>
									)}
								</div>
								{section.image instanceof File && (
									<p className="text-[10px] text-blue-600 mt-1 font-medium italic">Selected: {section.image.name}</p>
								)}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>

		{/* Blog Content3 Section */}
		<div>
			<label className="block text-sm font-medium text-gray-700 mb-1">Blog Content 3</label>
			<div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
				<SimpleEditor content={content3} onContentChange={handleContent3Change} />
			</div>
		</div>

		{/* Structured Data (JSON-LD) */}
		<div className="border border-gray-200 rounded-lg p-6">
			<h3 className="text-lg font-semibold text-gray-900 mb-4">Structured Data (JSON-LD)</h3>
			<p className="text-xs text-gray-500 mb-4">
				Optional. Paste validated JSON-LD script content or inner JSON as a single string per field.
			</p>
			<div className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="articleSchema">Article Schema</label>
					<textarea
						id="articleSchema"
						value={articleSchema}
						onChange={(e) => setArticleSchema(e.target.value)}
						placeholder="Paste article JSON-LD content"
						rows={4}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="faqSchema">FAQ Schema</label>
					<textarea
						id="faqSchema"
						value={faqSchema}
						onChange={(e) => setFaqSchema(e.target.value)}
						placeholder="Paste FAQ JSON-LD content"
						rows={4}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="howToSchema">How-To Schema</label>
					<textarea
						id="howToSchema"
						value={howToSchema}
						onChange={(e) => setHowToSchema(e.target.value)}
						placeholder="Paste how-to JSON-LD content"
						rows={4}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
					/>
				</div>
			</div>
		</div>

		{/* Image Upload */}
		<div>
		<label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="blog-image-upload">Blog Image</label>
		<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
			<label className={clsx(
				"relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-xl cursor-pointer hover:from-blue-200 hover:to-blue-100 border-2 border-dashed shadow-sm transition-all duration-200 group",
				!image && formError && formError.toLowerCase().includes("image") ? "border-red-500" : "border-blue-300"
			)}>
				<IconUpload size={22} className="group-hover:scale-110 transition-transform" />
				<span className="font-medium text-md">Upload Image</span>
				<input
					id="blog-image-upload"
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
