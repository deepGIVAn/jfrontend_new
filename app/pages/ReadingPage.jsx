import { useState, useEffect } from "react";
import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { 
	IconArrowNarrowLeft, 
	IconArrowNarrowRight, 
	IconChevronLeft, 
	// IconBook
} from "@tabler/icons-react";
import PopupOverlayWhite from "../components/common/PopupOverlayWhite";
import { useLessonService } from "../services/lessonService";
import { API_URL } from "../env";

export default function ReadingPage({user, active_product}) {
	const { completeBook } = useLessonService();
	// const [bookContent, setBookContent] = useState([]);
	const [isContentOpen, setIsContentOpen] = useState(true);
	// const [expandedSections, setExpandedSections] = useState({});
	const [isCompleting, setIsCompleting] = useState(false);
	const [isLoadingPdf, setIsLoadingPdf] = useState(true);
	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [popupType, setPopupType] = useState('');
	const [readingProgress, setReadingProgress] = useState(active_product?.ebookAccess?.readingProgress || 0);

	const openPopup = (type) => {
		setPopupType(type);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setIsPopupOpen(false);
	}

	// Simulate PDF loading with dummy delay
	useEffect(() => {
		if (active_product?.product?._id) {
			setIsLoadingPdf(true);
			// Simulate loading time
			const timer = setTimeout(() => {
				setIsLoadingPdf(false);
			}, 10000); // 2 second delay

			return () => clearTimeout(timer);
		}
	}, [active_product?.product?._id]);

	const toggleContent = () => {
		setIsContentOpen(!isContentOpen);
	};

	// const toggleSection = (sectionId) => {
	// 	setExpandedSections(prev => ({
	// 		[sectionId]: !prev[sectionId]
	// 	}));
	// };

	const handleCompleteChapter = async () => {
		setIsCompleting(true);
		try {
			const response = await completeBook({ user, data: { productId: active_product?.product?._id } });
			// console.log(response);
			if (response.status == 200) {
				setReadingProgress(100);
			}
			// Mock completion API call
			setTimeout(() => {
				openPopup('chaptercomplete');
				setIsCompleting(false);
			}, 1000);
		} catch (error) {
			console.error('Error completing chapter:', error);
			setIsCompleting(false);
		}
	};

	// const handleContinue = async () => {
	// 	closePopup();
	// 	// Navigate to next chapter logic
	// }

	return (
		<WebLayout footer={false} animate={false} header={false} bot={false}>
			<div className="h-screen max-w-screen bg-gray-100 flex flex-col w-full">
				<div className="flex flex-row h-screen">
					{/* Sidebar - Table of Contents */}
					<div className={`${isContentOpen ? 'w-full md:w-96' : 'w-0 overflow-hidden'} transition-all bg-gray-800 text-white h-full`}>
						<div className="p-4 flex items-center justify-between">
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
										Close
									</button>
								)}
							</div>
						</div>
						
						<div className="p-4 border-b border-gray-700">
							<h1 className="text-xl font-semibold mb-4 min-h-[56px]">{active_product?.product?.title || 'Loading Book...'}</h1>
							<div className="h-1 rounded-full bg-gray-200 w-full mb-3">
								<div
									className="h-full bg-green-500 rounded-full"
									style={{ width: `${readingProgress}%` }}
								></div>
							</div>
							<div className="text-gray-100 text-sm">
								<span className="font-bold">{readingProgress}%</span> Complete
							</div>
						</div>
						
						{/* Table of Contents */}
						{/* <div className="overflow-y-auto h-[calc(100vh-192.55px)]" data-lenis-prevent>
							{bookContent.length == 0 && (
								<div className="p-4 text-sm text-gray-400">
									No content available
								</div>
							)}
							{bookContent.map((section) => (
								<div key={section.id} className="border-b border-gray-700">
									<button
										className={`w-full p-4 flex items-center justify-between cursor-pointer hover:bg-gray-700 text-left`}
										onClick={() => toggleSection(section.id)}
										aria-expanded={expandedSections[section.id]}
									>
										<div className="flex items-center flex-row gap-2">
											{section.completedPages == section.totalPages ? (
												<svg className="h-3 w-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
													<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
												</svg>
											) : (
												<div className="h-3 w-3 rounded-full border border-gray-500"></div>
											)}
											<h4 className="font-medium text-base">{section.title}</h4>
										</div>
										<div className="flex items-center gap-1">
											<span className="text-xs">{section.completedPages} / {section.totalPages}</span>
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
										className={`overflow-hidden transition-all duration-500 ease-in-out ${
											expandedSections[section.id] 
												? 'max-h-screen opacity-100' 
												: 'max-h-0 opacity-0'
										}`}
									>
										{section.chapters?.map((chapter) => (
											<li
												key={chapter.id}
												className={`flex items-start p-4 hover:bg-gray-700 transition-colors duration-300 ease-in-out ${chapter.id === currentChapter?.id ? 'bg-gray-700' : ''}`}
											>
												<div className="mr-3 mt-1">
													{chapter.completed ? (
														<svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
															<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
														</svg>
													) : (
														<div className="h-5 w-5 rounded-full border border-gray-500"></div>
													)}
												</div>
												<div className="flex flex-col">
													<button onClick={() => fetchChapterContent(chapter.id)} className="text-sm !text-start">{chapter.title}</button>
													<span className="text-xs text-gray-400 flex items-center flex-row gap-1">
														<IconBook size={14} className="inline" /> 
														{chapter.pages} pages
													</span>
												</div>
											</li>
										))}
									</ul>
								</div>
							))}
						</div> */}
					</div>

					{/* Main Reading Area */}
					<div className="h-screen flex-1 flex flex-col overflow-y-auto" data-lenis-prevent>
						{/* Header with Controls */}
						<div className={`bg-white border-b overflow-x-auto no-scrollbar min-h-[54px] sticky top-0 z-20`}>
							<div className="flex items-center justify-between min-h-[54px] gap-4 flex-row px-2 md:px-6 py-2 md:py-0">
								<div className="flex items-center gap-4">
									{!isContentOpen && (
										<button
											onClick={toggleContent}
											className="text-sm md:text-[14px] text-white bg-gray-800 bg-opacity-70 p-2 rounded-full flex gap-1 px-4 hover:bg-opacity-100 transition"
										>
											<IconArrowNarrowRight size={20} />
											Open
										</button>
									)}
									{isContentOpen && (
										<button
											onClick={toggleContent}
											className="text-[14px] text-white bg-gray-800 bg-opacity-70 p-2 rounded-full flex gap-1 px-4 hover:bg-opacity-100 transition"
										>
											<IconArrowNarrowLeft size={20} />
											Close
										</button>
									)}
									<h1 className="py-1 font-semibold text-sm md:text-md">
										{active_product?.product?.title || 'Loading Book...'}
									</h1>
								</div>
							</div>
						</div>

						{/* PDF Viewer Area */}
						<div className="flex-1 bg-gray-200 relative">
							{isLoadingPdf && (
								<div className="flex items-center justify-center h-full bg-gray-50">
									<div className="text-center">
										<div className="relative w-16 h-16 mx-auto mb-6">
											{/* Outer ring */}
											<div className="absolute inset-0 w-16 h-16 border-4 border-gray-200 rounded-full"></div>
											{/* Spinning ring */}
											<div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-500 border-r-blue-500 rounded-full animate-spin"></div>
											{/* Inner dot */}
											{/* <div className="absolute inset-0 flex items-center justify-center">
												<div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
											</div> */}
										</div>
										<h3 className="text-gray-700 text-xl font-semibold mb-2">Loading PDF...</h3>
										<p className="text-gray-500 text-sm">Please wait while we prepare your book</p>
									</div>
								</div>
							)}
						<div className={`${isLoadingPdf ? 'opacity-0' : 'opacity-100'} h-full`}>
							<iframe
								src={`/web/viewer.html?file=${API_URL}/lessons/book/${active_product?.product?._id}`}
								style={{width:'100%', height:'100%'}}
								title={active_product?.product?.title || 'Book PDF Viewer'}
								loading="lazy"
							/>
						</div>
						
						</div>


						{/* Action Button */}
						<div className="bg-white border-t py-4 px-6 flex justify-center items-center sticky bottom-0 w-full left-0">
							{!active_product?.ebookAccess?.isCompleted ? (
								active_product._id && (
									<button 
										onClick={handleCompleteChapter}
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
												Mark as Complete <IconArrowNarrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
											</>
										)}
									</button>
								)
							) : (
								<div className="flex gap-3 animate-in slide-in-from-bottom-4 duration-500">
									<Link 
										to="/dashboard"
										className="text-sm text-white bg-green-600 p-2 rounded-md flex gap-1 px-4 hover:bg-green-700 transform hover:scale-105 transition-all duration-300 ease-in-out group"
									>
										Continue Reading
										<IconArrowNarrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
									</Link>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Completion Popups */}
				<PopupOverlayWhite isOpen={isPopupOpen} onClose={() => closePopup()}>
					{popupType == 'chaptercomplete' && (
						<div className="p-2 bg-white rounded-lg max-w-md mx-auto text-center animate-in zoom-in-95 duration-300">
							<div className="mx-auto mb-6 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
								</svg>
							</div>
							
							<h2 className="text-2xl font-bold text-gray-800 mb-2">
								Congratulations!
							</h2>
							<h3 className="text-md font-light text-gray-800 mb-6">
								You have completed the book: {active_product?.product?.title || 'Book Title'}
							</h3>
							
							<Link 
								to="/dashboard"
								// onClick={() => handleContinue()}
								className="w-full bg-black text-white py-3 px-6 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors duration-200"
							>
								GO TO DASHBOARD
							</Link>
						</div>
					)}
				</PopupOverlayWhite>
			</div>
		</WebLayout>
	)
}
