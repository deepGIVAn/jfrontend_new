import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import { inputFloatingClasses, labelFloatingClasses } from "../../lib/utils";
import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";
import { Link, useFetcher } from "@remix-run/react";
import { BlogCategories } from "../../utils/utils";

export default function AllBlogs({ blogs: initialBlogs, pagination: initialPagination }) {
	const [displayBlogs, setDisplayBlogs] = useState(initialBlogs || []);
	const [selectedFilters, setSelectedFilters] = useState([]);
	const [searchTerm, setSearchTerm] = useState('');
	const [currentPage, setCurrentPage] = useState(1);
	const fetcher = useFetcher();
	const dropdownRef = useRef(null);
	const activeSearchRef = useRef(''); // tracks the search term currently applied on the server
	const isInitialMount = useRef(true);

	const categories = BlogCategories;
	const pagination = fetcher.data?.pagination || initialPagination || { total: 0, pages: 1 };
	const totalPages = pagination.pages || 1;
	const isLoading = fetcher.state === 'loading';

	useEffect(() => {
		if (fetcher.data?.blogs) {
			setDisplayBlogs(fetcher.data.blogs);
		}
	}, [fetcher.data]);

	// Debounce search → API
	useEffect(() => {
		if (isInitialMount.current) {
			isInitialMount.current = false;
			return;
		}
		const timer = setTimeout(() => {
			activeSearchRef.current = searchTerm;
			setCurrentPage(1);
			const params = new URLSearchParams({ page: 1 });
			if (searchTerm) params.set('search', searchTerm);
			if (selectedFilters.length > 0) params.set('categories', selectedFilters.join(','));
			fetcher.load(`/blogs?${params.toString()}`);
		}, 400);
		return () => clearTimeout(timer);
	}, [searchTerm]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				const dropdown = document.getElementById('filterDropdown');
				if (dropdown) dropdown.classList.add('hidden');
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const toggleFilter = (type) => {
		const newFilters = selectedFilters.includes(type)
			? selectedFilters.filter(f => f !== type)
			: [...selectedFilters, type];
		setSelectedFilters(newFilters);
		setCurrentPage(1);
		const params = new URLSearchParams({ page: 1 });
		if (activeSearchRef.current) params.set('search', activeSearchRef.current);
		if (newFilters.length > 0) params.set('categories', newFilters.join(','));
		fetcher.load(`/blogs?${params.toString()}`);
	};

	// When both search and categories are active, apply category filter client-side on server search results
	const getFilteredItems = () => {
		if (selectedFilters.length === 0 || !activeSearchRef.current) return displayBlogs;
		return displayBlogs.filter(item => selectedFilters.includes(item.category));
	};

	const goToPage = (page) => {
		if (page < 1 || page > totalPages || page === currentPage) return;
		setCurrentPage(page);
		const params = new URLSearchParams({ page });
		if (activeSearchRef.current) params.set('search', activeSearchRef.current);
		if (selectedFilters.length > 0) params.set('categories', selectedFilters.join(','));
		fetcher.load(`/blogs?${params.toString()}`);
	};

	const filteredItems = getFilteredItems();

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
									<div className="opacity-60 text-sm">Filter</div>
									<img src="/svg/filter_icon.svg" alt="Filter Dr. Jerome Joseph Blogs" title="Filter Dr. Jerome Joseph Blogs" className="cursor-pointer" />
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

				<div className={clsx("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4 transition-opacity duration-200", isLoading && "opacity-40 pointer-events-none")}>
					{filteredItems.length > 0 ? (
						filteredItems.map((item, index) => (
							<div key={`vc_${index}`}>
								<Link to={`/blog/${item?.slug}`} prefetch="intent">
									<BlogCard item={item} />
								</Link>
							</div>
						))
					) : (
						<div className="col-span-3 text-white/60 text-center py-12">No blogs found.</div>
					)}
				</div>

				<div className="flex justify-between items-center text-white mt-6 md:mt-8 pb-2">
					<div className="text-sm opacity-70">
						{pagination.total > 0
							? `${((currentPage - 1) * 9) + 1}–${Math.min(currentPage * 9, pagination.total)} of ${pagination.total}`
							: `${filteredItems.length} results`}
					</div>
					<div className="flex flex-row gap-3 items-center">
						{totalPages > 1 && (
							<div className="relative h-fit">
								<select
									className={clsx(inputFloatingClasses)}
									value={currentPage}
									onChange={(e) => goToPage(Number(e.target.value))}
								>
									{Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
										<option key={p} value={p} className="text-black">{p}</option>
									))}
								</select>
							</div>
						)}
						<button
							className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => goToPage(currentPage - 1)}
							disabled={currentPage === 1 || isLoading}
						>
							<IconChevronLeft className="h-4 w-4 text-white" />
						</button>
						<button
							className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							onClick={() => goToPage(currentPage + 1)}
							disabled={currentPage === totalPages || isLoading}
						>
							<IconChevronRight className="h-4 w-4 text-white" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export const BlogCard = ({item}) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[960/540] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6">
					<img src={item.imageUrl} alt={item.title} title={item.title} className="w-full h-full object-cover" />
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
