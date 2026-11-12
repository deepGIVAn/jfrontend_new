import { Outlet } from "@remix-run/react";
import WebLayout from "../../layouts/WebLayout";
import { Form, NavLink } from "@remix-run/react";
import { IconBook2, IconBrandBlogger, IconBrandParsinta, IconBrandYoutube, IconChevronLeft, IconFileText, IconHome, IconLogout2, IconMail, IconMessageChatbot, IconMessageQuestion, IconShoppingBag, IconTemplate, IconUsers } from "@tabler/icons-react";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { Routespath } from "../../lib/routes";
import { useDispatch, useSelector } from "react-redux";
import { setFirstLogin } from "../../store/slices/helperSlice";

const sidebarItemsAdmin = [
	{ label: 'Home', icon: <IconHome size={18} />, type: 'link' , to: Routespath.admin },
	{ label: 'Courses', icon: <IconBrandParsinta size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'All Courses', to: Routespath.adminAllCourses },
			{ label: 'Video Library', to: Routespath.adminVideoLibrary },
		]
	},
	{ label: 'Books', icon: <IconBook2 size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'All Books', to: Routespath.adminBooks },
			{ label: 'Toolkits', to: Routespath.adminToolkits },
		]
	},
	{label: "Faqs", icon: <IconMessageQuestion size={18} />, type: "link" , to: Routespath.adminFaqs },
	{label: 'Blogs', icon: <IconBrandBlogger size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'Jerome Blogs', to: Routespath.adminBlogs },
			{ label: 'GBA Blogs', to: Routespath.adminGBABlogs },
			{ label: 'GSA Blogs', to: Routespath.adminGsaBlogs },
			{ label: 'STS Blogs', to: Routespath.adminStsBlogs },
		]
	},
	{label: 'Testimonials', icon: <IconMessageChatbot size={18} />, type: 'link' , to: Routespath.adminTestimonials },
	{label: 'Enquiries', icon: <IconMail size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'Jerome Enquiries', to: Routespath.adminEnquiries },
			{ label: 'GBA Enquiries', to: Routespath.adminGbaEnquiries },
			{ label: 'GSA Enquiries', to: Routespath.adminGsaEnquiries },
		]
	},
	{label: 'Users', icon: <IconUsers size={18} />, type: 'link' , to: Routespath.adminUsers },
	{label: 'Sales', icon: <IconShoppingBag size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'Orders', to: Routespath.adminPurchases },
		]
	},
	{label: "Videos", icon: <IconBrandYoutube size={18} />, type: "link" , to: Routespath.adminVideos },
	{label: "Home Page", icon: <IconHome size={18} />, type: 'dropdown', 
		dropdown: [
			{label: 'Thought Leadership', to: Routespath.adminThoughtLeadership },
			{label: 'Inspiration', to: Routespath.adminInspiration },
		]
	},
	{label: "Assets", icon: <IconFileText size={18} />, type: "link" , to: Routespath.adminAssets },
	{label: 'Templates', icon: <IconTemplate size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'Jerome Templates', to: Routespath.adminTemplates },
			{ label: 'GBA Templates', to: Routespath.adminGBATemplates },
		]
	},
]

const sidebarItemsSeo = [
	{label: "Faqs", icon: <IconMessageQuestion size={18} />, type: "link" , to: Routespath.adminFaqs },
	{label: 'Blogs', icon: <IconBrandBlogger size={18} />, type: 'dropdown',
		dropdown: [
			{ label: 'Jerome Blogs', to: Routespath.adminBlogs },
			{ label: 'GBA Blogs', to: Routespath.adminGBABlogs },
			{ label: 'GSA Blogs', to: Routespath.adminGsaBlogs },
			{ label: 'STS Blogs', to: Routespath.adminStsBlogs },
		]
	},
]

