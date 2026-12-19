import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import { inputFloatingClasses, labelFloatingClasses } from "../../lib/utils";
import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";
import { Link } from "react-router";
import { loadBlogListing } from "../../utils/blogListingData";
import { BlogCategories } from "../../utils/utils";
import { blogsPagePath } from "../../utils/blogListing";

const pageLinkClass = (isActive) =>
	clsx(
		"min-w-9 h-9 px-2 rounded-full border border-white/15 flex items-center justify-center text-sm",
		isActive ? "bg-white/20" : "bg-dark-100/30 backdrop-blur-md hover:bg-white/10"
	);

const arrowClass =
	"relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center";

function getVisiblePageItems(current, total) {
	if (total <= 7) {
		return Array.from({ length: total }, (_, i) => i + 1);
	}

	const pages = new Set([1, total, current, current - 1, current + 1]);
	if (current <= 2) pages.add(3);
	if (current >= total - 1) pages.add(total - 2);

	const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
	const items = [];
	for (let i = 0; i < sorted.length; i += 1) {
		if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
			items.push("ellipsis");
		}
		items.push(sorted[i]);
	}
	return items;
}

export default function AllBlogs({ blogs: initialBlogs, pagination: initialPagination }) {
	const [selectedFilters, setSelectedFilters] = useState([]);
	const [searchTerm, setSearchTerm] = useState("");
	// Filtered results are loaded straight from the API in the browser (the site is static).
	const [filtered, setFiltered] = useState({ data: null, loading: false });
	const requestId = useRef(0);
	const loadFiltered = (query) => {
		const params = new URLSearchParams(query);
		const id = ++requestId.current;
		setFiltered((prev) => ({ ...prev, loading: true }));
		loadBlogListing({
			page: Number(params.get("page")) || 1,
			search: params.get("search") || "",
			categories: params.get("categories") || "",
		})
			.then((data) => {
				if (id === requestId.current) setFiltered({ data, loading: false });
			})
			.catch(() => {
				if (id === requestId.current) setFiltered((prev) => ({ ...prev, loading: false }));
			});
	};
	const dropdownRef = useRef(null);
	const activeSearchRef = useRef("");
	const isInitialMount = useRef(true);

	const categories = BlogCategories;
	const isFiltered = Boolean(searchTerm.trim() || selectedFilters.length > 0);
	const blogs = (isFiltered && filtered.data?.blogs) || initialBlogs || [];
	const pagination =
		(isFiltered && filtered.data?.pagination) || initialPagination || { total: 0, page: 1, pages: 1, limit: 9 };
	const currentPage = Number(pagination.page) || 1;
	const totalPages = Number(pagination.pages) || 1;
	const isLoading = filtered.loading;

	useEffect(() => {
		if (isInitialMount.current) {
			isInitialMount.current = false;
			return;
		}
		const timer = setTimeout(() => {
			activeSearchRef.current = searchTerm;
			const params = new URLSearchParams({ page: 1 });
			if (searchTerm) params.set("search", searchTerm);
			if (selectedFilters.length > 0) params.set("categories", selectedFilters.join(","));
			loadFiltered(params.toString());
		}, 400);
		return () => clearTimeout(timer);
	}, [searchTerm]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				const dropdown = document.getElementById("filterDropdown");
				if (dropdown) dropdown.classList.add("hidden");
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const toggleFilter = (type) => {
		const newFilters = selectedFilters.includes(type)
			? selectedFilters.filter((f) => f !== type)
			: [...selectedFilters, type];
		setSelectedFilters(newFilters);
		const params = new URLSearchParams({ page: 1 });
		if (activeSearchRef.current) params.set("search", activeSearchRef.current);
		if (newFilters.length > 0) params.set("categories", newFilters.join(","));
		loadFiltered(params.toString());
	};

	const getFilteredItems = () => {
		if (selectedFilters.length === 0 || !activeSearchRef.current) return blogs;
		return blogs.filter((item) => selectedFilters.includes(item.category));
	};

	const goToFilteredPage = (page) => {
		if (page < 1 || page > totalPages || page === currentPage) return;
		const params = new URLSearchParams({ page });
		if (activeSearchRef.current) params.set("search", activeSearchRef.current);
		if (selectedFilters.length > 0) params.set("categories", selectedFilters.join(","));
		loadFiltered(params.toString());
	};

	const filteredItems = getFilteredItems();
	const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
	const visiblePageItems = getVisiblePageItems(currentPage, totalPages);
	const visiblePageSet = new Set(visiblePageItems.filter((item) => item !== "ellipsis"));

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
								className={clsx(inputFloatingClasses, "pe-7")}
								placeholder="Search blogs"
							/>
							<label htmlFor="hs-floating-underline-input-search" className={clsx(labelFloatingClasses)}>
								Search blogs
							</label>
							<IconSearch className="absolute right-0 top-0 translate-y-2/3 opacity-80 cursor-pointer" width={18} />
						</div>
						<div className="relative" ref={dropdownRef}>
							<button
								data-filter-button
								onClick={(e) => {
									e.stopPropagation();
									document.getElementById("filterDropdown").classList.toggle("hidden");
								}}
							>
								<div className="flex flex-row items-center gap-6">
									<div className="opacity-60 text-sm">Filter</div>
									<img loading="lazy" decoding="async"
										src="/svg/filter_icon.svg"
										alt="Filter Dr. Jerome Joseph Blogs"
										title="Filter Dr. Jerome Joseph Blogs"
										className="cursor-pointer"
									/>
								</div>
							</button>
							<div
								id="filterDropdown"
								className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-[5] hidden dropdown-menu"
							>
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

				<div
					className={clsx(
						"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4 transition-opacity duration-200",
						isLoading && "opacity-40 pointer-events-none"
					)}
				>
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

				<div className="flex justify-between items-center text-white mt-6 md:mt-8 pb-2 gap-4">
					<div className="text-sm opacity-70 shrink-0">
						{pagination.total > 0
							? `${(currentPage - 1) * 9 + 1}–${Math.min(currentPage * 9, pagination.total)} of ${pagination.total}`
							: `${filteredItems.length} results`}
					</div>
					{totalPages > 1 && (
						<nav aria-label="Blog pagination" className="flex flex-row gap-2 items-center flex-wrap justify-end">
							{visiblePageItems.map((item, index) =>
								item === "ellipsis" ? (
									<span key={`ellipsis-${index}`} className="px-1 text-white/50" aria-hidden="true">
										…
									</span>
								) : isFiltered ? (
									<button
										key={item}
										type="button"
										onClick={() => goToFilteredPage(item)}
										className={pageLinkClass(item === currentPage)}
										aria-current={item === currentPage ? "page" : undefined}
										disabled={isLoading}
									>
										{item}
									</button>
								) : (
									<Link
										key={item}
										to={blogsPagePath(item)}
										prefetch="intent"
										className={pageLinkClass(item === currentPage)}
										aria-current={item === currentPage ? "page" : undefined}
									>
										{item}
									</Link>
								)
							)}
							{!isFiltered &&
								pageNumbers
									.filter((p) => !visiblePageSet.has(p))
									.map((p) => (
										<Link key={`seo-${p}`} to={blogsPagePath(p)} className="sr-only">
											Page {p}
										</Link>
									))}
							{isFiltered ? (
								<>
									<button
										type="button"
										className={clsx(arrowClass, "disabled:opacity-50")}
										onClick={() => goToFilteredPage(currentPage - 1)}
										disabled={currentPage === 1 || isLoading}
										aria-label="Previous page"
									>
										<IconChevronLeft className="h-4 w-4 text-white" />
									</button>
									<button
										type="button"
										className={clsx(arrowClass, "disabled:opacity-50")}
										onClick={() => goToFilteredPage(currentPage + 1)}
										disabled={currentPage === totalPages || isLoading}
										aria-label="Next page"
									>
										<IconChevronRight className="h-4 w-4 text-white" />
									</button>
								</>
							) : (
								<>
									{currentPage > 1 ? (
										<Link to={blogsPagePath(currentPage - 1)} prefetch="intent" className={arrowClass} aria-label="Previous page">
											<IconChevronLeft className="h-4 w-4 text-white" />
										</Link>
									) : (
										<span className={clsx(arrowClass, "opacity-50")} aria-disabled="true">
											<IconChevronLeft className="h-4 w-4 text-white" />
										</span>
									)}
									{currentPage < totalPages ? (
										<Link to={blogsPagePath(currentPage + 1)} prefetch="intent" className={arrowClass} aria-label="Next page">
											<IconChevronRight className="h-4 w-4 text-white" />
										</Link>
									) : (
										<span className={clsx(arrowClass, "opacity-50")} aria-disabled="true">
											<IconChevronRight className="h-4 w-4 text-white" />
										</span>
									)}
								</>
							)}
						</nav>
					)}
				</div>
			</div>
		</div>
	);
}

export const BlogCard = ({ item }) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[960/540] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6 image-frame image-wrapper">
					<img src={item.imageUrl} alt={item.title} title={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
				</div>
				<p className="font-medium text-md md:text-xl mb-2">{item.title}</p>
				<p className="opacity-60 text-md line-clamp-2">{item.text || item.description}</p>
			</div>
		</div>
	);
};
