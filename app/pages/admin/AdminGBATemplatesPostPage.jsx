import { useState } from "react";
import clsx from "clsx";
import { IconTemplate, IconPlus, IconTrash } from "@tabler/icons-react";
import { useNavigate, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import { useGbaTemplateService } from "../../services/gbaTemplateService";
import FieldCharCount from "../../components/admin/FieldCharCount";
import StageImagesEditor, { appendStageImages, toStageImageRows } from "../../components/admin/StageImagesEditor";

const emptyProgramme = () => ({ imageUrl: "", title: "", subtitle: "", description: "" });
const emptySection = () => ({ title: "", description: "", imageUrl: "" });
const emptyFaq = () => ({ question: "", answer: "" });

export default function AdminGBATemplatesPostPage({ template = null }) {
	const isEdit = template && template._id ? true : false;
	const navigate = useNavigate();
	const { user } = useRouteLoaderData("routes/admin");
	const { createPage } = useGbaTemplateService();

	const [title, setTitle] = useState(template ? template.title : "");
	const [slug, setSlug] = useState(template ? template.slug : "");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formError, setFormError] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const [metatitle, setMetatitle] = useState(template?.metatitle || "");
	const [metadescription, setMetadescription] = useState(template?.metadescription || "");
	const [metakeywords, setMetakeywords] = useState(template?.metakeywords || "");

	const [heroTitle, setHeroTitle] = useState(template?.heroTitle || "");
	const [heroSubtitle, setHeroSubtitle] = useState(template?.heroSubtitle || "");

	const [brandsTitle, setBrandsTitle] = useState(template?.brandsTitle || "");
	const [brandsSubtitle, setBrandsSubtitle] = useState(template?.brandsSubtitle || "");

	const [programmesTitle, setProgrammesTitle] = useState(template?.programmesTitle || "");
	const [programmesSubtitle, setProgrammesSubtitle] = useState(template?.programmesSubtitle || "");
	const [programmes, setProgrammes] = useState(
		template?.programmes?.length ? template.programmes : [emptyProgramme()]
	);

	const [aboutTitle, setAboutTitle] = useState(template?.aboutTitle || "");
	const [aboutSubtitle, setAboutSubtitle] = useState(template?.aboutSubtitle || "");
	const [aboutContent, setAboutContent] = useState(template?.aboutContent || "");

	const [faqTitle, setFaqTitle] = useState(template?.faqTitle || "");
	const [faqSubtitle, setFaqSubtitle] = useState(template?.faqSubtitle || "");
	const [faqs, setFaqs] = useState(template?.faqs?.length ? template.faqs : [emptyFaq()]);

	const [sections, setSections] = useState(
		template?.sections?.length ? template.sections : [emptySection()]
	);

	// Stage images ("In the moment. On stage. Impact.")
	const [stageImages, setStageImages] = useState(() => toStageImageRows(template?.stageImages));

	const [articleSchema, setArticleSchema] = useState(template?.articleSchema || "");
	const [faqSchema, setFaqSchema] = useState(template?.faqSchema || "");
	const [howToSchema, setHowToSchema] = useState(template?.howToSchema || "");

	const [showAiTwin, setShowAiTwin] = useState(
		template?.showAiTwin !== undefined ? template.showAiTwin : true
	);
	const [beforeAfterTitle, setBeforeAfterTitle] = useState(template?.beforeAfterTitle || "");
	const [beforeAfterSubtitle, setBeforeAfterSubtitle] = useState(template?.beforeAfterSubtitle || "");
	const [beforeHeading, setBeforeHeading] = useState(template?.beforeHeading || "");
	const [beforePoints, setBeforePoints] = useState(
		template?.beforePoints?.length ? template.beforePoints : [""]
	);
	const [afterHeading, setAfterHeading] = useState(template?.afterHeading || "");
	const [afterPoints, setAfterPoints] = useState(
		template?.afterPoints?.length ? template.afterPoints : [""]
	);

	const validateForm = () => {
		if (!title.trim()) return "Title is required.";
		return "";
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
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
				title,
				slug,
				metatitle,
				metadescription,
				metakeywords,
				heroTitle,
				heroSubtitle,
				brandsTitle,
				brandsSubtitle,
				programmesTitle,
				programmesSubtitle,
				aboutTitle,
				aboutSubtitle,
				aboutContent,
				faqTitle,
				faqSubtitle,
				articleSchema,
				faqSchema,
				howToSchema,
				showAiTwin,
				beforeAfterTitle,
				beforeAfterSubtitle,
				beforeHeading,
				afterHeading,
			};

			if (isEdit) {
				formData.page_id = template._id;
			}

			programmes
				.filter((p) => p.title?.trim())
				.forEach((programme, index) => {
					formData[`programmes[${index}][title]`] = programme.title;
					formData[`programmes[${index}][subtitle]`] = programme.subtitle || "";
					formData[`programmes[${index}][description]`] = programme.description || "";
					if (programme.image && programme.image instanceof File) {
						formData[`programme_images_${index}`] = programme.image;
					}
				});

			sections
				.filter((s) => s.title?.trim())
				.forEach((section, index) => {
					formData[`sections[${index}][title]`] = section.title;
					formData[`sections[${index}][description]`] = section.description || "";
					if (section.image && section.image instanceof File) {
						formData[`section_images_${index}`] = section.image;
					}
				});

			faqs
				.filter((f) => f.question?.trim())
				.forEach((faq, index) => {
					formData[`faqs[${index}][question]`] = faq.question;
					formData[`faqs[${index}][answer]`] = faq.answer || "";
				});

			beforePoints
				.filter((pt) => pt?.trim())
				.forEach((pt, index) => {
					formData[`beforePoints[${index}]`] = pt;
				});

			afterPoints
				.filter((pt) => pt?.trim())
				.forEach((pt, index) => {
					formData[`afterPoints[${index}]`] = pt;
				});

			appendStageImages(formData, stageImages);

			const response = await createPage({
				data: formData,
				user,
				pageId: isEdit ? template._id : undefined,
			});

			if (response.status === 200) {
				setSuccessMessage(
					isEdit ? "GBA page has been updated successfully!" : "GBA page has been created successfully!"
				);
				setTimeout(() => {
					navigate(Routespath.adminGBATemplates);
				}, 1500);
			} else {
				setFormError(response?.response?.data?.message || "Failed to save page. Please try again.");
			}
		} catch {
			setFormError("Failed to save page. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const addProgramme = () => setProgrammes([...programmes, emptyProgramme()]);
	const removeProgramme = (index) => {
		if (programmes.length > 1) setProgrammes(programmes.filter((_, i) => i !== index));
	};
	const updateProgramme = (index, field, value) => {
		setProgrammes(programmes.map((p, i) => (i === index ? { ...p, [field]: value } : p)));
	};

	const addFaq = () => setFaqs([...faqs, emptyFaq()]);
	const removeFaq = (index) => {
		if (faqs.length > 1) setFaqs(faqs.filter((_, i) => i !== index));
	};
	const updateFaq = (index, field, value) => {
		setFaqs(faqs.map((f, i) => (i === index ? { ...f, [field]: value } : f)));
	};

	const addSection = () => setSections([...sections, emptySection()]);
	const removeSection = (index) => {
		if (sections.length > 1) setSections(sections.filter((_, i) => i !== index));
	};
	const updateSection = (index, field, value) => {
		setSections(sections.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
	};

	const addBeforePoint = () => setBeforePoints([...beforePoints, ""]);
	const removeBeforePoint = (index) => {
		if (beforePoints.length > 1) setBeforePoints(beforePoints.filter((_, i) => i !== index));
	};
	const updateBeforePoint = (index, value) => {
		setBeforePoints(beforePoints.map((pt, i) => (i === index ? value : pt)));
	};

	const addAfterPoint = () => setAfterPoints([...afterPoints, ""]);
	const removeAfterPoint = (index) => {
		if (afterPoints.length > 1) setAfterPoints(afterPoints.filter((_, i) => i !== index));
	};
	const updateAfterPoint = (index, value) => {
		setAfterPoints(afterPoints.map((pt, i) => (i === index ? value : pt)));
	};

	return (
		<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
				<IconTemplate size={28} className="text-blue-600" />
				{isEdit ? "Edit GBA Page" : "Add New GBA Page"}
			</h1>
			<p className="text-gray-600 mb-6">
				{isEdit ? "Update GBA page configuration and content." : "Create a new GBA page for your website."}
			</p>

			<form onSubmit={handleSubmit} className="space-y-8" noValidate>
				{successMessage && (
					<div className="bg-green-100 border border-green-400 text-green-700 text-sm px-4 py-2 rounded mb-2">
						{successMessage}
					</div>
				)}
				{formError && (
					<div className="bg-red-100 border border-red-400 text-red-700 text-sm px-4 py-2 rounded mb-2">
						{formError}
					</div>
				)}

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Page Title</label>
					<input
						type="text"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="Enter page title"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						required
					/>
					<FieldCharCount value={title} />
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Page Slug</label>
					<input
						type="text"
						value={slug}
						onChange={(e) => setSlug(e.target.value)}
						placeholder="Enter page slug (optional — generated from title if empty)"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
					/>
					<p className="text-xs text-gray-500 mt-1">
						Used for page URL identification. Leave empty to auto-generate from title.
					</p>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Settings</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
							<input
								type="text"
								value={metatitle}
								onChange={(e) => setMetatitle(e.target.value)}
								placeholder="Enter meta title for SEO"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
							<FieldCharCount value={metatitle} />
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
							<textarea
								value={metadescription}
								onChange={(e) => setMetadescription(e.target.value)}
								placeholder="Enter meta description for SEO"
								rows={3}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
							/>
							<FieldCharCount value={metadescription} />
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
							<input
								type="text"
								value={metakeywords}
								onChange={(e) => setMetakeywords(e.target.value)}
								placeholder="Enter meta keywords separated by commas"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">Hero Section</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
							<input
								type="text"
								value={heroTitle}
								onChange={(e) => setHeroTitle(e.target.value)}
								placeholder="Enter hero section title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
							<input
								type="text"
								value={heroSubtitle}
								onChange={(e) => setHeroSubtitle(e.target.value)}
								placeholder="Enter hero section subtitle"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">Brands Section</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Brands Title</label>
							<input
								type="text"
								value={brandsTitle}
								onChange={(e) => setBrandsTitle(e.target.value)}
								placeholder="Enter brands section title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Brands Subtitle</label>
							<input
								type="text"
								value={brandsSubtitle}
								onChange={(e) => setBrandsSubtitle(e.target.value)}
								placeholder="Enter brands section subtitle"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-semibold text-gray-900">Explore Programmes</h3>
						<button
							type="button"
							onClick={addProgramme}
							className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
						>
							<IconPlus size={16} /> Add Programme
						</button>
					</div>
					<div className="space-y-4 mb-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Programmes Title</label>
							<input
								type="text"
								value={programmesTitle}
								onChange={(e) => setProgrammesTitle(e.target.value)}
								placeholder="Enter programmes section title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Programmes Subtitle</label>
							<input
								type="text"
								value={programmesSubtitle}
								onChange={(e) => setProgrammesSubtitle(e.target.value)}
								placeholder="Enter programmes section subtitle"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
					{programmes.map((programme, index) => (
						<div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
							<div className="flex items-center justify-between mb-3">
								<h4 className="text-sm font-medium text-gray-700">Programme {index + 1}</h4>
								{programmes.length > 1 && (
									<button
										type="button"
										onClick={() => removeProgramme(index)}
										className="text-red-600 hover:text-red-800"
									>
										<IconTrash size={16} />
									</button>
								)}
							</div>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-xs text-gray-600 mb-1">Image</label>
									<input
										type="file"
										accept="image/*"
										onChange={(e) => updateProgramme(index, "image", e.target.files[0])}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
									{programme.image && (
										<p className="text-xs text-gray-500 mt-1">
											{programme.image instanceof File ? programme.image.name : "New image selected"}
										</p>
									)}
									{programme.imageUrl && !programme.image && (
										<img src={programme.imageUrl} alt="Programme" className="mt-2 w-20 h-20 object-cover rounded" />
									)}
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Title</label>
									<input
										type="text"
										value={programme.title}
										onChange={(e) => updateProgramme(index, "title", e.target.value)}
										placeholder="Enter programme title"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Subtitle</label>
									<input
										type="text"
										value={programme.subtitle}
										onChange={(e) => updateProgramme(index, "subtitle", e.target.value)}
										placeholder="Enter programme subtitle"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Description</label>
									<textarea
										value={programme.description}
										onChange={(e) => updateProgramme(index, "description", e.target.value)}
										placeholder="Enter programme description"
										rows={3}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
									/>
								</div>
							</div>
						</div>
					))}
					<p className="text-xs text-gray-500">Programmes without a title are not saved.</p>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">About GBA Section</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">About Title</label>
							<input
								type="text"
								value={aboutTitle}
								onChange={(e) => setAboutTitle(e.target.value)}
								placeholder="Enter about section title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">About Subtitle</label>
							<input
								type="text"
								value={aboutSubtitle}
								onChange={(e) => setAboutSubtitle(e.target.value)}
								placeholder="Enter about section subtitle"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">About Content</label>
							<textarea
								value={aboutContent}
								onChange={(e) => setAboutContent(e.target.value)}
								placeholder="Enter about GBA content"
								rows={6}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
							/>
						</div>
					</div>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-between">
						<span>AI Twin Section</span>
						<label className="relative inline-flex items-center cursor-pointer">
							<input
								type="checkbox"
								checked={showAiTwin}
								onChange={(e) => setShowAiTwin(e.target.checked)}
								className="sr-only peer"
							/>
							<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
							<span className="ml-3 text-sm font-medium text-gray-700">
								{showAiTwin ? "Enabled" : "Disabled"}
							</span>
						</label>
					</h3>
					<p className="text-xs text-gray-500">
						Toggle to display or hide the AI Twin section on this GBA page.
					</p>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">Before vs. After Section</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
							<input
								type="text"
								value={beforeAfterTitle}
								onChange={(e) => setBeforeAfterTitle(e.target.value)}
								placeholder="e.g. BEFORE TRAINING VS. AFTER TRAINING"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Section Subtitle</label>
							<textarea
								value={beforeAfterSubtitle}
								onChange={(e) => setBeforeAfterSubtitle(e.target.value)}
								placeholder="Enter section description or subtitle"
								rows={3}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
							/>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
							{/* Before Card */}
							<div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
								<h4 className="text-sm font-semibold text-gray-900 mb-3">Card 1 (Before Card)</h4>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Heading</label>
									<input
										type="text"
										value={beforeHeading}
										onChange={(e) => setBeforeHeading(e.target.value)}
										placeholder="e.g. BEFORE TRAINING"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm mb-4"
									/>
								</div>
								
								<div>
									<div className="flex items-center justify-between mb-2">
										<label className="block text-xs text-gray-600 font-medium">Points</label>
										<button
											type="button"
											onClick={addBeforePoint}
											className="flex items-center gap-0.5 px-2 py-0.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-xs"
										>
											<IconPlus size={12} /> Add Point
										</button>
									</div>
									<div className="space-y-2">
										{beforePoints.map((pt, index) => (
											<div key={index} className="flex items-center gap-2">
												<input
													type="text"
													value={pt}
													onChange={(e) => updateBeforePoint(index, e.target.value)}
													placeholder={`Point ${index + 1}`}
													className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
												/>
												{beforePoints.length > 1 && (
													<button
														type="button"
														onClick={() => removeBeforePoint(index)}
														className="text-red-600 hover:text-red-800"
													>
														<IconTrash size={16} />
													</button>
												)}
											</div>
										))}
									</div>
								</div>
							</div>

							{/* After Card */}
							<div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
								<h4 className="text-sm font-semibold text-gray-900 mb-3">Card 2 (After Card)</h4>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Heading</label>
									<input
										type="text"
										value={afterHeading}
										onChange={(e) => setAfterHeading(e.target.value)}
										placeholder="e.g. AFTER TRAINING"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm mb-4"
									/>
								</div>
								
								<div>
									<div className="flex items-center justify-between mb-2">
										<label className="block text-xs text-gray-600 font-medium">Points</label>
										<button
											type="button"
											onClick={addAfterPoint}
											className="flex items-center gap-0.5 px-2 py-0.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-xs"
										>
											<IconPlus size={12} /> Add Point
										</button>
									</div>
									<div className="space-y-2">
										{afterPoints.map((pt, index) => (
											<div key={index} className="flex items-center gap-2">
												<input
													type="text"
													value={pt}
													onChange={(e) => updateAfterPoint(index, e.target.value)}
													placeholder={`Point ${index + 1}`}
													className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
												/>
												{afterPoints.length > 1 && (
													<button
														type="button"
														onClick={() => removeAfterPoint(index)}
														className="text-red-600 hover:text-red-800"
													>
														<IconTrash size={16} />
													</button>
												)}
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<StageImagesEditor rows={stageImages} setRows={setStageImages} />

				<div className="border border-gray-200 rounded-lg p-6">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-semibold text-gray-900">Dynamic Page Sections</h3>
						<button
							type="button"
							onClick={addSection}
							className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
						>
							<IconPlus size={16} /> Add Section
						</button>
					</div>
					<p className="text-xs text-gray-500 mb-4">
						Add multiple sections that alternate between image-left and image-right layouts.
					</p>
					{sections.map((section, index) => (
						<div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
							<div className="flex items-center justify-between mb-3">
								<h4 className="text-sm font-medium text-gray-700 font-bold">
									Section {index + 1} ({index % 2 === 0 ? "Image Left" : "Image Right"})
								</h4>
								{sections.length > 1 && (
									<button
										type="button"
										onClick={() => removeSection(index)}
										className="text-red-600 hover:text-red-800"
									>
										<IconTrash size={16} />
									</button>
								)}
							</div>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div className="md:col-span-2">
									<label className="block text-xs text-gray-600 mb-1">Heading</label>
									<input
										type="text"
										value={section.title}
										onChange={(e) => updateSection(index, "title", e.target.value)}
										placeholder="Enter section heading"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
								</div>
								<div className="md:col-span-2">
									<label className="block text-xs text-gray-600 mb-1">Description</label>
									<textarea
										value={section.description}
										onChange={(e) => updateSection(index, "description", e.target.value)}
										placeholder="Enter section description"
										rows={4}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
									/>
								</div>
								<div className="md:col-span-2">
									<label className="block text-xs text-gray-600 mb-1">Image</label>
									<input
										type="file"
										accept="image/*"
										onChange={(e) => updateSection(index, "image", e.target.files[0])}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
									{section.image && (
										<p className="text-xs text-gray-500 mt-1">
											{section.image instanceof File ? section.image.name : "New image selected"}
										</p>
									)}
									{section.imageUrl && !section.image && (
										<img src={section.imageUrl} alt="Section" className="mt-2 w-32 h-20 object-cover rounded" />
									)}
								</div>
							</div>
						</div>
					))}
					<p className="text-xs text-gray-500">Sections without a title are not saved.</p>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-semibold text-gray-900">FAQ Section</h3>
						<button
							type="button"
							onClick={addFaq}
							className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
						>
							<IconPlus size={16} /> Add FAQ
						</button>
					</div>
					<div className="space-y-4 mb-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Title</label>
							<input
								type="text"
								value={faqTitle}
								onChange={(e) => setFaqTitle(e.target.value)}
								placeholder="Enter FAQ section title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Subtitle</label>
							<input
								type="text"
								value={faqSubtitle}
								onChange={(e) => setFaqSubtitle(e.target.value)}
								placeholder="Enter FAQ section subtitle"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
					{faqs.map((faq, index) => (
						<div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
							<div className="flex items-center justify-between mb-3">
								<h4 className="text-sm font-medium text-gray-700">FAQ {index + 1}</h4>
								{faqs.length > 1 && (
									<button
										type="button"
										onClick={() => removeFaq(index)}
										className="text-red-600 hover:text-red-800"
									>
										<IconTrash size={16} />
									</button>
								)}
							</div>
							<div className="space-y-4">
								<div>
									<label className="block text-xs text-gray-600 mb-1">Question</label>
									<input
										type="text"
										value={faq.question}
										onChange={(e) => updateFaq(index, "question", e.target.value)}
										placeholder="Enter FAQ question"
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
									/>
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Answer</label>
									<textarea
										value={faq.answer}
										onChange={(e) => updateFaq(index, "answer", e.target.value)}
										placeholder="Enter FAQ answer"
										rows={3}
										className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
									/>
								</div>
							</div>
						</div>
					))}
					<p className="text-xs text-gray-500">FAQs without a question are not saved.</p>
				</div>

				<div className="border border-gray-200 rounded-lg p-6">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">Structured Data (JSON-LD)</h3>
					<div className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Article Schema</label>
							<textarea
								value={articleSchema}
								onChange={(e) => setArticleSchema(e.target.value)}
								placeholder="Paste article JSON-LD content"
								rows={4}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Schema</label>
							<textarea
								value={faqSchema}
								onChange={(e) => setFaqSchema(e.target.value)}
								placeholder="Paste FAQ JSON-LD content"
								rows={4}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">How-To Schema</label>
							<textarea
								value={howToSchema}
								onChange={(e) => setHowToSchema(e.target.value)}
								placeholder="Paste how-to JSON-LD content"
								rows={4}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none font-mono text-sm"
							/>
						</div>
					</div>
				</div>

				<div className="pt-4">
					<button
						type="submit"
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
							? isEdit
								? "Saving..."
								: "Creating..."
							: isEdit
								? "Save GBA Page"
								: "Create GBA Page"}
					</button>
				</div>
			</form>
		</div>
	);
}