export default function AdminLayout({ user }) {
	const [sidebarItems, setSidebarItems] = useState([]);
	const firstLogin = useSelector(state => state.helper.firstLogin);
	const [isLoading, setIsLoading] = useState(!firstLogin);
	const dispatch = useDispatch();

	useEffect(() => {
		if (!firstLogin) {
			dispatch(setFirstLogin(true));
		}
		const timer = setTimeout(() => {
			setIsLoading(false);
		}, 4000); // 4 seconds loading

		if (user?.role == 'admin') {
			setSidebarItems(sidebarItemsAdmin);
		} else if (user?.role == 'seo') {
			setSidebarItems(sidebarItemsSeo);
		}

		return () => clearTimeout(timer);
	}, []);
	
	const [sidebarOpen1, setSidebarOpen] = useState(true);
	const [hoverSidebar, setHoverSidebar] = useState(false);
	const [openDropdown, setOpenDropdown] = useState(null);

	const sidebarOpen = hoverSidebar || sidebarOpen1;

	if (isLoading) {
		return (
			<div className="fixed inset-0 bg-[#0D0D12] flex items-center justify-center z-50">
				<div className="text-center">
					{/* Elegant loading text with glow effect */}
					<h1 className="text-xl !font-semibold md:text-4xl text-white mb-10  glow-text">
						Dashboard Loading...
					</h1>
					
					{/* Minimal animated underline */}
					<div className="relative w-96 h-1 bg-gray-800/20 rounded-full mx-auto overflow-hidden">
						<div className="absolute inset-0 bg-gradient-to-r from-[#faf8f8] via-[#ffffff] to-[#faf8f8] rounded-full animate-loading-bar"></div>
						<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full animate-shimmer"></div>
					</div>
					
					{/* Subtle pulsing indicator */}
					<div className="flex justify-center mt-8 text-white text-xl font-light glow-text">
						Loading your workspace...
						{/* <div className="w-3 h-3 bg-blue-400/60 rounded-full animate-gentle-pulse"></div> */}
					</div>
				</div>

				{/* Minimal CSS Animations */}
				<style dangerouslySetInnerHTML={{__html: `
					@keyframes loading-bar {
						0% { transform: translateX(-100%); }
						50% { transform: translateX(0%); }
						100% { transform: translateX(100%); }
					}
					
					@keyframes shimmer {
						0% { transform: translateX(-200%); opacity: 0; }
						50% { opacity: 1; }
						100% { transform: translateX(200%); opacity: 0; }
					}
					
					@keyframes gentle-pulse {
						0%, 100% { opacity: 0.3; transform: scale(1); }
						50% { opacity: 1; transform: scale(1.2); }
					}
					
					.glow-text {
						text-shadow: 
							0 0 20px rgba(147, 197, 253, 0.4),
							0 0 40px rgba(147, 197, 253, 0.3),
							0 0 60px rgba(168, 85, 247, 0.2);
						font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
						font-weight: 300;
					}
					
					.animate-loading-bar {
						animation: loading-bar 3s ease-in-out infinite;
					}
					
					.animate-shimmer {
						animation: shimmer 4s ease-in-out infinite;
					}
					
					.animate-gentle-pulse {
						animation: gentle-pulse 2.5s ease-in-out infinite;
					}
				`}} />
			</div>
		);
	}

	return (
		<WebLayout footer={false} user={user} animate={false} bot={false} header={false}>
			<div className="bg-white h-screen w-screen">
				<div className="flex h-screen bg-gray-50">
					<div
						className={`relative transition-all duration-300 bg-white border-r shadow-lg flex flex-col ${sidebarOpen ? 'w-72' : 'w-16'}`}
					>
						<div className="flex items-center justify-center px-4 py-4 border-b relative">
							<span className={`font-bold text-lg tracking-wide  ${!sidebarOpen ? 'opacity-0 w-0 h-[28px]' : 'opacity-100 w-auto'}`}>DASHBOARD</span>
							<button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white border shadow w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition z-30" onClick={() => setSidebarOpen(prev => !prev)}>
								{sidebarOpen ? <>
									<IconChevronLeft size={18} />
								</> : <>
									<IconChevronLeft size={18} className="rotate-180" />
								</>}
							</button>
						</div>
						<nav 
							className="flex-1 px-2 py-4 space-y-1"
							onMouseEnter={() => setHoverSidebar(true)}
							onMouseLeave={() => setHoverSidebar(false)}
						>
							{sidebarItems.map((item, index)=>(
								<div key={`${item.label}-${index}`}>
									{/* Products dropdown */}
									{item.type === 'dropdown' ? (
										<div>
											<button
												onClick={() => setOpenDropdown(openDropdown === `${item.label}-${index}` ? null : `${item.label}-${index}`)}
												className={`flex items-center w-full px-4 py-2 rounded-lg transition-colors ${openDropdown === `${item.label}-${index}` && sidebarOpen ? 'text-blue-700 font-bold bg-blue-50' : 'text-gray-700 hover:bg-gray-100'} ${!sidebarOpen ? 'justify-center px-0' : ''}`}
											>
												<span className={`${!sidebarOpen ? '' : 'mr-3'}`}>{item.icon}</span>
												{sidebarOpen && (
													<div className={`relative text-sm font-semibold !duration-0 ${!sidebarOpen ? 'opacity-0 w-0 absolute !text-white' : 'opacity-100 w-auto'}`}>{item.label}</div>
												)}
												{sidebarOpen && (
													<span className={`ml-auto text-xs transition-transform ${openDropdown === `${item.label}-${index}` ? 'rotate-90' : ''}`}><IconChevronLeft size={18} className="rotate-180" /></span>
												)}
											</button>
											{/* Dropdown */}
											{openDropdown === `${item.label}-${index}` && sidebarOpen && (
												<div className="ml-8 mt-1 border-l-2 border-gray-200 pl-4 flex flex-col gap-1">
													{item.dropdown.map((sub) => (
														<NavLink
															end
															key={sub.label} 
															to={sub.to} 
															className={({ isActive }) => 
																clsx(
																	'py-1 text-xs hover:text-blue-700 hover:font-semibold',
																	isActive ? 'text-blue-700 font-semibold' : 'text-gray-700'
																)
															}
															// className={`${({ isActive }) => isActive ? 'text-blue-700 font-semibold' : 'text-gray-700'}  py-1 text-[15px] hover:text-blue-700 hover:font-semibold`}
														>
															{sub.label}
														</NavLink>
													))}
												</div>
											)}
										</div>
									) : (
										<NavLink
											end
											onMouseEnter={() => setHoverSidebar(true)}
											// onMouseLeave={() => setHoverSidebar(false)}
											to={item.to}
											className={({ isActive }) =>
												clsx(
													'flex items-center px-4 py-2 rounded-lg transition-colors',
													!sidebarOpen && 'justify-center px-0',
													isActive ? 'text-blue-700 font-semibold bg-blue-50' : 'text-gray-700 hover:bg-gray-100'
												)
											}
										>
											<span className={`${!sidebarOpen ? '' : 'mr-3'}`}>{item.icon}</span>
											{sidebarOpen && (
												<div className={`relative text-sm font-semibold !duration-0 ${!sidebarOpen ? 'opacity-0 w-0 absolute !text-white' : 'opacity-100 w-auto'}`}>{item.label}</div>
											)}
											{/* <span className={`transition-all text-sm font-semibold duration-200 ${!sidebarOpen ? 'opacity-0 w-0 absolute' : 'opacity-100 w-auto'}`}>{item.label}</span> */}
										</NavLink>
									)}
								</div>
							))}
						</nav>
						<div 
							className={`mt-auto px-3 py-2 border-t transition-all duration-200 ${!sidebarOpen ? 'px-0' : ''}`}
							onMouseEnter={() => setHoverSidebar(true)}
							onMouseLeave={() => setHoverSidebar(false)}
						>
							<div className="flex flex-col gap-2">
							<Form method="post" action="/logout" className="w-full">
								<button
									className={`flex w-full items-center px-4 py-2 rounded-lg transition-colors ${!sidebarOpen ? 'justify-center px-0' : ''} text-gray-700 hover:bg-gray-100`}
								>
									<span className={`${!sidebarOpen ? '' : 'mr-2'}`}>
										<IconLogout2 size={18} className="text-red-500"  />
									</span>
									<span className={`transition-all text-xs font-semibold text-red-500 duration-200 ${!sidebarOpen ? 'opacity-0 w-0 absolute' : 'opacity-100 w-auto'}`}>Logout</span>
								</button>
							</Form>
							</div>
						</div>
					</div>
					<div className="w-full p-10 overflow-auto" data-lenis-prevent>
						<Outlet />
					</div>
				</div>
			</div>
		</WebLayout>
	)
}
