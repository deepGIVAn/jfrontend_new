import MuxPlayer from "@mux/mux-player-react";
import { sanitizeHtml } from "../utils/sanitizeHtml";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import WebLayout from "../layouts/WebLayout";
import { IconArrowNarrowLeft, IconArrowNarrowRight, IconChevronLeft, IconVideo } from "@tabler/icons-react";
import { useLessonService } from "../services/lessonService";
import PopupOverlayWhite from "../components/common/PopupOverlayWhite";
import { API_URL } from "../env";
// import { IconArrowNarrowLeft } from "@tabler/icons-react";

export default function LearningPage({active_product, user}) {
	const [activeProduct, setActiveProduct] = useState(active_product);
	const [activeTab, setActiveTab] = useState("overview");
	const [activeLessonId, setActiveLessonId] = useState(null);
	const [currentLesson, setCurrentLesson] = useState({});
	const [courseContent, setCourseContent] = useState([]);
	const [isContentOpen, setIsContentOpen] = useState(true);
	const [expandedSections, setExpandedSections] = useState({});
	const [isCompleting, setIsCompleting] = useState(false);
	const { id } = useParams();
	const { getLessons, getLessonContent, completeVideo } = useLessonService();
	const [courseNavigate, setCourseNavigate] = useState(false);

	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupType, setPopupType] = useState('');

	const getActiveProduct = async () => {
		const res = await fetch(`${API_URL}/products/get-active-product/${id}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				"Authorization": user?.token ? `Bearer ${user.token}` : ''
			},
		});
		const data = await res.json();
		setActiveProduct(data?.data);
	}
	

	const openPopup = (type) => {
		setPopupType(type);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setIsPopupOpen(false);
	}

	const fetchLessonContent = async (lessonId, videoId) => {
		if (lessonId == activeLessonId && videoId == currentLesson.id) 
			return;
		setCurrentLesson({});
		const response = await getLessonContent({ user, data: { lessonId, videoId } });
		if (response?.status == 200) {
			setCurrentLesson(response?.data?.data);
		}
		setCourseNavigate({
			nextVideo: response?.data?.data?.nextVideo || null,
			nextLesson: response?.data?.data?.nextLesson || null,
		})
		const initialExpandedState = {};
		initialExpandedState[lessonId] = true;
		setActiveLessonId(lessonId);
		setExpandedSections(initialExpandedState);
		// console.log(response);
	}

	const fetchLessons = async (fetchLessonContent2 = true) => {
		const response = await getLessons({ user, data: { productID: id } });
		if (response?.status == 200) {
			const courseLessons = response?.data?.data || [];

			// console.log(courseLessons);

			// Initialize all sections as expanded
			// const initialExpandedState = {};
			// initialExpandedState[courseLessons[0].id] = true;
			// courseLessons.forEach(section => {
			// 	initialExpandedState[section.id] = true;
			// });
			// setExpandedSections(initialExpandedState);
			setCourseContent(courseLessons);
			if (fetchLessonContent2) {
				fetchLessonContent(courseLessons[0].id, courseLessons[0].videos[0].id);
			}
		}
	}

	useEffect(() => {
		fetchLessons();
	}, []);

	const toggleContent = () => {
		setIsContentOpen(!isContentOpen);
	};

	const toggleSection = (sectionId) => {
		setExpandedSections(prev => ({
			// ...prev,
			[sectionId]: !prev[sectionId]
		}));
	};

	const handleCompleteLesson = async () => {
		setIsCompleting(true);
		try {
			const response = await completeVideo({ user, data: { lesson_id: activeLessonId, video_id: currentLesson.id } });
			if (response?.status == 200) {
				fetchLessons(false);
				fetchLessonContent(activeLessonId, currentLesson.id);
				getActiveProduct();
				console.log(response?.data?.data);
				setCourseNavigate({
					nextVideo: response?.data?.data?.nextVideo || null,
					nextLesson: response?.data?.data?.nextLesson || null,
				})
				if (!response?.data?.data?.nextVideo) {
					openPopup('coursecomplete');
				} else {
					openPopup('lessoncomplete');
				}
			}
		} catch (error) {
			console.error('Error completing lesson:', error);
		} finally {
			setIsCompleting(false);
		}
	};
	
	const handleContinue = async () =>{
		if (!courseNavigate.nextVideo) {
			openPopup('coursecomplete');
			return;
		}
		try{ 
			closePopup();
		} catch(error) {
			console.log(error);
		}
		console.log(courseNavigate);
		await fetchLessonContent(courseNavigate.nextLesson, courseNavigate.nextVideo);
	}

	const handleDownload = async (url, filename) => {
		try {
			const response = await fetch(url);
			const blob = await response.blob();
			const downloadUrl = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = downloadUrl;
			a.download = filename;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			window.URL.revokeObjectURL(downloadUrl);
		} catch (error) {
			console.error('Download failed:', error);
			// Fallback to opening in new tab
			window.open(url, '_blank');
		}
	}

	return (
		<WebLayout footer={false} animate={false} header={false} bot={false}>
			<div className="h-screen max-w-screen bg-gray-100 flex flex-col w-full">
				<div className="flex flex-row h-screen">
					<div className={`${isContentOpen ? 'w-full md:w-96' : 'w-0 overflow-hidden'} transition-all bg-gray-800 text-white h-full`}>
						<div className="p-4  flex items-center justify-between">
							{/* <div className="w-6"></div> */}
							<Link to="/dashboard" className="flex gap-1">
								<IconChevronLeft size={18} />
								<h3 className="text-sm font-medium">Go to Dashboard</h3>
							</Link>
							<div className="">
								{isContentOpen && (
									<button
										onClick={toggleContent}
										className="text-white md:hidden bg-gray-800 bg-opacity-70 p-2 rounded-full flex gap-1 px-4 hover:bg-opacity-100 transition"
									>
										<IconArrowNarrowLeft />
										{/* <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
										</svg> */}
										Close
									</button>
								)}
							</div>
						</div>
						<div className="p-4 border-b border-gray-700">
							<h1 className="text-xl font-semibold mb-4 min-h-[56px]">{activeProduct?.product?.title || 'Loading...'}</h1>
							<div className="h-1 rounded-full bg-gray-200 w-full mb-3">
								<div
									className="h-full bg-blue-500 rounded-full"
									style={{ width: `${activeProduct?.courseProgress?.progressPercentage}%` }}
								></div>
							</div>
							<div className="text-gray-100 text-sm">
								<span className="font-bold">{activeProduct?.courseProgress?.progressPercentage}%</span> Complete
							</div>
						</div>
						
						<div className="overflow-y-auto h-[calc(100vh-192.55px)]" data-lenis-prevent>
							{courseContent.length == 0 && (
								<div className="p-4 text-sm text-gray-400">
									No content available
								</div>
							)}
							{courseContent.map((section) => (
								<div key={section.id} className="border-b border-gray-700">
									<button
										className={`w-full p-4 flex items-center justify-between cursor-pointer hover:bg-gray-700 text-left`}
										onClick={() => toggleSection(section.id)}
										aria-expanded={expandedSections[section.id]}
										aria-controls={`section-content-${section.id}`}
									>
										<div className="flex items-center flex-row gap-2">
											{section.completedvideos == section.totalvideos ? (
												<svg className="h-3 w-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
													<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
												</svg>
											) : (
												<div className="h-3 w-3 rounded-full border border-gray-500"></div>
											)}
											<h4 className="font-medium text-base">{section.title}</h4>
										</div>
										<div className="flex items-center gap-1">
											<span className="text-xs min-w-10 text-end">{section.completedvideos} / {section.totalvideos}</span>
											<span className="flex items-center">
												{expandedSections[section.id] ? (
													<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform duration-500 ease-in-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
														<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
													</svg>
												) : (
													<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform duration-500 ease-in-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
														<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
													</svg>
												)}
											</span>
										</div>
									</button>
									<ul 
										id={`section-content-${section.id}`}
										className={`overflow-hidden transition-all duration-500 ease-in-out ${
											expandedSections[section.id] 
												? 'max-h-screen opacity-100' 
												: 'max-h-0 opacity-0'
										}`}
									>
											{section.videos.map((lesson) => (
												<li
													key={lesson.id}
													className={`flex items-start p-4 hover:bg-gray-700 transition-colors duration-300 ease-in-out ${lesson.id === currentLesson?.id ? 'bg-gray-700' : ''}`}
												>
													<div className="mr-3 mt-1">
														{lesson.completed ? (
															<svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
																<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
															</svg>
														) : (
															<div className="h-5 w-5 rounded-full border border-gray-500"></div>
														)}
													</div>
													<div className="flex flex-col">
														<button onClick={()=>fetchLessonContent(section.id, lesson.id)} className="text-sm !text-start">{lesson.title}</button>
														<span className="text-xs text-gray-400 flex items-center flex-row gap-1"><IconVideo size={14} className="inline" /> Video: {lesson.duration}</span>
													</div>
												</li>
											))}
									</ul>
								</div>
							))}
						</div>
					</div>
			
					{/* Main Content Area */}
					<div className="h-screen flex-1 flex flex-col overflow-y-auto" data-lenis-prevent>
						{/* Video Player */}
						<div className="relative bg-black w-full">

						<div className={`bg-white border-b overflow-x-auto no-scrollbar min-h-[54px] sticky top-0 z-20`}>
							<div className="flex items-center min-h-[54px] gap-4 flex-row px-2 md:px-6 py-2 md:py-0">
								{!isContentOpen && (
									<button
										onClick={toggleContent}
										className="text-sm md:text-[14px] text-white bg-gray-800 bg-opacity-70 p-2 rounded-full flex gap-1 px-4 hover:bg-opacity-100 transition"
									>
										<IconArrowNarrowRight size={20} />
										{/* <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
										</svg> */}
										Open
									</button>
								)}
								{isContentOpen && (
									<button
										onClick={toggleContent}
										className="text-[14px] text-white bg-gray-800 bg-opacity-70 p-2 rounded-full flex gap-1 px-4 hover:bg-opacity-100 transition"
									>
										<IconArrowNarrowLeft size={20} />
										{/* <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
										</svg> */}
										Close
									</button>
								)}
								<h1
									className={`py-1 font-semibold text-sm md:text-md`}
								>
									{currentLesson.title}
								</h1>
							</div>
						</div>
						
						<div className="flex items-center justify-center">
							<div className="relative w-full pb-0 min-h-[50vh] md:min-h-[70vh] max-h-[70vh]">
								<div className="absolute text-white top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">Loading...</div>
								{currentLesson.playbackId && (
									<MuxPlayer
										playbackId={currentLesson.playbackId}
										accentColor="#00a6fb"
										metadata={{
											video_title: currentLesson.title,
											viewer_user_id: 'Placeholder (optional)',
										}}
										className="w-full h-full min-h-[50vh] md:min-h-[70vh] max-h-[70vh] aspect-video relative z-10"
									/>
								)}
							</div>
						</div>
						</div>
			
						{/* Tabs */}
						<div className="bg-white border-b overflow-x-auto no-scrollbar min-h-[54px]">
							<div className="flex">
								<button
									className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
									onClick={() => setActiveTab('overview')}
								>
									Overview
								</button>
								<button
									className={`px-6 py-4 font-medium text-sm border-b-2 ${activeTab === 'download' ? 'border-blue-600 text-blue-600' : 'border-transparent hover:border-gray-300'}`}
									onClick={() => setActiveTab('download')}
								>
									Downloadables
								</button>
							</div>
						</div>
			
						{/* Tab Content */}
						<div className="flex-1 p-6 pb-24">
							{activeTab === 'overview' && (
								(currentLesson.synopsis && currentLesson.synopsis.length > 0) ?
								<>
									<div 
										className="mb-4"
										dangerouslySetInnerHTML={{ __html: sanitizeHtml(currentLesson.synopsis) }}
									>
									</div>
								</>:
								<>
									<p>No synopsis available.</p>
								</>
							)}

							{activeTab === 'download' && (
								<div
								>
									{currentLesson.downloads && currentLesson.downloads.length > 0 ? (
										<div className="space-y-4 flex justify-center flex-col items-center">
											<div>
												{currentLesson.downloads.map((item, index) => (
													<div key={index} className="bg-gray-50 border px-5 mb-5 border-gray-200 rounded-lg p-4 flex items-center justify-between transition-colors">
														<div className="flex-1 text-start">
															<h3 className="font-medium text-gray-800 mb-1">{item.name}</h3>
														</div>
														<button
															onClick={() => handleDownload(item.url, item.name)}
															className="bg-gray-800 ms-7 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
														>
															DOWNLOAD
														</button>
													</div>
												))}
											</div>
										</div>
									) : (
										<p>No downloadables available for this lesson.</p>
									)}
								</div>
							)}
						</div>
						<div className="bg-white border-t py-4 px-6 flex justify-center items-center sticky bottom-0 w-full left-0">
							{!currentLesson.completed ? (
								currentLesson &&
								<>
									<button 
										onClick={handleCompleteLesson}
										disabled={isCompleting}
										className="text-sm text-white bg-black p-2 rounded-md flex gap-1 px-4 hover:bg-opacity-100 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all duration-300 ease-in-out group"
									>
										{isCompleting ? (
											<>
												<svg className="animate-spin h-5 w-5 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
													<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
													<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
												</svg>
												Completing...
											</>
										) : (
											<>
												Complete and Continue <IconArrowNarrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
											</>
										)}
									</button>
								</>
							) : (
								<div className="flex gap-3 animate-in slide-in-from-bottom-4 duration-500">
									{/* <button className="text-sm text-black bg-white border border-black p-2 rounded-md flex gap-1 px-4 hover:bg-gray-600 hover:text-white transform hover:scale-105 transition-all duration-300 ease-in-out">
										Mark Incomplete
									</button> */}
									<button onClick={() => handleContinue()} className="text-sm text-white bg-black p-2 rounded-md flex gap-1 px-4 hover:bg-gray-800 transform hover:scale-105 transition-all duration-300 ease-in-out group">
										Continue
										<IconArrowNarrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
									</button>
								</div>
							)}
						</div>
					</div>
				</div>
				<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => closePopup()}>
					{popupType == 'lessoncomplete' && <>
						<div className="p-2 bg-white rounded-lg max-w-md mx-auto text-center animate-in zoom-in-95 duration-300">
							{/* Success Icon */}
							<div className="mx-auto mb-6 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
							</div>
							
							{/* Title */}
							<h2 className="text-2xl font-bold text-gray-800 mb-2">
								You have completed
							</h2>
							<h3 className="text-md font-light text-gray-800 mb-6">
								{currentLesson.title}
							</h3>
							
							{/* Continue Button */}
							<button 
								onClick={() => handleContinue()}
								
								className="w-full bg-black text-white py-3 px-6 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors duration-200"
							>
								CONTINUE
							</button>
						</div>
					</>}
					{popupType == 'coursecomplete' && <>
						<div className="p-2 bg-white rounded-lg max-w-md mx-auto text-center animate-in zoom-in-95 duration-300">
							{/* Success Icon */}
							<div className="mx-auto mb-6 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
							</div>

							{/* Title */}
							<h2 className="text-2xl font-bold text-gray-800 mb-2">
								Congratulations!
							</h2>
							<h3 className="text-md font-light text-gray-800 mb-6">
								You have completed the course
							</h3>

							{/* Continue Button */}
							<Link
								to="/dashboard"
								className="w-full bg-black text-white py-3 px-6 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors duration-200"
							>
								GO TO DASHBOARD
							</Link>
						</div>
					</>}
				</PopupOverlayWhite>
			</div>
		</WebLayout>
	)
}
