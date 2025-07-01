import MuxPlayer from "@mux/mux-player-react";
import { useState, useEffect } from "react";
import { Link, useParams } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { IconArrowNarrowLeft, IconArrowNarrowRight, IconChevronLeft, IconVideo } from "@tabler/icons-react";
import { useLessonService } from "../services/lessonService";
// import { IconArrowNarrowLeft } from "@tabler/icons-react";

export default function LearningPage({active_product, user}) {
	// console.log(active_product);
	const [activeTab, setActiveTab] = useState("overview");
	const [currentLesson, setCurrentLesson] = useState({});
	const [courseContent, setCourseContent] = useState([]);
	const [isContentOpen, setIsContentOpen] = useState(true);
	const [expandedSections, setExpandedSections] = useState({});
	const { id } = useParams();
	const { getLessons, getLessonContent } = useLessonService();

	const fetchLessonContent = async (lessonId, videoId) => {
		setCurrentLesson({});
		const response = await getLessonContent({ user, data: { lessonId, videoId } });
		if (response?.status == 200) {
			setCurrentLesson(response?.data?.data);
		}
		const initialExpandedState = {};
		initialExpandedState[lessonId] = true;
		setExpandedSections(initialExpandedState);
		// console.log(response);
	}

	const fetchLessons = async () => {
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
			fetchLessonContent(courseLessons[0].id, courseLessons[0].videos[0].id);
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
							<h1 className="text-xl font-semibold mb-4 min-h-[56px]">{active_product?.product?.title || 'Loading...'}</h1>
							<div className="h-1 rounded-full bg-gray-200 w-full mb-3">
							
							</div>
							<div className="text-gray-100 text-sm">
								<span className="font-bold">0%</span> Complete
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
										<h4 className="font-medium text-base">{section.title}</h4>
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

						<div className={`bg-white border-b overflow-x-auto no-scrollbar min-h-[54px]`}>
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
						<div className="flex-1 p-6">
							{activeTab === 'overview' && (
								<div 
									className="mb-4"
									dangerouslySetInnerHTML={{ __html: currentLesson.synopsis }}
								>
								</div>
							)}

							{activeTab === 'download' && (
								<div>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</WebLayout>
	)
}
