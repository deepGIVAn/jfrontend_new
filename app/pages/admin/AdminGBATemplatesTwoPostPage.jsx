/* eslint-disable */
import { useState } from "react";
import clsx from "clsx";
import { IconTemplate, IconPlus, IconTrash } from "@tabler/icons-react";
import { useNavigate, useRouteLoaderData } from "react-router";
import { Routespath } from "../../lib/routes";
import { useGbaTemplateService } from "../../services/gbaTemplateService";
import { SimpleEditor } from "../../components/tiptap-templates/simple/simple-editor";
import FieldCharCount from "../../components/admin/FieldCharCount";

const emptyCourse = () => ({ title: "", description: "" });
const emptyProgramme = () => ({ title: "", description: "", bullets: [""] });
const emptyFaq = () => ({ question: "", answer: "" });

export default function AdminGBATemplatesTwoPostPage({ template = null }) {
	const isEdit = template && template._id ? true : false;
	const navigate = useNavigate();
	const { user } = useRouteLoaderData("routes/admin");
	const { createPage } = useGbaTemplateService();

	// Core Metadata states
	const [title, setTitle] = useState(template ? template.title : "");
	const [slug, setSlug] = useState(template ? template.slug : "");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [formError, setFormError] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	// Section Toggle states
	const [showRoiStats, setShowRoiStats] = useState(template ? template.showRoiStats !== false : true);
	const [showTrainingChallenges, setShowTrainingChallenges] = useState(template ? template.showTrainingChallenges !== false : true);
	const [showFutureWorkforce, setShowFutureWorkforce] = useState(template ? template.showFutureWorkforce !== false : true);
	const [showTrainingProgrammes, setShowTrainingProgrammes] = useState(template ? template.showTrainingProgrammes !== false : true);
	const [showTrainingFormats, setShowTrainingFormats] = useState(template ? template.showTrainingFormats !== false : true);

	// SEO states
	const [metatitle, setMetatitle] = useState(template?.metatitle || "");
	const [metadescription, setMetadescription] = useState(template?.metadescription || "");
	const [metakeywords, setMetakeywords] = useState(template?.metakeywords || "");

	// Hero Section states
	const [heroTitle, setHeroTitle] = useState(template?.heroTitle || "");
	const [heroSubtitle, setHeroSubtitle] = useState(template?.heroSubtitle || "");
	const [heroLabel, setHeroLabel] = useState(template?.heroLabel || "");
	const [heroBgImageFile, setHeroBgImageFile] = useState(null);
	const [heroBgImageUrl, setHeroBgImageUrl] = useState(template?.heroBgImage || "");
	const [heroInputKey, setHeroInputKey] = useState(0);
	const [heroCtaText1, setHeroCtaText1] = useState(template?.heroCtaText1 || "");
	const [heroCtaLink1, setHeroCtaLink1] = useState(template?.heroCtaLink1 || "");
	const [heroCtaText2, setHeroCtaText2] = useState(template?.heroCtaText2 || "");
	const [heroCtaLink2, setHeroCtaLink2] = useState(template?.heroCtaLink2 || "");

	// Brands states
	const [brandsTitle, setBrandsTitle] = useState(template?.brandsTitle || "");
	const [brandsSubtitle, setBrandsSubtitle] = useState(template?.brandsSubtitle || "");

	// ROI Stats states (Exactly 3 cards)
	const [roiTitle, setRoiTitle] = useState(template?.roiTitle || "");
	const [roiSubtitle, setRoiSubtitle] = useState(template?.roiSubtitle || "");
	const [roiCards, setRoiCards] = useState(
		template?.roiCards?.length === 3 
			? template.roiCards 
			: [
					{ title: "", description: "", iconUrl: "" },
					{ title: "", description: "", iconUrl: "" },
					{ title: "", description: "", iconUrl: "" }
				]
	);
	const [roiCardImageFiles, setRoiCardImageFiles] = useState([null, null, null]);
	const [roiInputKeys, setRoiInputKeys] = useState([0, 0, 0]);

	// Training Challenges states
	const [challengesTitle, setChallengesTitle] = useState(template?.challengesTitle || "");
	const [challengesSubtitle, setChallengesSubtitle] = useState(template?.challengesSubtitle || "");
	const [challengesCtaText, setChallengesCtaText] = useState(template?.challengesCtaText || "");
	const [challengesCtaButtonText, setChallengesCtaButtonText] = useState(template?.challengesCtaButtonText || "");
	const [challengesCtaButtonLink, setChallengesCtaButtonLink] = useState(template?.challengesCtaButtonLink || "");
	const [challengesCards, setChallengesCards] = useState(
		template?.challengesCards?.length === 6 
			? template.challengesCards 
			: [
					{ num: "01", title: "Lead with confidence", desc: "Help managers create clarity, guide teams and lead through change.", iconUrl: "" },
					{ num: "02", title: "Use AI effectively", desc: "Equip employees with practical AI skills for productivity and decision-making.", iconUrl: "" },
					{ num: "03", title: "Sell with impact", desc: "Build stronger sales conversations, trust, influence and customer value.", iconUrl: "" },
					{ num: "04", title: "Communicate clearly", desc: "Help teams present ideas, influence stakeholders and collaborate better.", iconUrl: "" },
					{ num: "05", title: "Improve CX", desc: "Strengthen service mindset, customer conversations and brand-aligned experiences.", iconUrl: "" },
					{ num: "06", title: "Build brand alignment", desc: "Help employees understand, live and represent the brand consistently.", iconUrl: "" }
				]
	);
	const [challengeCardImageFiles, setChallengeCardImageFiles] = useState([null, null, null, null, null, null]);
	const [challengeInputKeys, setChallengeInputKeys] = useState([0, 0, 0, 0, 0, 0]);

	const [pathwaysTitle, setPathwaysTitle] = useState(template?.pathwaysTitle || "");
	const [pathwaysSubtitle, setPathwaysSubtitle] = useState(template?.pathwaysSubtitle || "");

	// Pathways states (Exactly 2 columns)
	const [pathways, setPathways] = useState(
		template?.pathways?.length === 2 
			? template.pathways 
			: [
					{ title: "", subtitle: "", ctaText: "", ctaLink: "", imageUrl: "", courses: [emptyCourse()] },
					{ title: "", subtitle: "", ctaText: "", ctaLink: "", imageUrl: "", courses: [emptyCourse()] }
				]
	);
	const [pathwayImageFiles, setPathwayImageFiles] = useState([null, null]);
	const [pathwayInputKeys, setPathwayInputKeys] = useState([0, 0]);

	// Programmes Section states (Dynamic list)
	const [programmesTitle, setProgrammesTitle] = useState(template?.programmesTitle || "");
	const [programmesSubtitle, setProgrammesSubtitle] = useState(template?.programmesSubtitle || "");
	const [programmes, setProgrammes] = useState(
		template?.programmes?.length ? template.programmes : [emptyProgramme()]
	);
	const [programmeImageFiles, setProgrammeImageFiles] = useState(() => (template?.programmes?.length ? template.programmes.map(() => null) : [null]));
	const [programmeInputKeys, setProgrammeInputKeys] = useState(() => (template?.programmes?.length ? template.programmes.map(() => 0) : [0]));

	// About Jerome states
	const [aboutTitle, setAboutTitle] = useState(template?.aboutTitle || "");
	const [aboutSubtitle, setAboutSubtitle] = useState(template?.aboutSubtitle || "");
	const [aboutContent, setAboutContent] = useState(template?.aboutContent || "");

	// Enquiry Form states
	const [enquiryTitle, setEnquiryTitle] = useState(template?.enquiryTitle || "");
	const [enquirySubtitle, setEnquirySubtitle] = useState(template?.enquirySubtitle || "");

	// FAQ Section states
	const [faqTitle, setFaqTitle] = useState(template?.faqTitle || "");
	const [faqSubtitle, setFaqSubtitle] = useState(template?.faqSubtitle || "");
	const [faqs, setFaqs] = useState(template?.faqs?.length ? template.faqs : [emptyFaq()]);

	// JSON-LD states
	const [articleSchema, setArticleSchema] = useState(template?.articleSchema || "");
	const [faqSchema, setFaqSchema] = useState(template?.faqSchema || "");
	const [howToSchema, setHowToSchema] = useState(template?.howToSchema || "");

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
			const formData = {};
			formData['title'] = title;
			formData['slug'] = slug;
			formData['templateType'] = "TemplateTwo";
			formData['showRoiStats'] = showRoiStats;
			formData['showTrainingChallenges'] = showTrainingChallenges;
			formData['showFutureWorkforce'] = showFutureWorkforce;
			formData['showTrainingProgrammes'] = showTrainingProgrammes;
			formData['showTrainingFormats'] = showTrainingFormats;
			formData['metatitle'] = metatitle;
			formData['metadescription'] = metadescription;
			formData['metakeywords'] = metakeywords;

			formData['heroTitle'] = heroTitle;
			formData['heroSubtitle'] = heroSubtitle;
			formData['heroLabel'] = heroLabel;
			formData['heroCtaText1'] = heroCtaText1;
			formData['heroCtaLink1'] = heroCtaLink1;
			formData['heroCtaText2'] = heroCtaText2;
			formData['heroCtaLink2'] = heroCtaLink2;

			formData['brandsTitle'] = brandsTitle;
			formData['brandsSubtitle'] = brandsSubtitle;

			formData['roiTitle'] = roiTitle;
			formData['roiSubtitle'] = roiSubtitle;

			formData['challengesTitle'] = challengesTitle;
			formData['challengesSubtitle'] = challengesSubtitle;
			formData['challengesCtaText'] = challengesCtaText;
			formData['challengesCtaButtonText'] = challengesCtaButtonText;
			formData['challengesCtaButtonLink'] = challengesCtaButtonLink;
			formData['pathwaysTitle'] = pathwaysTitle;
			formData['pathwaysSubtitle'] = pathwaysSubtitle;

			formData['programmesTitle'] = programmesTitle;
			formData['programmesSubtitle'] = programmesSubtitle;

			formData['aboutTitle'] = aboutTitle;
			formData['aboutSubtitle'] = aboutSubtitle;
			formData['aboutContent'] = aboutContent;

			formData['enquiryTitle'] = enquiryTitle;
			formData['enquirySubtitle'] = enquirySubtitle;

			formData['faqTitle'] = faqTitle;
			formData['faqSubtitle'] = faqSubtitle;

			formData['articleSchema'] = articleSchema;
			formData['faqSchema'] = faqSchema;
			formData['howToSchema'] = howToSchema;

			if (isEdit) {
				formData['page_id'] = template._id;
			}

			// Add files and image states
			if (heroBgImageFile) {
				formData['hero_bg_image'] = heroBgImageFile;
			} else if (!heroBgImageUrl) {
				formData['heroBgImage'] = "";
				formData['remove_hero_bg_image'] = "1";
			} else {
				formData['heroBgImage'] = heroBgImageUrl;
			}

			// Add ROI cards
			roiCards.forEach((card, index) => {
				formData[`roiCards[${index}][title]`] = card.title;
				formData[`roiCards[${index}][description]`] = card.description;
				formData[`roiCards[${index}][iconUrl]`] = card.iconUrl || "";
				if (roiCardImageFiles[index]) {
					formData[`roi_card_images_${index}`] = roiCardImageFiles[index];
				} else if (!card.iconUrl) {
					formData[`remove_roi_card_image_${index}`] = "1";
				}
			});

			// Add Pathways
			pathways.forEach((pathway, index) => {
				formData[`pathways[${index}][title]`] = pathway.title;
				formData[`pathways[${index}][subtitle]`] = pathway.subtitle;
				formData[`pathways[${index}][ctaText]`] = pathway.ctaText;
				formData[`pathways[${index}][ctaLink]`] = pathway.ctaLink;
				formData[`pathways[${index}][imageUrl]`] = pathway.imageUrl || "";
				
				if (pathwayImageFiles[index]) {
					formData[`pathway_images_${index}`] = pathwayImageFiles[index];
				} else if (!pathway.imageUrl) {
					formData[`remove_pathway_image_${index}`] = "1";
				}

				// Add Pathway Courses
				pathway.courses.forEach((course, cIndex) => {
					formData[`pathways[${index}][courses][${cIndex}][title]`] = course.title;
					formData[`pathways[${index}][courses][${cIndex}][description]`] = course.description;
				});
			});

			// Add Programmes
			// Pair each programme with its chosen image before dropping blank ones, so the
			// image stays with its own programme when an earlier row is empty.
			programmes
				.map((prog, originalIndex) => ({ prog, imageFile: programmeImageFiles[originalIndex] }))
				.filter(({ prog }) => prog.title?.trim())
				.forEach(({ prog, imageFile }, index) => {
					formData[`programmes[${index}][title]`] = prog.title;
					formData[`programmes[${index}][description]`] = prog.description;
					formData[`programmes[${index}][imageUrl]`] = prog.imageUrl || "";
					
					if (imageFile) {
						formData[`programme_images_${index}`] = imageFile;
					} else if (!prog.imageUrl) {
						formData[`remove_programme_image_${index}`] = "1";
					}

					// Add Bullets
					prog.bullets.forEach((bullet, bIndex) => {
						formData[`programmes[${index}][bullets][${bIndex}]`] = bullet;
					});
				});

			// Add FAQs
			faqs
				.filter(f => f.question?.trim())
				.forEach((faq, index) => {
					formData[`faqs[${index}][question]`] = faq.question;
					formData[`faqs[${index}][answer]`] = faq.answer;
				});

			// Add Challenge Cards
			challengesCards.forEach((card, index) => {
				formData[`challengesCards[${index}][num]`] = card.num;
				formData[`challengesCards[${index}][title]`] = card.title;
				formData[`challengesCards[${index}][desc]`] = card.desc;
				formData[`challengesCards[${index}][iconUrl]`] = card.iconUrl || "";
				if (challengeCardImageFiles[index]) {
					formData[`challenge_card_images_${index}`] = challengeCardImageFiles[index];
				} else if (!card.iconUrl) {
					formData[`remove_challenge_card_image_${index}`] = "1";
				}
			});

			const response = await createPage({
				data: formData,
				user,
				pageId: isEdit ? template._id : undefined,
				templateType: "TemplateTwo"
			});

			if (response.status === 200) {
				setSuccessMessage(
					isEdit ? "GBA Template Two page has been updated successfully!" : "GBA Template Two page has been created successfully!"
				);
				setTimeout(() => {
					navigate(Routespath.adminGBATemplates);
				}, 1500);
			} else {
				setFormError(response?.response?.data?.message || "Failed to save page. Please try again.");
			}
		} catch (error) {
			console.error("Save error:", error);
			setFormError("Failed to save page. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	// Hero image removal
	const handleRemoveHeroBgImage = () => {
		setHeroBgImageFile(null);
		setHeroBgImageUrl("");
		setHeroInputKey((prev) => prev + 1);
	};

	// ROI state updates
	const updateRoiCard = (index, field, value) => {
		setRoiCards(roiCards.map((c, i) => i === index ? { ...c, [field]: value } : c));
	};
	const handleRoiImageChange = (index, file) => {
		const newFiles = [...roiCardImageFiles];
		newFiles[index] = file;
		setRoiCardImageFiles(newFiles);
	};
	const handleRemoveRoiImage = (index) => {
		const newFiles = [...roiCardImageFiles];
		newFiles[index] = null;
		setRoiCardImageFiles(newFiles);
		setRoiCards(roiCards.map((c, i) => i === index ? { ...c, iconUrl: "" } : c));
		setRoiInputKeys((prev) => prev.map((k, i) => (i === index ? k + 1 : k)));
	};

	// Challenge Cards state updates
	const updateChallengeCard = (index, field, value) => {
		setChallengesCards(challengesCards.map((c, i) => i === index ? { ...c, [field]: value } : c));
	};
	const handleChallengeImageChange = (index, file) => {
		const newFiles = [...challengeCardImageFiles];
		newFiles[index] = file;
		setChallengeCardImageFiles(newFiles);
	};
	const handleRemoveChallengeImage = (index) => {
		const newFiles = [...challengeCardImageFiles];
		newFiles[index] = null;
		setChallengeCardImageFiles(newFiles);
		setChallengesCards(challengesCards.map((c, i) => i === index ? { ...c, iconUrl: "" } : c));
		setChallengeInputKeys((prev) => prev.map((k, i) => (i === index ? k + 1 : k)));
	};

	// Pathways state updates
	const updatePathway = (index, field, value) => {
		setPathways(pathways.map((p, i) => i === index ? { ...p, [field]: value } : p));
	};
	const handlePathwayImageChange = (index, file) => {
		const newFiles = [...pathwayImageFiles];
		newFiles[index] = file;
		setPathwayImageFiles(newFiles);
	};
	const handleRemovePathwayImage = (index) => {
		const newFiles = [...pathwayImageFiles];
		newFiles[index] = null;
		setPathwayImageFiles(newFiles);
		setPathways(pathways.map((p, i) => i === index ? { ...p, imageUrl: "" } : p));
		setPathwayInputKeys((prev) => prev.map((k, i) => (i === index ? k + 1 : k)));
	};
	const addPathwayCourse = (pIndex) => {
		setPathways(pathways.map((p, i) => i === pIndex ? { ...p, courses: [...p.courses, emptyCourse()] } : p));
	};
	const removePathwayCourse = (pIndex, cIndex) => {
		setPathways(pathways.map((p, i) => {
			if (i === pIndex && p.courses.length > 1) {
				return { ...p, courses: p.courses.filter((_, ci) => ci !== cIndex) };
			}
			return p;
		}));
	};
	const updatePathwayCourse = (pIndex, cIndex, field, value) => {
		setPathways(pathways.map((p, i) => {
			if (i === pIndex) {
				return {
					...p,
					courses: p.courses.map((course, ci) => ci === cIndex ? { ...course, [field]: value } : course)
				};
			}
			return p;
		}));
	};

	// Programmes dynamic list state updates
	const addProgrammeItem = () => {
		setProgrammes([...programmes, emptyProgramme()]);
		setProgrammeImageFiles([...programmeImageFiles, null]);
		setProgrammeInputKeys([...programmeInputKeys, 0]);
	};
	const removeProgrammeItem = (index) => {
		if (programmes.length > 1) {
			setProgrammes(programmes.filter((_, i) => i !== index));
			setProgrammeImageFiles(programmeImageFiles.filter((_, i) => i !== index));
			setProgrammeInputKeys(programmeInputKeys.filter((_, i) => i !== index));
		}
	};
	const handleProgrammeImageChange = (index, file) => {
		const newFiles = [...programmeImageFiles];
		newFiles[index] = file;
		setProgrammeImageFiles(newFiles);
	};
	const handleRemoveProgrammeImage = (index) => {
		const newFiles = [...programmeImageFiles];
		newFiles[index] = null;
		setProgrammeImageFiles(newFiles);
		setProgrammes(programmes.map((p, i) => i === index ? { ...p, imageUrl: "" } : p));
		setProgrammeInputKeys((prev) => prev.map((k, i) => (i === index ? k + 1 : k)));
	};
	const updateProgrammeItem = (index, field, value) => {
		setProgrammes(programmes.map((p, i) => i === index ? { ...p, [field]: value } : p));
	};
	const addProgrammeBullet = (pIndex) => {
		setProgrammes(programmes.map((p, i) => i === pIndex ? { ...p, bullets: [...p.bullets, ""] } : p));
	};
	const removeProgrammeBullet = (pIndex, bIndex) => {
		setProgrammes(programmes.map((p, i) => {
			if (i === pIndex && p.bullets.length > 1) {
				return { ...p, bullets: p.bullets.filter((_, bi) => bi !== bIndex) };
			}
			return p;
		}));
	};
	const updateProgrammeBullet = (pIndex, bIndex, value) => {
		setProgrammes(programmes.map((p, i) => {
			if (i === pIndex) {
				return {
					...p,
					bullets: p.bullets.map((bullet, bi) => bi === bIndex ? value : bullet)
				};
			}
			return p;
		}));
	};

	// FAQs state updates
	const addFaq = () => setFaqs([...faqs, emptyFaq()]);
	const removeFaq = (index) => {
		if (faqs.length > 1) setFaqs(faqs.filter((_, i) => i !== index));
	};
	const updateFaq = (index, field, value) => {
		setFaqs(faqs.map((f, i) => i === index ? { ...f, [field]: value } : f));
	};

	return (
		<div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
			<h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
				<IconTemplate size={28} className="text-blue-600" />
				{isEdit ? "Edit GBA Page (Template Two)" : "Add New GBA Page (Template Two)"}
			</h1>
			<p className="text-gray-600 mb-6">
				{isEdit ? "Update GBA Template Two page configuration." : "Create a new GBA Template Two landing page."}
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

				{/* Metadata & SEO */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">Metadata & SEO Settings</h3>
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
							placeholder="Enter page slug"
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							required
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
							<label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
							<input
								type="text"
								value={metakeywords}
								onChange={(e) => setMetakeywords(e.target.value)}
								placeholder="Keywords, separated, by, commas"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
						<textarea
							value={metadescription}
							onChange={(e) => setMetadescription(e.target.value)}
							placeholder="Enter meta description"
							rows={3}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
						/>
						<FieldCharCount value={metadescription} />
					</div>
				</div>

				{/* Hero Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">Hero Section Customizations</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
							<input
								type="text"
								value={heroTitle}
								onChange={(e) => setHeroTitle(e.target.value)}
								placeholder="Hero headline"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
							<input
								type="text"
								value={heroSubtitle}
								onChange={(e) => setHeroSubtitle(e.target.value)}
								placeholder="Hero description"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Pill Label</label>
							<input
								type="text"
								value={heroLabel}
								onChange={(e) => setHeroLabel(e.target.value)}
								placeholder="e.g. CORPORATE TRAINING SINGAPORE"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Hero Background Image</label>
							<input
								key={heroInputKey}
								type="file"
								accept="image/*"
								onChange={(e) => setHeroBgImageFile(e.target.files[0] || null)}
								className="w-full px-4 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
							/>
							{(heroBgImageFile || heroBgImageUrl) && (
								<div className="mt-2 flex items-center gap-3">
									<img
										src={heroBgImageFile ? URL.createObjectURL(heroBgImageFile) : heroBgImageUrl}
										alt="Hero BG"
										className="w-24 h-16 object-cover rounded border border-gray-300 shadow-sm"
									/>
									<button
										type="button"
										onClick={handleRemoveHeroBgImage}
										className="px-2.5 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 border border-red-200 rounded-md flex items-center gap-1 transition-colors font-medium cursor-pointer"
										title="Remove Image"
									>
										<IconTrash size={14} /> Remove
									</button>
								</div>
							)}
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-100 pt-4">
						<div>
							<h4 className="text-sm font-semibold text-gray-800 mb-2">Button 1 (Red Button)</h4>
							<div className="space-y-2">
								<input
									type="text"
									value={heroCtaText1}
									onChange={(e) => setHeroCtaText1(e.target.value)}
									placeholder="Text (e.g. REQUEST PROPOSAL)"
									className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
								/>
								<input
									type="text"
									value={heroCtaLink1}
									onChange={(e) => setHeroCtaLink1(e.target.value)}
									placeholder="Link (e.g. #contact-form)"
									className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
								/>
							</div>
						</div>
						<div>
							<h4 className="text-sm font-semibold text-gray-800 mb-2">Button 2 (Black Button)</h4>
							<div className="space-y-2">
								<input
									type="text"
									value={heroCtaText2}
									onChange={(e) => setHeroCtaText2(e.target.value)}
									placeholder="Text (e.g. VIEW PROGRAMMES)"
									className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
								/>
								<input
									type="text"
									value={heroCtaLink2}
									onChange={(e) => setHeroCtaLink2(e.target.value)}
									placeholder="Link (e.g. #programmes)"
									className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
								/>
							</div>
						</div>
					</div>
				</div>

				{/* Brands Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">Brands Section</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

				{/* ROI Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
						<h3 className="text-lg font-semibold text-gray-900">ROI Stats Section</h3>
						<label className="flex items-center gap-2 cursor-pointer select-none">
							<input
								type="checkbox"
								checked={showRoiStats}
								onChange={(e) => setShowRoiStats(e.target.checked)}
								className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<span className="text-sm font-semibold text-gray-700">Enable Section</span>
						</label>
					</div>

					{showRoiStats && (
						<>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
									<input
										type="text"
										value={roiTitle}
										onChange={(e) => setRoiTitle(e.target.value)}
										placeholder="e.g. Corporate training built for real business needs."
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Description</label>
									<input
										type="text"
										value={roiSubtitle}
										onChange={(e) => setRoiSubtitle(e.target.value)}
										placeholder="Enter section description text"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
								{roiCards.map((card, idx) => (
									<div key={idx} className="border border-gray-150 rounded-lg p-4 space-y-3 bg-gray-50">
										<h4 className="text-sm font-semibold text-gray-800">ROI Card {idx + 1}</h4>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Card Title</label>
											<input
												type="text"
												value={card.title}
												onChange={(e) => updateRoiCard(idx, "title", e.target.value)}
												placeholder="e.g. Clarify the business need"
												className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm bg-white"
											/>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Card Description</label>
											<textarea
												value={card.description}
												onChange={(e) => updateRoiCard(idx, "description", e.target.value)}
												placeholder="Card content"
												rows={3}
												className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm resize-none bg-white"
											/>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Icon Upload</label>
											<input
												key={roiInputKeys[idx]}
												type="file"
												accept="image/*"
												onChange={(e) => handleRoiImageChange(idx, e.target.files[0] || null)}
												className="w-full text-xs"
											/>
											{(roiCardImageFiles[idx] || card.iconUrl) && (
												<div className="mt-2 flex items-center gap-2">
													<img
														src={roiCardImageFiles[idx] ? URL.createObjectURL(roiCardImageFiles[idx]) : card.iconUrl}
														alt="Card Icon"
														className="w-8 h-8 object-contain rounded border border-gray-200 p-0.5 bg-white shadow-sm"
													/>
													<button
														type="button"
														onClick={() => handleRemoveRoiImage(idx)}
														className="px-2 py-0.5 text-[11px] text-red-600 hover:text-red-800 hover:bg-red-50 border border-red-200 rounded flex items-center gap-0.5 transition-colors cursor-pointer"
														title="Remove Icon"
													>
														<IconTrash size={12} /> Remove
													</button>
												</div>
											)}
										</div>
									</div>
								))}
							</div>
						</>
					)}
				</div>

				{/* Training Challenges Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
						<h3 className="text-lg font-semibold text-gray-900">Training Challenges Section</h3>
						<label className="flex items-center gap-2 cursor-pointer select-none">
							<input
								type="checkbox"
								checked={showTrainingChallenges}
								onChange={(e) => setShowTrainingChallenges(e.target.checked)}
								className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<span className="text-sm font-semibold text-gray-700">Enable Section</span>
						</label>
					</div>

					{showTrainingChallenges && (
						<>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
									<input
										type="text"
										value={challengesTitle}
										onChange={(e) => setChallengesTitle(e.target.value)}
										placeholder="e.g. What do you need your people to do better?"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Description Subtitle</label>
									<input
										type="text"
										value={challengesSubtitle}
										onChange={(e) => setChallengesSubtitle(e.target.value)}
										placeholder="Section copy"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
							</div>

							<div className="border-t border-gray-100 pt-4 space-y-3">
								<h4 className="text-sm font-semibold text-gray-800">CTA Panel Customization</h4>
								<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
									<div>
										<label className="block text-xs text-gray-600 mb-1">CTA Heading Text</label>
										<input
											type="text"
											value={challengesCtaText}
											onChange={(e) => setChallengesCtaText(e.target.value)}
											placeholder="e.g. Let us help you build a future-ready..."
											className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
										/>
									</div>
									<div>
										<label className="block text-xs text-gray-600 mb-1">Button Text</label>
										<input
											type="text"
											value={challengesCtaButtonText}
											onChange={(e) => setChallengesCtaButtonText(e.target.value)}
											placeholder="e.g. EXPLORE TRAINING SOLUTIONS"
											className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
										/>
									</div>
									<div>
										<label className="block text-xs text-gray-600 mb-1">Button Link</label>
										<input
											type="text"
											value={challengesCtaButtonLink}
											onChange={(e) => setChallengesCtaButtonLink(e.target.value)}
											placeholder="e.g. #contact-form"
											className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
										/>
									</div>
								</div>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
								{challengesCards.map((card, idx) => (
									<div key={idx} className="border border-gray-150 rounded-lg p-4 space-y-3 bg-gray-50">
										<div className="flex justify-between items-center">
											<h4 className="text-sm font-semibold text-gray-800">Card {idx + 1}</h4>
											<span className="text-xs text-gray-400 font-mono">Num: {card.num}</span>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Card Title</label>
											<input
												type="text"
												value={card.title}
												onChange={(e) => updateChallengeCard(idx, "title", e.target.value)}
												placeholder="Card Title"
												className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm bg-white"
											/>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Card Description</label>
											<textarea
												value={card.desc}
												onChange={(e) => updateChallengeCard(idx, "desc", e.target.value)}
												placeholder="Card description"
												rows={3}
												className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm resize-none bg-white"
											/>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Icon Upload</label>
											<input
												key={challengeInputKeys[idx]}
												type="file"
												accept="image/*"
												onChange={(e) => handleChallengeImageChange(idx, e.target.files[0] || null)}
												className="w-full text-xs"
											/>
											{(challengeCardImageFiles[idx] || card.iconUrl) && (
												<div className="mt-2 flex items-center gap-2">
													<img
														src={challengeCardImageFiles[idx] ? URL.createObjectURL(challengeCardImageFiles[idx]) : card.iconUrl}
														alt="Card Icon"
														className="w-8 h-8 object-contain rounded border border-gray-200 p-0.5 bg-white shadow-sm"
													/>
													<button
														type="button"
														onClick={() => handleRemoveChallengeImage(idx)}
														className="px-2 py-0.5 text-[11px] text-red-600 hover:text-red-800 hover:bg-red-50 border border-red-200 rounded flex items-center gap-0.5 transition-colors cursor-pointer"
														title="Remove Icon"
													>
														<IconTrash size={12} /> Remove
													</button>
												</div>
											)}
										</div>
									</div>
								))}
							</div>
						</>
					)}
				</div>

				{/* Pathways Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-6">
					<div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
						<h3 className="text-lg font-semibold text-gray-900">Future Workforce Pathways (2 Columns)</h3>
						<label className="flex items-center gap-2 cursor-pointer select-none">
							<input
								type="checkbox"
								checked={showFutureWorkforce}
								onChange={(e) => setShowFutureWorkforce(e.target.checked)}
								className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<span className="text-sm font-semibold text-gray-700">Enable Section</span>
						</label>
					</div>

					{showFutureWorkforce && (
						<>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b border-gray-100">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
									<input
										type="text"
										value={pathwaysTitle}
										onChange={(e) => setPathwaysTitle(e.target.value)}
										placeholder="e.g. BUILD A FUTURE-READY, BRAND-DRIVEN WORKFORCE"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Subtitle</label>
									<textarea
										value={pathwaysSubtitle}
										onChange={(e) => setPathwaysSubtitle(e.target.value)}
										placeholder="Section copy description"
										rows={2}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
									/>
								</div>
							</div>
							
							<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
								{pathways.map((pathway, pIdx) => (
									<div key={pIdx} className="border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50">
										<h4 className="text-sm font-bold text-gray-800">Column {pIdx + 1}</h4>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Title</label>
											<input
												type="text"
												value={pathway.title}
												onChange={(e) => updatePathway(pIdx, "title", e.target.value)}
												placeholder="e.g. A.I. & FUTURE SKILLS"
												className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
											/>
										</div>
										<div>
											<label className="block text-xs text-gray-600 mb-1">Subtitle Description</label>
											<textarea
												value={pathway.subtitle}
												onChange={(e) => updatePathway(pIdx, "subtitle", e.target.value)}
												placeholder="Pathway short description"
												rows={2}
												className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm resize-none bg-white"
											/>
										</div>
										
										<div className="grid grid-cols-2 gap-2">
											<div>
												<label className="block text-xs text-gray-600 mb-1">Button Text</label>
												<input
													type="text"
													value={pathway.ctaText}
													onChange={(e) => updatePathway(pIdx, "ctaText", e.target.value)}
													placeholder="e.g. EXPLORE A.I. COURSES"
													className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
												/>
											</div>
											<div>
												<label className="block text-xs text-gray-600 mb-1">Button Link</label>
												<input
													type="text"
													value={pathway.ctaLink}
													onChange={(e) => updatePathway(pIdx, "ctaLink", e.target.value)}
													placeholder="e.g. #contact-form"
													className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
												/>
											</div>
										</div>

										<div>
											<label className="block text-xs text-gray-600 mb-1">Banner Image</label>
											<input
												key={pathwayInputKeys[pIdx]}
												type="file"
												accept="image/*"
												onChange={(e) => handlePathwayImageChange(pIdx, e.target.files[0] || null)}
												className="w-full text-xs"
											/>
											{(pathwayImageFiles[pIdx] || pathway.imageUrl) && (
												<div className="mt-2 flex items-center gap-2">
													<img
														src={pathwayImageFiles[pIdx] ? URL.createObjectURL(pathwayImageFiles[pIdx]) : pathway.imageUrl}
														alt="Banner"
														className="w-24 h-16 object-cover rounded border border-gray-300 shadow-sm"
													/>
													<button
														type="button"
														onClick={() => handleRemovePathwayImage(pIdx)}
														className="px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 border border-red-200 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
														title="Remove Banner"
													>
														<IconTrash size={12} /> Remove
													</button>
												</div>
											)}
										</div>

										{/* Pathway Courses dynamic items list */}
										<div className="border-t border-gray-200 pt-3 space-y-3">
											<div className="flex items-center justify-between">
												<h5 className="text-xs font-bold text-gray-700">Course List (Accordions)</h5>
												<button
													type="button"
													onClick={() => addPathwayCourse(pIdx)}
													className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] hover:bg-blue-700"
												>
													+ Add Course
												</button>
											</div>

											<div className="space-y-3">
												{pathway.courses.map((course, cIdx) => (
													<div key={cIdx} className="border border-gray-300 rounded p-2 bg-white space-y-2 relative">
														<div className="flex justify-between items-center">
															<span className="text-[11px] font-semibold text-gray-600">Course {cIdx + 1}</span>
															{pathway.courses.length > 1 && (
																<button
																	type="button"
																	onClick={() => removePathwayCourse(pIdx, cIdx)}
																	className="text-red-500 hover:text-red-700"
																>
																	<IconTrash size={14} />
																</button>
															)}
														</div>
														<input
															type="text"
															value={course.title}
															onChange={(e) => updatePathwayCourse(pIdx, cIdx, "title", e.target.value)}
															placeholder="Course title"
															className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
														/>
														<textarea
															value={course.description}
															onChange={(e) => updatePathwayCourse(pIdx, cIdx, "description", e.target.value)}
															placeholder="Course description"
															rows={2}
															className="w-full px-2 py-1 border border-gray-300 rounded text-xs resize-none"
														/>
													</div>
												))}
											</div>
										</div>
									</div>
								))}
							</div>
						</>
					)}
				</div>

				{/* Corporate Training Programmes Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-6">
					<div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-2">
						<div className="flex items-center gap-4">
							<h3 className="text-lg font-semibold text-gray-900">Corporate Training Programmes Section</h3>
							{showTrainingProgrammes && (
								<button
									type="button"
									onClick={addProgrammeItem}
									className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm animate-fade-in"
								>
									<IconPlus size={16} /> Add Programme Card
								</button>
							)}
						</div>
						<label className="flex items-center gap-2 cursor-pointer select-none">
							<input
								type="checkbox"
								checked={showTrainingProgrammes}
								onChange={(e) => setShowTrainingProgrammes(e.target.checked)}
								className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<span className="text-sm font-semibold text-gray-700">Enable Section</span>
						</label>
					</div>

					{showTrainingProgrammes && (
						<>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
									<input
										type="text"
										value={programmesTitle}
										onChange={(e) => setProgrammesTitle(e.target.value)}
										placeholder="e.g. Corporate Training Programmes in Singapore."
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-1">Section Subtitle</label>
									<input
										type="text"
										value={programmesSubtitle}
										onChange={(e) => setProgrammesSubtitle(e.target.value)}
										placeholder="Section copy"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
									/>
								</div>
							</div>

							<div className="space-y-6">
								{programmes.map((prog, idx) => (
									<div key={idx} className="border border-gray-200 rounded-lg p-4 bg-gray-50 relative space-y-4">
										<div className="flex justify-between items-center">
											<h4 className="text-sm font-bold text-gray-800">Programme Card {idx + 1}</h4>
											{programmes.length > 1 && (
												<button
													type="button"
													onClick={() => removeProgrammeItem(idx)}
													className="text-red-600 hover:text-red-800 flex items-center gap-0.5 text-xs font-semibold"
												>
													<IconTrash size={16} /> Remove Card
												</button>
											)}
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div className="space-y-3">
												<div>
													<label className="block text-xs text-gray-600 mb-1">Card Title</label>
													<input
														type="text"
														value={prog.title}
														onChange={(e) => updateProgrammeItem(idx, "title", e.target.value)}
														placeholder="e.g. AI Corporate Training"
														className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
													/>
												</div>
												<div>
													<label className="block text-xs text-gray-600 mb-1">Card Short Description</label>
													<textarea
														value={prog.description}
														onChange={(e) => updateProgrammeItem(idx, "description", e.target.value)}
														placeholder="Brief summary"
														rows={3}
														className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white resize-none"
													/>
												</div>
												<div>
													<label className="block text-xs text-gray-600 mb-1">Background Image</label>
													<input
														key={programmeInputKeys[idx] || 0}
														type="file"
														accept="image/*"
														onChange={(e) => handleProgrammeImageChange(idx, e.target.files[0] || null)}
														className="w-full text-xs"
													/>
													{(programmeImageFiles[idx] || prog.imageUrl) && (
														<div className="mt-2 flex items-center gap-2">
															<img
																src={programmeImageFiles[idx] ? URL.createObjectURL(programmeImageFiles[idx]) : prog.imageUrl}
																alt="Card BG"
																className="w-24 h-16 object-cover rounded border border-gray-300 shadow-sm"
															/>
															<button
																type="button"
																onClick={() => handleRemoveProgrammeImage(idx)}
																className="px-2 py-1 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 border border-red-200 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
																title="Remove Image"
															>
																<IconTrash size={12} /> Remove
															</button>
														</div>
													)}
												</div>
											</div>

											{/* Programme Bullets list */}
											<div className="border border-gray-200 rounded-lg p-3 bg-white space-y-3">
												<div className="flex items-center justify-between">
													<label className="block text-xs font-bold text-gray-700">Bullets list (✓ check items)</label>
													<button
														type="button"
														onClick={() => addProgrammeBullet(idx)}
														className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] hover:bg-blue-700"
													>
														+ Add Bullet
													</button>
												</div>
												<div className="space-y-2">
													{prog.bullets.map((bullet, bIdx) => (
														<div key={bIdx} className="flex items-center gap-2">
															<span className="text-gray-400 text-xs">✓</span>
															<input
																type="text"
																value={bullet}
																onChange={(e) => updateProgrammeBullet(idx, bIdx, e.target.value)}
																placeholder={`Bullet point ${bIdx + 1}`}
																className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
															/>
															{prog.bullets.length > 1 && (
																<button
																	type="button"
																	onClick={() => removeProgrammeBullet(idx, bIdx)}
																	className="text-red-500 hover:text-red-700"
																>
																	<IconTrash size={14} />
																</button>
															)}
														</div>
													))}
												</div>
											</div>
										</div>
									</div>
								))}
							</div>
						</>
					)}
				</div>

				{/* Training Formats Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<div className="flex items-center justify-between">
						<div>
							<h3 className="text-lg font-semibold text-gray-900">Flexible Training Formats Section</h3>
							<p className="text-xs text-gray-500 mt-1">This section displays the static table of "Flexible Training Formats" (Short Session, Workshop, Programme, Learning Journey).</p>
						</div>
						<label className="flex items-center gap-2 cursor-pointer select-none">
							<input
								type="checkbox"
								checked={showTrainingFormats}
								onChange={(e) => setShowTrainingFormats(e.target.checked)}
								className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<span className="text-sm font-semibold text-gray-700">Enable Section</span>
						</label>
					</div>
				</div>

				{/* About Jerome Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">About Jerome Joseph Section</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Title Name</label>
							<input
								type="text"
								value={aboutTitle}
								onChange={(e) => setAboutTitle(e.target.value)}
								placeholder="e.g. DR. JEROME JOSEPH"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Sub-heading</label>
							<input
								type="text"
								value={aboutSubtitle}
								onChange={(e) => setAboutSubtitle(e.target.value)}
								placeholder="e.g. Globally Recognised Brand & Business Growth Expert"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
							/>
						</div>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Biography Content (paragraphs)</label>
						<SimpleEditor
							content={aboutContent}
							onContentChange={setAboutContent}
						/>
					</div>
				</div>

				{/* Enquiry Form header customizations */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">Enquiry Form Section</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
							<input
								type="text"
								value={enquiryTitle}
								onChange={(e) => setEnquiryTitle(e.target.value)}
								placeholder="e.g. NEED HELP CHOOSING THE RIGHT CORPORATE TRAINING PROGRAMME?"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
							<input
								type="text"
								value={enquirySubtitle}
								onChange={(e) => setEnquirySubtitle(e.target.value)}
								placeholder="e.g. Download the corporate training guide or send us..."
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
							/>
						</div>
					</div>
				</div>

				{/* FAQ Section */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<div className="flex items-center justify-between mb-2">
						<h3 className="text-lg font-semibold text-gray-900">FAQ Section</h3>
						<button
							type="button"
							onClick={addFaq}
							className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
						>
							<IconPlus size={16} /> Add FAQ
						</button>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Section Title</label>
							<input
								type="text"
								value={faqTitle}
								onChange={(e) => setFaqTitle(e.target.value)}
								placeholder="FAQ title"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Section Subtitle</label>
							<input
								type="text"
								value={faqSubtitle}
								onChange={(e) => setFaqSubtitle(e.target.value)}
								placeholder="FAQ description text"
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
							/>
						</div>
					</div>

					<div className="space-y-4 pt-4">
						{faqs.map((faq, index) => (
							<div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50 relative space-y-2">
								<div className="flex justify-between items-center mb-1">
									<h4 className="text-xs font-bold text-gray-700">FAQ Item {index + 1}</h4>
									{faqs.length > 1 && (
										<button
											type="button"
											onClick={() => removeFaq(index)}
											className="text-red-650 hover:text-red-800 flex items-center gap-0.5 text-xs"
										>
											<IconTrash size={14} /> Remove FAQ
										</button>
									)}
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Question</label>
									<input
										type="text"
										value={faq.question}
										onChange={(e) => updateFaq(index, "question", e.target.value)}
										placeholder="Question text"
										className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
									/>
								</div>
								<div>
									<label className="block text-xs text-gray-600 mb-1">Answer</label>
									<textarea
										value={faq.answer}
										onChange={(e) => updateFaq(index, "answer", e.target.value)}
										placeholder="Answer text"
										rows={3}
										className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs resize-none bg-white"
									/>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* JSON-LD Schemas */}
				<div className="border border-gray-200 rounded-lg p-6 space-y-4">
					<h3 className="text-lg font-semibold text-gray-900 mb-2">Structured Data (JSON-LD)</h3>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">Article Schema</label>
						<textarea
							value={articleSchema}
							onChange={(e) => setArticleSchema(e.target.value)}
							placeholder="Paste Article Schema JSON-LD"
							rows={3}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm resize-none"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">FAQ Schema</label>
						<textarea
							value={faqSchema}
							onChange={(e) => setFaqSchema(e.target.value)}
							placeholder="Paste FAQ Schema JSON-LD"
							rows={3}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm resize-none"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">How-To Schema</label>
						<textarea
							value={howToSchema}
							onChange={(e) => setHowToSchema(e.target.value)}
							placeholder="Paste How-To Schema JSON-LD"
							rows={3}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm resize-none"
						/>
					</div>
				</div>

				{/* Submit */}
				<div className="pt-4">
					<button
						type="submit"
						disabled={isSubmitting}
						className={clsx(
							"w-full py-3 px-6 font-semibold rounded-lg shadow transition-colors text-md flex items-center justify-center gap-2",
							isSubmitting ? "bg-blue-300 cursor-not-allowed text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
						)}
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
								? "Save GBA Template Two Page"
								: "Create GBA Template Two Page"}
					</button>
				</div>
			</form>
		</div>
	);
}
