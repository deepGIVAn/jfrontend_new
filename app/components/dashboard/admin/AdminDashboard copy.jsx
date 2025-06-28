import React, { useState } from 'react';

const sidebarItems = [
	{ label: 'Home', icon: '🏠' },
	{
		label: 'Products',
		icon: '📦',
		dropdown: [
			'Courses',
			'Communities',
			'Digital Downloads',
			'Coaching & Webinars',
			'Memberships',
			'Video Library',
		],
	},
	{ label: 'Channels', icon: '🔗' },
	{ label: 'Marketing', icon: '💼' },
	{ label: 'Sales', icon: '💰' },
	{ label: 'Users', icon: '👤' },
	{ label: 'Analytics', icon: '📊' },
	{ label: 'Account', icon: '🧑‍💼' },
	{ label: 'Integrations', icon: '🔌' },
	{ label: 'Settings', icon: '⚙️' },
];

export default function AdminDashboard({ user }) {
	const [sidebarOpen, setSidebarOpen] = useState(true);
	const [productsOpen, setProductsOpen] = useState(true);

	return (
		<div className="flex h-screen bg-gray-50">
			{/* Sidebar */}
			<div
				className={`fixed z-20 inset-y-0 left-0 transition-all duration-300 bg-white border-r shadow-lg flex flex-col ${sidebarOpen ? 'w-60' : 'w-16'} overflow-hidden`}
			>
				<div className="flex items-center justify-between px-4 py-4 border-b relative">
					<span className={`font-bold text-lg tracking-wide transition-all duration-200 ${!sidebarOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>THINKIFIC</span>
					{/* Sidebar collapse button (always visible) */}
					<button
						className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white border shadow w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition z-30"
						onClick={() => setSidebarOpen((v) => !v)}
						aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
						style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
					>
						<span className="text-lg">{sidebarOpen ? '<' : '>'}</span>
					</button>
				</div>
				<nav className="flex-1 px-2 py-4 space-y-1">
					{sidebarItems.map((item) => (
						<div key={item.label}>
							{/* Products dropdown */}
							{item.label === 'Products' ? (
								<div>
									<button
										onClick={() => setProductsOpen((v) => !v)}
										className={`flex items-center w-full px-4 py-2 rounded-lg transition-colors ${productsOpen && sidebarOpen ? 'text-blue-700 font-bold bg-blue-50' : 'text-gray-700 hover:bg-gray-100'} ${!sidebarOpen ? 'justify-center px-0' : ''}`}
									>
										<span className="mr-3 text-xl">{item.icon}</span>
										<span className={`transition-all duration-200 ${!sidebarOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>{item.label}</span>
										{sidebarOpen && (
											<span className={`ml-auto text-xs transition-transform ${productsOpen ? 'rotate-90' : ''}`}>▶</span>
										)}
									</button>
									{/* Dropdown */}
									{productsOpen && sidebarOpen && (
										<div className="ml-8 mt-1 border-l-2 border-blue-600 pl-4 flex flex-col gap-1">
											{item.dropdown.map((sub) => (
												<a key={sub} href="#" className={`py-1 text-[15px] ${sub === 'Courses' ? 'text-blue-700 font-semibold' : 'text-gray-700'} hover:text-blue-700`}>{sub}</a>
											))}
										</div>
									)}
								</div>
							) : (
								<a
									href="#"
									className={`flex items-center px-4 py-2 rounded-lg transition-colors ${!sidebarOpen ? 'justify-center px-0' : ''} text-gray-700 hover:bg-gray-100`}
								>
									<span className="mr-3 text-xl">{item.icon}</span>
									<span className={`transition-all duration-200 ${!sidebarOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>{item.label}</span>
								</a>
							)}
						</div>
					))}
				</nav>
				<div className={`mt-auto px-4 py-4 border-t transition-all duration-200 ${!sidebarOpen ? 'px-0' : ''}`}>
					<div className="flex flex-col gap-2">
						<button className={`text-xs text-gray-500 flex items-center gap-2 ${!sidebarOpen ? 'justify-center' : ''}`}>
							<span>Plans</span>
							{sidebarOpen && <span className="bg-purple-200 text-purple-700 px-2 py-0.5 rounded text-[10px]">Upgrade</span>}
						</button>
						<button className={`text-xs text-gray-500 flex items-center gap-2 ${!sidebarOpen ? 'justify-center' : ''}`}>
							<span>Resource Center</span>
						</button>
					</div>
				</div>
			</div>
			{/* Main content */}
			<div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-16'}`}>
				{/* Topbar */}
				<div className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
					<button
						className="md:hidden p-2 rounded hover:bg-gray-100"
						onClick={() => setSidebarOpen(true)}
						aria-label="Open sidebar"
					>
						<svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
					</button>
					<div className="flex-1 flex justify-end">
						{/* Add user/account info here if needed */}
					</div>
				</div>
				{/* Dashboard content */}
				<div className="flex-1 overflow-y-auto p-8">
					<h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
						Welcome, {user?.name || 'Jerome'} <span className="wave">👋</span>
					</h1>
					<div className="text-gray-500 mb-6">Past 30 days</div>
					{/* Stats cards */}
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
						<div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
							<div className="text-2xl font-bold">0</div>
							<div className="text-gray-500">Revenue</div>
						</div>
						<div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
							<div className="text-2xl font-bold">0</div>
							<div className="text-gray-500">Leads</div>
						</div>
						<div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
							<div className="text-2xl font-bold">1</div>
							<div className="text-gray-500">New Accounts</div>
						</div>
					</div>
					{/* Recently edited products */}
					<div>
						<h2 className="text-xl font-semibold mb-4">Recently edited products</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="bg-white rounded-lg shadow p-4 flex flex-col">
								<div className="flex-1 flex items-center justify-center h-32 bg-gray-100 rounded mb-4">
									<span className="text-4xl">📝</span>
								</div>
								<div className="text-sm text-gray-500 mb-1">Course</div>
								<div className="font-semibold mb-1">The Turn ME On Personal Branding Course</div>
								<div className="text-xs text-gray-400">Dr. Jerome Joseph</div>
							</div>
							<div className="bg-white rounded-lg shadow p-4 flex flex-col">
								<img src="/assets/demo/linkedin-course.jpg" alt="LinkedIn Personal Branding Masterclass" className="h-32 w-full object-cover rounded mb-4" />
								<div className="text-sm text-gray-500 mb-1">Course</div>
								<div className="font-semibold mb-1">The LinkedIn Personal Branding Masterclass</div>
								<div className="text-xs text-gray-400">Dr. Jerome Joseph</div>
							</div>
							<div className="bg-white rounded-lg shadow p-4 flex flex-col">
								<img src="/assets/demo/brand-playbook.jpg" alt="The Brand Playbook Course" className="h-32 w-full object-cover rounded mb-4" />
								<div className="text-sm text-gray-500 mb-1">Course</div>
								<div className="font-semibold mb-1">The Brand Playbook Course</div>
								<div className="text-xs text-gray-400">Dr. Jerome Joseph</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
