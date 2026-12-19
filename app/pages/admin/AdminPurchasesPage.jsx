

import { useEffect, useState } from "react";
import { IconCreditCard, IconShoppingCart, IconCheck, IconX, IconSearch } from "@tabler/icons-react";
import clsx from "clsx";
import { usePurchaseService } from "../../services/purchaseService";
import { useRouteLoaderData } from "react-router";
import { API_URL } from "../../env";

function formatDate(dateString) {
	if (!dateString) return "N/A";
	try {
	const date = new Date(dateString);
	return date.toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
	} catch {
	return "N/A";
	}
}

export default function AdminPurchasesPage() {
	const [orders, setOrders] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [search, setSearch] = useState("");
	const { user } = useRouteLoaderData("routes/admin");
	const { getAllPurchases } = usePurchaseService();
	const [exportLoading, setExportLoading] = useState(false);

	const fetchOrders = () => {
		async function fetchOrdersAll() {
			setIsLoading(true);
			const response = await getAllPurchases({ user });
			if (response?.status === 200) {
				setOrders(response?.data?.data || []);
			} else {
				setOrders([]);
			}
			setIsLoading(false);
		}
		if (!user) return;
		if(orders.length > 0) return;
		fetchOrdersAll();
	}

	useEffect(() => {
	fetchOrders();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Top cards calculations
	const totalOrders = orders.length;
	const totalRevenue = orders.filter(o => o.paymentStatus == "completed").reduce((sum, o) => sum + (Number(o?.price) || 0), 0);
	const completedOrders = orders.filter(o => o.paymentStatus == "completed").length;
	const failedOrders = orders.filter(o => o.paymentStatus == "failed" || o.paymentStatus == "pending").length;

	// Filtered orders by search
	const filteredOrders = orders.filter(order => {
	if (!search.trim()) return true;
	const s = search.trim().toLowerCase();
	return (
		order?.orderId?.toLowerCase().includes(s) ||
		order?.user?.name?.toLowerCase().includes(s) ||
		order?.user?.email?.toLowerCase().includes(s) ||
		order?.product?.title?.toLowerCase().includes(s)
	);
	});
	
	const handleDownloadExcel = async () => {
		setExportLoading(true);
		try {
			const response = await fetch(`${API_URL}/purchases/export-excel`, {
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
			a.download = 'purchases.xlsx';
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
		<div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
		<div>
			<h1 className="text-2xl font-bold text-gray-900">Purchases Management</h1>
			<p className="text-gray-600 mt-1">Manage and view all customer orders</p>
		</div>
		{/* Search Bar & Export Button */}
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
			<div className="relative md:w-80 w-full">
			<span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
				<IconSearch size={18} />
			</span>
			<input
				type="text"
				className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 text-sm"
				placeholder="Search orders..."
				value={search}
				onChange={e => setSearch(e.target.value)}
			/>
			</div>
		</div>
		</div>

		{/* Statistics */}
		<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
		<div className="bg-white p-4 rounded-lg border border-gray-200">
			<div className="flex items-center justify-between">
			<div>
				<p className="text-sm text-gray-600">Total Orders</p>
				<p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
			</div>
			<IconShoppingCart className="text-blue-500" size={24} />
			</div>
		</div>
		<div className="bg-white p-4 rounded-lg border border-gray-200">
			<div className="flex items-center justify-between">
			<div>
				<p className="text-sm text-gray-600">Total Revenue</p>
				<p className="text-2xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
			</div>
			<IconCreditCard className="text-green-500" size={24} />
			</div>
		</div>
		<div className="bg-white p-4 rounded-lg border border-gray-200">
			<div className="flex items-center justify-between">
			<div>
				<p className="text-sm text-gray-600">Completed Orders</p>
				<p className="text-2xl font-bold text-gray-900">{completedOrders}</p>
			</div>
			<IconCheck className="text-purple-500" size={24} />
			</div>
		</div>
		<div className="bg-white p-4 rounded-lg border border-gray-200">
			<div className="flex items-center justify-between">
			<div>
				<p className="text-sm text-gray-600">Failed and Pending Orders</p>
				<p className="text-2xl font-bold text-gray-900">{failedOrders}</p>
			</div>
			<IconX className="text-red-500" size={24} />
			</div>
		</div>
		</div>

		{/* Orders Table */}
		<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
		<div className="overflow-x-auto">
			<table className="w-full">
			<thead className="bg-gray-50 border-b border-gray-200">
				<tr>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order No.</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
				<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
				</tr>
			</thead>
			<tbody className="bg-white divide-y divide-gray-200">
				{isLoading ? (
				<tr>
					<td colSpan="8" className="px-6 py-12 text-center text-gray-500">
					<div className="flex flex-col items-center">
						<div className="relative w-16 h-16 mx-auto mb-4">
						<div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
						<div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
						</div>
						<p className="text-gray-600 font-medium">Loading orders...</p>
						<p className="text-sm text-gray-500 mt-1">Please wait while we fetch your data</p>
					</div>
					</td>
				</tr>
				) : filteredOrders.length > 0 ? (
				filteredOrders.map((order, idx) => (
					<tr key={order.orderNo || idx} className="hover:bg-gray-50 transition-colors">
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.orderId}</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order?.price.toFixed(2)}</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(order?.createdAt)}</td>
					<td className="px-6 py-4 whitespace-nowrap">
						<span className={clsx(
						"inline-flex px-2 py-1 text-xs font-semibold rounded-full",
						order?.paymentStatus === "completed" ? "bg-green-100 text-green-800" :
						order?.paymentStatus === "pending" ? "bg-yellow-100 text-yellow-800" :
						order?.paymentStatus === "failed" ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"
						)}>
						{order?.paymentStatus}
						</span>
					</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
						{order?.product?.title?.length > 45
							? order.product.title.slice(0, 45) + '...'
							: order?.product?.title}
					</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.user?.name}</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.user?.email}</td>
					<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.paymentMethod || "N/A"}</td>
					</tr>
				))
				) : (
				<tr>
					<td colSpan="8" className="px-6 py-12 text-center text-gray-500">
					<div className="flex flex-col items-center">
						<IconShoppingCart size={48} className="text-gray-300 mb-4" />
						<p className="text-lg font-medium">No orders found</p>
						<p className="text-sm">No purchases have been made yet.</p>
					</div>
					</td>
				</tr>
				)}
			</tbody>
			</table>
		</div>
		</div>
	</div>
	);
}
