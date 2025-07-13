import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import { inputFloatingClasses, labelFloatingClasses } from "../../lib/utils";
import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";
import { Link } from "@remix-run/react";
import { BlogsData } from "../../data/blogs";

export default function AllBlogs() {
	// State for search and filtering
	const [selectedFilters, setSelectedFilters] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');
	
	// Pagination state
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(9);
	
	// Ref for dropdown
	const dropdownRef = useRef(null);
	
	// Category options
	const categories = [
		{name:"Brand Strategy", value:"brand_strategy"},
		{name:"Internal Brand", value:"internal_brand"},
		{name:"Brand Customer Experience", value:"brand_customer_experience"},
		{name:"Sales & Marketing", value:"sales_marketing"},
		{name:"AI", value:"ai"},
		{name:"Leadership", value:"leadership"},
	];
	
	// Handle click outside dropdown
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				const dropdown = document.getElementById('filterDropdown');
				if (dropdown) {
					dropdown.classList.add('hidden');
				}
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);
	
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
		return Blogs
			.filter(item => {
				if (selectedFilters.length === 0) return true;
				return selectedFilters.includes(item.category);
			})
			.filter(item => {
				if (!searchTerm) return true;
				return (
					(item.title && item.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
					(item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
					(item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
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

	return (
		<div className="bg-dark-100">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0 mt-[40px]">
				<SectionTitle
					text="All blogs"
					className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
				/>
			<div className="text-white mt-4 mb-8 min-w-[60%]">
				<div className="flex flex-row gap-6 items-center">
					<div className="relative min-w-[36%]">
						<input 
							type="text" 
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							id="hs-floating-underline-input-search" 
							className={clsx(inputFloatingClasses, 'pe-7')} 
							placeholder="Search blogs"
						/>
						<label htmlFor="hs-floating-underline-input-search" className={clsx(labelFloatingClasses)}>Search blogs</label>
						<IconSearch className="absolute right-0 top-0 translate-y-2/3 opacity-80 cursor-pointer" width={18} />
					</div>
					<div className="relative" ref={dropdownRef}>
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
								<img src="/svg/filter_icon.svg" alt="" className="cursor-pointer" />
							</div>
						</button>
						<div id="filterDropdown" className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-[5] hidden dropdown-menu">
							<div className="p-4 text-gray-500 text-sm flex flex-col gap-2">
								{categories.map((category, index) => (
									<label key={index} className="flex items-center space-x-2">
										<input
											type="checkbox"
											checked={selectedFilters.includes(category.value)}
											onChange={() => toggleFilter(category.value)}
											className="h-4 w-4 text-blue-600"
										/>
										<span>{category.name}</span>
									</label>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4">
				{(() => {
					// Get filtered items using the shared function
					const filteredItems = getFilteredItems();
					// Get current page items
					const indexOfLastItem = currentPage * itemsPerPage;
					const indexOfFirstItem = indexOfLastItem - itemsPerPage;
					const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
					return currentItems.map((item, index) => (
						<div key={`vc_${index}`}>
							<Link to={`/blog/${item?.slug}`}>
								<BlogCard item={item} />
							</Link>
						</div>
					));
				})()}
			</div>
			<div className="flex justify-between items-center text-white mt-6 md:mt-8 pb-2">
				<div>
					{(() => {
						const filteredItems = getFilteredItems();
						if (filteredItems.length > 0) {
							const start = (currentPage - 1) * itemsPerPage + 1;
							const end = Math.min(currentPage * itemsPerPage, filteredItems.length);
							return `${start}-${end} of ${filteredItems.length}`;
						} else {
							return "0-0 of 0";
						}
					})()}
				</div>
				<div className="min-w-[150px] flex flex-row gap-3 items-end justify-center">
					<div className="relative h-fit">
						<select 
							className={clsx(inputFloatingClasses)}
							value={itemsPerPage}
							onChange={handleItemsPerPageChange}
						>
							<option value="9" className="text-black">9</option>
							<option value="18" className="min-w-[14px] text-black">18</option>
							<option value="27" className="min-w-[14px] text-black">27</option>
							<option value="36" className="min-w-[14px] text-black">36</option>
							<option value="45" className="min-w-[14px] text-black">45</option>
							<option value="54" className="min-w-[14px] text-black">54</option>
						</select>
					</div>
					<button
						className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
						onClick={goToPreviousPage}
						disabled={currentPage === 1}
						style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
					>
						<IconChevronLeft className="h-4 w-4 text-white" />
					</button>
					<button
						className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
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
						<IconChevronRight className="h-4 w-4 text-white" />
					</button>
				</div>
			</div>
			</div>
		</div>
	)
}

export const BlogCard = ({item}) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[343/224] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6">
					<img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
				</div>
				<p className="font-medium text-md md:text-xl mb-2">
					{item.title}
				</p>
				<p className="opacity-60 text-md line-clamp-2">
					{item.text}
				</p>
			</div>
		</div>
	)
}



export const Blogs = BlogsData;