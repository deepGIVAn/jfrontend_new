import { useState } from "react";
import clsx from 'clsx';
import { inputFloatingClasses, labelFloatingClasses } from "../../../lib/utils";
import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";

export default function PurchaseHistory({purchaseHistory=[]}) {
	// console.log("PurchaseHistory component rendered with data:", purchaseHistory1);
	
	// const purchaseHistory = [
	// 	{
	// 		id: "#1532",
	// 		date: "12/04/2024",
	// 		product: "Jon Doe",
	// 		type: "Book",
	// 		amount: "$95.00"
	// 	},
	// 	// {
	// 	// 	id: "#1531",
	// 	// 	date: "12/04/2024",
	// 	// 	product: "Jon Doe",
	// 	// 	type: "Book",
	// 	// 	amount: "$95.00"
	// 	// },
	// 	// {
	// 	// 	id: "#1530",
	// 	// 	date: "12/04/2024",
	// 	// 	product: "The LinkedIn personal branding masterclass",
	// 	// 	type: "Program",
	// 	// 	amount: "$95.00"
	// 	// },
	// ];
	
	// Use an array to track multiple selected filter types
	const [selectedFilters, setSelectedFilters] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');
	
	// Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(10);
	
	// Function to handle filter selection - allows multiple selections
	const toggleFilter = (type) => {
		if (selectedFilters.includes(type)) {
			// If already selected, remove it
			setSelectedFilters(selectedFilters.filter(filter => filter !== type));
		} else {
			// If not selected, add it
			setSelectedFilters([...selectedFilters, type]);
		}
		// Reset to first page when filters change
		setCurrentPage(1);
	};

	// Function to get filtered items
	const getFilteredItems = () => {
		return purchaseHistory
			.filter(item => {
				if (selectedFilters.length === 0) return true;
				return selectedFilters.includes(item?.product?.type.toLowerCase());
			})
			.filter(item => {
				if (!searchTerm) return true;
				return (
					item?.product?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item?.product?.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item?.orderId.toLowerCase().includes(searchTerm.toLowerCase())
				);
			});
	};

	// Function to handle page change
	const goToNextPage = () => {
		const filteredItems = getFilteredItems();
		const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1);
		}
	};

	const goToPreviousPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};

	// Function to handle items per page change
	const handleItemsPerPageChange = (e) => {
		setItemsPerPage(Number(e.target.value));
		setCurrentPage(1); // Reset to first page when changing items per page
	};

	function formatDate(dateString) {
		if (!dateString) return "N/A";
		try {
		const date = new Date(dateString);
		return date.toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
		} catch {
		return "N/A";
		}
	}
	
	return (
		<div className="max-w-7xl mx-auto py-20">
			<h2 className="text-xl font-bold mb-8">Purchase history</h2>
			{purchaseHistory.length === 0 ? (
				<>
					<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
						<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center w-full">
							<h3 className="font-medium text-lg mb-2">You don&apos;t have any payment history yet.</h3>
						</div>
					</div>
				</>
				):(
				<>
					{/* Search and Filter */}
					<div className="flex items-center mb-6 gap-6">
						<div className="relative min-w-[36%]">
							<input type="text"
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								id="hs-floating-underline-input-search"
								className={clsx(inputFloatingClasses, 'pe-7 !border-black')} placeholder="Search transactions"/>
							<label htmlFor="hs-floating-underline-input-search" className={clsx(labelFloatingClasses, "!text-black")}>Search transactions</label>
							<IconSearch className="absolute right-0 top-0 translate-y-2/3 opacity-80 cursor-pointer" width={18} />
						</div>
						<div className="relative">
							<button
								data-filter-button
								onClick={(e) => {
									e.stopPropagation();
									document.getElementById('filterDropdown').classList.toggle('hidden');
								}}
							>
							<div className="flex flex-row items-center gap-6">
								<div className="opacity-60 text-sm">
									Filter
								</div>
								<img src="/svg/filter_icon_black.svg" alt="" className="cursor-pointer" />
							</div>
							</button>
							<div id="filterDropdown" className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-[5] hidden dropdown-menu">
								<div className="p-4 text-gray-500">
									<label className="flex items-center space-x-2 mb-2">
										<input
											type="checkbox"
											checked={selectedFilters.includes('book')}
											onChange={() => toggleFilter('book')}
											className="h-4 w-4 text-blue-600"
										/>
										<span>Book</span>
									</label>
									{/* <label className="flex items-center space-x-2 mb-2">
										<input
											type="checkbox"
											checked={selectedFilters.includes('program')}
											onChange={() => toggleFilter('program')}
											className="h-4 w-4 text-blue-600"
										/>
										<span>Program</span>
									</label> */}
									<label className="flex items-center space-x-2">
										<input
											type="checkbox"
											checked={selectedFilters.includes('course')}
											onChange={() => toggleFilter('course')}
											className="h-4 w-4 text-blue-600"
										/>
										<span>Course</span>
									</label>
								</div>
							</div>
						</div>
					</div>
					{/* Purchase History Table */}
					<div className="overflow-x-auto">
						<table className="min-w-full bg-white">
							<thead>
								<tr className="bg-blue-600 text-white">
									<th className="py-4 px-6 text-left font-medium">
										Order ID
									</th>
									<th className="py-4 px-6 text-left font-medium">
										Product name
									</th>
									<th className="py-4 px-6 text-left font-medium">Product type</th>
									<th className="py-4 px-6 text-left font-medium">Date</th>
									<th className="py-4 px-6 text-left font-medium">
										Amount
									</th>
									<th className="py-4 px-6 text-left font-medium">
										Payment Method
									</th>
									<th className="py-4 px-6 text-left font-medium">
										Payment Status
									</th>
									{/* <th className="py-4 px-6 text-left font-medium">Receipt</th> */}
								</tr>
							</thead>
							<tbody>
								{(() => {
									// Get filtered items using the shared function
									const filteredItems = getFilteredItems();
									// Get current page items
									const indexOfLastItem = currentPage * itemsPerPage;
									const indexOfFirstItem = indexOfLastItem - itemsPerPage;
									const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
									return currentItems.map((item, index) => (
										<tr
											key={index}
											className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
										>
										<td className="py-4 px-6 border-t">{item?.orderId}</td>
										<td className="py-4 px-6 border-t">{item?.product?.title}</td>
										<td className="py-4 px-6 border-t !capitalize">{item?.product?.type}</td>
										<td className="py-4 px-6 border-t">{formatDate(item?.createdAt)}</td>
										<td className="py-4 px-6 border-t">${item?.price}</td>
										<td className="py-4 px-6 border-t !capitalize">{item?.paymentMethod}</td>
										<td className="py-4 px-6 border-t !capitalize">{item?.paymentStatus}</td>
											{/* <td className="py-4 px-6 border-t">
												<button
													onClick={() => console.log(`Download receipt for ${item.id}`)}
													className="text-blue-600 hover:underline"
												>
													Download
												</button>
											</td> */}
										</tr>
									));
								})()}
							</tbody>
						</table>
					</div>
					{/* Pagination */}
					<div className="flex justify-between items-center mt-6">
						<div className="text-sm text-gray-600">
							{(() => {
								const filteredItems = getFilteredItems();
								if (filteredItems.length > 0) {
									const start = (currentPage - 1) * itemsPerPage + 1;
									const end = Math.min(currentPage * itemsPerPage, filteredItems.length);
									return `${start} - ${end} of ${filteredItems.length}`;
								} else {
									return "0 - 0 of 0";
								}
							})()}
						</div>
						<div className="flex items-center gap-4">
							<select
								className={clsx(inputFloatingClasses, '!text-black !border-black')}
								value={itemsPerPage}
								onChange={handleItemsPerPageChange}
							>
								<option value={10}>10</option>
								<option value={20}>20</option>
								<option value={50}>50</option>
							</select>
							<div className="flex gap-4">
								<button
									className="relative h-9 w-9 rounded-full bg-dark-100/10 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={goToPreviousPage}
									disabled={currentPage === 1}
									style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
								>
									<IconChevronLeft className="h-4 w-4 text-black" />
								</button>
								<button
									className="relative h-9 w-9 rounded-full bg-dark-100/10 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
									onClick={goToNextPage}
									disabled={(() => {
										const filteredItems = getFilteredItems();
										return currentPage >= Math.ceil(filteredItems.length / itemsPerPage);
									})()}
									style={{ opacity: (() => {
										const filteredItems = getFilteredItems();
										return currentPage >= Math.ceil(filteredItems.length / itemsPerPage) ? 0.5 : 1;
									})() }}
								>
									<IconChevronRight className="h-4 w-4 text-black" />
								</button>
							</div>
						</div>
					</div>
				</>
			)}
		</div>
	)
}
