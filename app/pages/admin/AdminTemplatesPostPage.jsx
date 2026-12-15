import { useState } from "react";
import clsx from "clsx";
import { IconTemplate, IconPlus, IconTrash } from "@tabler/icons-react";
import { useNavigate, useRouteLoaderData } from "@remix-run/react";
import { Routespath } from "../../lib/routes";
import { useTemplateService } from "../../services/templateService";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import FieldCharCount from "../../components/admin/FieldCharCount";
import StageImagesEditor, { appendStageImages, toStageImageRows } from "../../components/admin/StageImagesEditor";

export default function AdminTemplatesPostPage({ template = null }) {
  const isEdit = template && template._id ? true : false;
  const navigate = useNavigate();
  const { user } = useRouteLoaderData("routes/admin");
  const { createPage } = useTemplateService();
  
  // Common states
  const [title, setTitle] = useState(template ? template.title : "");
  const [slug, setSlug] = useState(template ? template.slug : "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // SEO states
  const [metatitle, setMetatitle] = useState(template?.metatitle || "");
  const [metadescription, setMetadescription] = useState(template?.metadescription || "");
  const [metakeywords, setMetakeywords] = useState(template?.metakeywords || "");

  // Hero Section states
  const [heroTitle, setHeroTitle] = useState(template?.heroTitle || "");
  const [heroSubtitle, setHeroSubtitle] = useState(template?.heroSubtitle || "");
  const [heroImageAlt, setHeroImageAlt] = useState(template?.heroImageAlt || "");

  // Brands states
  const [brandsTitle, setBrandsTitle] = useState(template?.brandsTitle || "");
  const [brandsSubtitle, setBrandsSubtitle] = useState(template?.brandsSubtitle || "");

  // About Jerome states
  const [aboutTitle, setAboutTitle] = useState(template?.aboutTitle || "");
  const [aboutSubtitle, setAboutSubtitle] = useState(template?.aboutSubtitle || "");
  const [aboutContent, setAboutContent] = useState(template?.aboutContent || "");
  const [aboutImageAlt, setAboutImageAlt] = useState(template?.aboutImageAlt || "");

  // Jerome Keywords states
  const [keywordsTitle, setKeywordsTitle] = useState(template?.keywordsTitle || "");
  const [keywordsParagraph, setKeywordsParagraph] = useState(template?.keywordsParagraph || "");

  // Keynotes states
  const [keynotesTitle, setKeynotesTitle] = useState(template?.keynotesTitle || "");
  const [keynotesSubtitle, setKeynotesSubtitle] = useState(template?.keynotesSubtitle || "");
  const [keynotes, setKeynotes] = useState(template?.keynotes || [{ imageUrl: "", imageAlt: "", title: "", subtitle: "", description: "" }]);

  // Masterclass states
  const [masterclassTitle, setMasterclassTitle] = useState(template?.masterclassTitle || "");
  const [masterclassSubtitle, setMasterclassSubtitle] = useState(template?.masterclassSubtitle || "");
  const [masterclasses, setMasterclasses] = useState(template?.masterclasses || [{ imageUrl: "", imageAlt: "", title: "", subtitle: "", description: "" }]);

  // FAQ states
  const [faqTitle, setFaqTitle] = useState(template?.faqTitle || "");
  const [faqSubtitle, setFaqSubtitle] = useState(template?.faqSubtitle || "");
  const [faqs, setFaqs] = useState(template?.faqs || [{ question: "", answer: "" }]);

  // Dynamic Sections states
  const [sections, setSections] = useState(template?.sections || [{ title: "", description: "", imageUrl: "", imageAlt: "" }]);

  // Stage images ("In the moment. On stage. Impact.")
  const [stageImages, setStageImages] = useState(() => toStageImageRows(template?.stageImages));

  const [articleSchema, setArticleSchema] = useState(template?.articleSchema || "");
  const [faqSchema, setFaqSchema] = useState(template?.faqSchema || "");
  const [howToSchema, setHowToSchema] = useState(template?.howToSchema || "");

  const validateForm = () => {
    if (!title.trim()) return "Title is required.";
    if (!slug.trim()) return "Slug is required.";
    return "";
  };

    const handleKeywordsParagraphChange = (html) => {
        setKeywordsParagraph(html);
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
        'title': title,
        'slug': slug,
        'metatitle': metatitle,
        'metadescription': metadescription,
        'metakeywords': metakeywords,
        'heroTitle': heroTitle,
        'heroSubtitle': heroSubtitle,
        'heroImageAlt': heroImageAlt,
        'brandsTitle': brandsTitle,
        'brandsSubtitle': brandsSubtitle,
        'aboutTitle': aboutTitle,
        'aboutSubtitle': aboutSubtitle,
        'aboutContent': aboutContent,
        'aboutImageAlt': aboutImageAlt,
        'keywordsTitle': keywordsTitle,
        'keywordsParagraph': keywordsParagraph,
        'keynotesTitle': keynotesTitle,
        'keynotesSubtitle': keynotesSubtitle,
        'masterclassTitle': masterclassTitle,
        'masterclassSubtitle': masterclassSubtitle,
        'faqTitle': faqTitle,
        'faqSubtitle': faqSubtitle,
        'articleSchema': articleSchema,
        'faqSchema': faqSchema,
        'howToSchema': howToSchema,
        'page_id': isEdit ? template._id : null,
      };

      // Add keynotes data
      keynotes.forEach((keynote, index) => {
        formData[`keynotes[${index}][title]`] = keynote.title;
        formData[`keynotes[${index}][subtitle]`] = keynote.subtitle;
        formData[`keynotes[${index}][description]`] = keynote.description;
        formData[`keynotes[${index}][imageAlt]`] = keynote.imageAlt || "";
        if (keynote.image && keynote.image instanceof File) {
          formData[`keynote_images_${index}`] = keynote.image;
        }
      });
      
      // Add masterclasses data
      masterclasses.forEach((masterclass, index) => {
        formData[`masterclasses[${index}][title]`] = masterclass.title;
        formData[`masterclasses[${index}][subtitle]`] = masterclass.subtitle;
        formData[`masterclasses[${index}][description]`] = masterclass.description;
        formData[`masterclasses[${index}][imageAlt]`] = masterclass.imageAlt || "";
        if (masterclass.image && masterclass.image instanceof File) {
          formData[`masterclass_images_${index}`] = masterclass.image;
        }
      });

      // Add FAQs data
      faqs.forEach((faq, index) => {
        formData[`faqs[${index}][question]`] = faq.question;
        formData[`faqs[${index}][answer]`] = faq.answer;
      });

      // Add Dynamic Sections data
      sections.forEach((section, index) => {
        formData[`sections[${index}][title]`] = section.title;
        formData[`sections[${index}][description]`] = section.description;
        formData[`sections[${index}][imageAlt]`] = section.imageAlt || "";
        if (section.image && section.image instanceof File) {
          formData[`section_images_${index}`] = section.image;
        }
      });

      // Add stage images data
      appendStageImages(formData, stageImages);

      const response = await createPage({data: formData, user});

      if (response.status == 200) {
        setSuccessMessage("Page has been created successfully!");
        setTimeout(() => {
          navigate(Routespath.adminTemplates);
        }, 1500);
      } else {
        setFormError(response?.response?.data?.message || "Failed to create page. Please try again.");
      }
    } catch (err) {
      setFormError("Failed to create page. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addKeynote = () => {
    setKeynotes([...keynotes, { imageUrl: "", imageAlt: "", title: "", subtitle: "", description: "" }]);
  };

  const removeKeynote = (index) => {
    if (keynotes.length > 1) {
      setKeynotes(keynotes.filter((_, i) => i !== index));
    }
  };

  const updateKeynote = (index, field, value) => {
    const updated = keynotes.map((keynote, i) => 
      i === index ? { ...keynote, [field]: value } : keynote
    );
    setKeynotes(updated);
  };

  const addMasterclass = () => {
    setMasterclasses([...masterclasses, { imageUrl: "", imageAlt: "", title: "", subtitle: "", description: "" }]);
  };

  const removeMasterclass = (index) => {
    if (masterclasses.length > 1) {
      setMasterclasses(masterclasses.filter((_, i) => i !== index));
    }
  };

  const updateMasterclass = (index, field, value) => {
    const updated = masterclasses.map((masterclass, i) => 
      i === index ? { ...masterclass, [field]: value } : masterclass
    );
    setMasterclasses(updated);
  };

  const addFaq = () => {
    setFaqs([...faqs, { question: "", answer: "" }]);
  };

  const removeFaq = (index) => {
    if (faqs.length > 1) {
      setFaqs(faqs.filter((_, i) => i !== index));
    }
  };

  const updateFaq = (index, field, value) => {
    const updated = faqs.map((faq, i) => 
      i === index ? { ...faq, [field]: value } : faq
    );
    setFaqs(updated);
  };

  const addSection = () => {
    setSections([...sections, { title: "", description: "", imageUrl: "", imageAlt: "" }]);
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

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
        <IconTemplate size={28} className="text-blue-600" />
        {isEdit ? "Edit Page" : "Add New Page"}
      </h1>
      <p className="text-gray-600 mb-6">
        {isEdit ? "Update page configuration and content." : "Create a new page for your website."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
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

        {/* Page Title */}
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

        {/* Page Slug */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Page Slug</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Enter page slug (e.g., homepage, about-us)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Used for page URL identification. Use lowercase letters, numbers, and hyphens only.</p>
        </div>

        {/* SEO Section */}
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

        {/* Hero Section */}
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hero Background Image Alt Text</label>
              <input
                type="text"
                value={heroImageAlt}
                onChange={(e) => setHeroImageAlt(e.target.value)}
                placeholder="Enter hero background image alt text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Brands Section */}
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

        {/* About Jerome Section */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">About Jerome Section</h3>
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
                placeholder="Enter about Jerome content"
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">About Background Image Alt Text</label>
              <input
                type="text"
                value={aboutImageAlt}
                onChange={(e) => setAboutImageAlt(e.target.value)}
                placeholder="Enter about background image alt text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Jerome Keywords Section */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Jerome Keywords Section</h3>
          <div className="space-y-4">
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Keywords Title</label>
              <input
                type="text"
                value={keywordsTitle}
                onChange={(e) => setKeywordsTitle(e.target.value)}
                placeholder="Enter keywords section title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div> */}
            <div>
              <label htmlFor="#" className="block text-sm font-medium text-gray-700 mb-1">Keywords Content</label>
              <div className="border rounded-lg overflow-hidden">
                <SimpleEditor content={keywordsParagraph} onContentChange={handleKeywordsParagraphChange} />
              </div>
              {/* <textarea
                value={keywordsParagraph}
                onChange={(e) => setKeywordsParagraph(e.target.value)}
                placeholder="Enter keywords paragraph"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
              /> */}
            </div>
          </div>
        </div>

        {/* Keynotes Section */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Keynotes Section</h3>
            <button
              type="button"
              onClick={addKeynote}
              className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <IconPlus size={16} /> Add Keynote
            </button>
          </div>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Keynotes Title</label>
              <input
                type="text"
                value={keynotesTitle}
                onChange={(e) => setKeynotesTitle(e.target.value)}
                placeholder="Enter keynotes section title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Keynotes Subtitle</label>
              <input
                type="text"
                value={keynotesSubtitle}
                onChange={(e) => setKeynotesSubtitle(e.target.value)}
                placeholder="Enter keynotes section subtitle"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
          </div>
          {keynotes.map((keynote, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700">Keynote {index + 1}</h4>
                {keynotes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeKeynote(index)}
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
                    onChange={(e) => updateKeynote(index, 'image', e.target.files[0])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                  {keynote.image && (
                    <p className="text-xs text-gray-500 mt-1">
                      {keynote.image instanceof File ? keynote.image.name : 'Current image'}
                    </p>
                  )}
                  {keynote.imageUrl && !keynote.image && (
                    <img src={keynote.imageUrl} alt="Keynote" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Image Alt Text</label>
                  <input
                    type="text"
                    value={keynote.imageAlt || ""}
                    onChange={(e) => updateKeynote(index, 'imageAlt', e.target.value)}
                    placeholder="Enter keynote image alt text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={keynote.title}
                    onChange={(e) => updateKeynote(index, 'title', e.target.value)}
                    placeholder="Enter keynote title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={keynote.subtitle}
                    onChange={(e) => updateKeynote(index, 'subtitle', e.target.value)}
                    placeholder="Enter keynote subtitle"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={keynote.description}
                    onChange={(e) => updateKeynote(index, 'description', e.target.value)}
                    placeholder="Enter keynote description"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Masterclass Section */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Masterclass Section</h3>
            <button
              type="button"
              onClick={addMasterclass}
              className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <IconPlus size={16} /> Add Masterclass
            </button>
          </div>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Masterclass Title</label>
              <input
                type="text"
                value={masterclassTitle}
                onChange={(e) => setMasterclassTitle(e.target.value)}
                placeholder="Enter masterclass section title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Masterclass Subtitle</label>
              <input
                type="text"
                value={masterclassSubtitle}
                onChange={(e) => setMasterclassSubtitle(e.target.value)}
                placeholder="Enter masterclass section subtitle"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
          </div>
          {masterclasses.map((masterclass, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700">Masterclass {index + 1}</h4>
                {masterclasses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMasterclass(index)}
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
                    onChange={(e) => updateMasterclass(index, 'image', e.target.files[0])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                  {masterclass.image && (
                    <p className="text-xs text-gray-500 mt-1">
                      {masterclass.image instanceof File ? masterclass.image.name : 'Current image'}
                    </p>
                  )}
                  {masterclass.imageUrl && !masterclass.image && (
                    <img src={masterclass.imageUrl} alt="Masterclass" className="mt-2 w-20 h-20 object-cover rounded" />
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Image Alt Text</label>
                  <input
                    type="text"
                    value={masterclass.imageAlt || ""}
                    onChange={(e) => updateMasterclass(index, 'imageAlt', e.target.value)}
                    placeholder="Enter masterclass image alt text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={masterclass.title}
                    onChange={(e) => updateMasterclass(index, 'title', e.target.value)}
                    placeholder="Enter masterclass title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={masterclass.subtitle}
                    onChange={(e) => updateMasterclass(index, 'subtitle', e.target.value)}
                    placeholder="Enter masterclass subtitle"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={masterclass.description}
                    onChange={(e) => updateMasterclass(index, 'description', e.target.value)}
                    placeholder="Enter masterclass description"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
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
          {/* <div className="space-y-4 mb-6">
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
          </div> */}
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
                    onChange={(e) => updateFaq(index, 'question', e.target.value)}
                    placeholder="Enter FAQ question"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Answer</label>
                  <textarea
                    value={faq.answer}
                    onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                    placeholder="Enter FAQ answer"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stage Images */}
        <StageImagesEditor rows={stageImages} setRows={setStageImages} />

        {/* Dynamic Sections */}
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
          <p className="text-xs text-gray-500 mb-4">Add multiple sections that alternate between image-left and image-right layouts.</p>
          
          {sections.map((section, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700 font-bold">Section {index + 1} ({index % 2 === 0 ? "Image Left" : "Image Right"})</h4>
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
                    onChange={(e) => updateSection(index, 'title', e.target.value)}
                    placeholder="Enter section heading"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={section.description}
                    onChange={(e) => updateSection(index, 'description', e.target.value)}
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
                    onChange={(e) => updateSection(index, 'image', e.target.files[0])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                  {section.image && (
                    <p className="text-xs text-gray-500 mt-1">
                      {section.image instanceof File ? section.image.name : 'Current image'}
                    </p>
                  )}
                  {section.imageUrl && !section.image && (
                    <img src={section.imageUrl} alt="Section" className="mt-2 w-32 h-20 object-cover rounded" />
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Image Alt Text</label>
                  <input
                    type="text"
                    value={section.imageAlt || ""}
                    onChange={(e) => updateSection(index, 'imageAlt', e.target.value)}
                    placeholder="Enter section image alt text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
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

        {/* Submit Button */}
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
              ? (isEdit ? "Saving..." : "Creating...")
              : (isEdit ? "Save Page" : "Create Page")}
          </button>
        </div>
      </form>
    </div>
  );
}
