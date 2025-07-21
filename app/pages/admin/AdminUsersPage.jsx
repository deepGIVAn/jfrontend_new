import { useRouteLoaderData } from "@remix-run/react";
import { useEffect, useState } from "react";
import { IconSearch, IconUser, IconMail, IconPhone, IconBuilding, IconUsers, IconUserCheck, IconUserX, IconClock } from "@tabler/icons-react";
import clsx from "clsx";
import { useUserService } from "../../services/userService";
import { format, parseISO } from "date-fns";
import { API_URL } from "../../env";

export default function AdminUsersPage() {
	const [users, setUsers] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const { getAllUsers, updateUserStatus } = useUserService();
	const { user } = useRouteLoaderData("routes/admin");
	const [exportLoading, setExportLoading] = useState(false);

	useEffect(() => {
		async function getUsers() {
			setIsLoading(true);
			try {
				const response = await getAllUsers({ user });
				console.log('Users API Response:', response); // Debug log
				if (response?.status === 200) {
					const data = response?.data;
					if (data && Array.isArray(data?.data)) {
						setUsers(data.data);
					} else if (Array.isArray(data)) {
						setUsers(data);
					} else {
						setUsers([]);
					}
				} else {
					setUsers([]);
				}
			} catch (error) {
				console.error('Error fetching users:', error);
				setUsers([]);
			} finally {
				setIsLoading(false);
			}
		}
		if (users.length === 0) {
			getUsers();
		}
	}, []);

	// Filter users based on search query
	const filteredUsers = Array.isArray(users) ? users.filter(user => {
		if (!searchQuery) return true;
		const query = searchQuery.toLowerCase();
		return (
			user.fullName?.toLowerCase().includes(query) ||
			user.name?.toLowerCase().includes(query) ||
			user.email?.toLowerCase().includes(query) ||
			user.phoneNumber?.toLowerCase().includes(query) ||
			user.phone?.toLowerCase().includes(query) ||
			user.business?.toLowerCase().includes(query) ||
			user.company?.toLowerCase().includes(query)
		);
	}) : [];

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		try {
			const date = parseISO(dateString);
			return format(date, 'MMM dd, yyyy');
		} catch {
			return "N/A";
		}
	};

	// const handleStatusToggle = async (userId, currentStatus) => {
	// 	try {
	// 		const newStatus = currentStatus ? false : true; // Toggle boolean value
	// 		const response = await updateUserStatus({ userId, status: newStatus, user });
	// 		if (response?.status === 200) {
	// 			// Update the user in the local state
	// 			setUsers(users.map(u => 
	// 				u._id === userId ? { ...u, status: newStatus } : u
	// 			));
	// 		}
	// 	} catch (error) {
	// 		console.error('Error updating user status:', error);
	// 	}
	// };

	const getStatusColor = (status) => {
		// Handle both boolean and string status values
		const isActive = status === true || status === 'active';
		return isActive 
			? "bg-green-100 text-green-800" 
			: "bg-red-100 text-red-800";
	};

	const handleDownloadExcel = async () => {
		setExportLoading(true);
		try {
			const response = await fetch(`${API_URL}/auth/export-users`, {
				method: 'GET',
				headers: {
					"Content-Type": "application/json",
					"Authorization": user?.token ? `Bearer ${user.token}` : ''
				}
			});
			if (!response.ok) throw new Error('Failed to download');
			const blob = await response.blob();
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'users.xlsx';
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.URL.revokeObjectURL(url);
		} catch (error) {
			console.log("Error downloading Excel:", error);
		} finally {
			setExportLoading(false);
		}
	}

	return (
		<div>
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">Users Management</h1>
					<p className="text-gray-600 mt-1">Manage and view all registered users</p>
				</div>

				<div className="flex flex-col md:flex-row gap-3 w-full md:w-auto md:items-center">
					<button
						onClick={() => handleDownloadExcel()}
						className="bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition-colors flex items-center justify-center"
						style={{ minWidth: 120 }}
						disabled={exportLoading}
					>
						{exportLoading ? (
						<span className="flex items-center">
							<svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
							<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
							<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
							</svg>
							Exporting...
						</span>
						) : (
						"Export to Excel"
						)}
					</button>
					{/* Search Box */}
					<div className="relative w-full sm:w-80">
						<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
							<IconSearch size={18} className="text-gray-400" />
						</div>
						<input
							type="text"
							placeholder="Search by name, email, phone, or business..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
						/>
					</div>
				</div>
			</div>

			{/* Loading State */}
			{isLoading ? (
				<div className="flex items-center justify-center py-12">
					<div className="text-center">
						<div className="relative w-16 h-16 mx-auto mb-4">
							<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
							<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
						</div>
						<p className="text-gray-600 font-medium">Loading users...</p>
						<p className="text-sm text-gray-500 mt-1">Please wait while we fetch user data</p>
					</div>
				</div>
			) : (
				<>
				{/* Statistics */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
					<div className="bg-white p-4 rounded-lg border border-gray-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-gray-600">Total Users</p>
								<p className="text-2xl font-bold text-gray-900">{Array.isArray(users) ? users.length : 0}</p>
							</div>
							<IconUsers className="text-blue-500" size={24} />
						</div>
					</div>
					<div className="bg-white p-4 rounded-lg border border-gray-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-gray-600">Search Results</p>
								<p className="text-2xl font-bold text-gray-900">{filteredUsers.length}</p>
							</div>
							<IconSearch className="text-green-500" size={24} />
						</div>
					</div>
					<div className="bg-white p-4 rounded-lg border border-gray-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-gray-600">Active Users</p>
								<p className="text-2xl font-bold text-gray-900">
									{Array.isArray(users) ? users.filter(u => u.status === true || u.status === 'active').length : 0}
								</p>
							</div>
							<IconUserCheck className="text-green-500" size={24} />
						</div>
					</div>
					<div className="bg-white p-4 rounded-lg border border-gray-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-gray-600">Inactive Users</p>
								<p className="text-2xl font-bold text-gray-900">
									{Array.isArray(users) ? users.filter(u => u.status === false || u.status === 'inactive').length : 0}
								</p>
							</div>
							<IconUserX className="text-red-500" size={24} />
						</div>
					</div>
				</div>

				{/* Users Table */}
				<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead className="bg-gray-50 border-b border-gray-200">
								<tr>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Business Types</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
									{/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th> */}
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{filteredUsers.length > 0 ? (
									filteredUsers.map((userData, index) => (
										<tr key={userData._id || index} className="hover:bg-gray-50 transition-colors">
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="flex items-center">
													<div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
														<IconUser size={16} className="text-blue-600" />
													</div>
													<div>
														<div className="text-sm font-medium text-gray-900">
															{userData.fullName || userData.name || 'N/A'}
														</div>
													</div>
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="flex items-center text-sm text-gray-900">
													<IconMail size={14} className="text-gray-400 mr-2" />
													{userData.email || 'N/A'}
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="flex items-center text-sm text-gray-900">
													<IconPhone size={14} className="text-gray-400 mr-2" />
													{userData.phoneNumber || userData.phone || 'N/A'}
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<div className="flex items-center text-sm text-gray-900">
													<IconBuilding size={14} className="text-gray-400 mr-2" />
													{userData.business || userData.company || 'N/A'}
												</div>
											</td>
											<td className="px-6 py-4 whitespace-nowrap">
												<span className={clsx(
													"inline-flex px-2 py-1 text-xs font-semibold rounded-full",
													getStatusColor(userData.status)
												)}>
													{(userData.status === true || userData.status === 'active') ? 'Active' : 'Inactive'}
												</span>
											</td>
											<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
												<div className="flex items-center">
													<IconClock size={14} className="text-gray-400 mr-2" />
													{formatDate(userData.createdAt || userData.joinedAt)}
												</div>
											</td>
											{/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
												<button
													onClick={() => handleStatusToggle(userData._id, userData.status)}
													className={clsx(
														"inline-flex items-center gap-1 px-3 py-1 rounded-md transition-colors",
														(userData.status === true || userData.status === 'active') 
															? "bg-red-50 text-red-700 hover:bg-red-100"
															: "bg-green-50 text-green-700 hover:bg-green-100"
													)}
												>
													{(userData.status === true || userData.status === 'active') ? (
														<>
															<IconUserX size={16} />
															Deactivate
														</>
													) : (
														<>
															<IconUserCheck size={16} />
															Activate
														</>
													)}
												</button>
											</td> */}
										</tr>
									))
								) : (
									<tr>
										<td colSpan="7" className="px-6 py-12 text-center text-gray-500">
											<div className="flex flex-col items-center">
												<IconUsers size={48} className="text-gray-300 mb-4" />
												<p className="text-lg font-medium">No users found</p>
												<p className="text-sm">
													{searchQuery 
														? `No users match your search for "${searchQuery}".`
														: "No users have registered yet."
													}
												</p>
											</div>
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				</div>
				</>
			)}
		</div>
	)
}
