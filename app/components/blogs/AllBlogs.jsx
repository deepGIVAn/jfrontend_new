// import React from 'react'
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import { inputFloatingClasses, labelFloatingClasses } from "../../lib/utils";
import { IconChevronLeft, IconChevronRight, IconSearch } from "@tabler/icons-react";
import { Link } from "@remix-run/react";

export default function AllBlogs() {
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
							<input type="text" id="hs-floating-underline-input-email" className={clsx(inputFloatingClasses, 'pe-7')} placeholder="Search blogs"/>
							<label htmlFor="hs-floating-underline-input-email" className={clsx(labelFloatingClasses)}>Search blogs</label>
							<IconSearch className="absolute right-0 top-0 translate-y-2/3 opacity-80 cursor-pointer" width={18} />
						</div>
						<div className="opacity-60 text-sm">
							Filter
						</div>
						<img src="/svg/filter_icon.svg" alt="" className="cursor-pointer" />
				</div>
				
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4">
				{Blogs.map((item, index)=>(
					<div key={`vc_${index}`}>
						<Link to="/blog/1">
							<BlogCard item={item} />
						</Link>
					</div>
				))}
			</div>
			<div className="flex justify-between items-center text-white mt-6 md:mt-8 pb-2">
				<div>1-10 of 460</div>
				<div className="min-w-[150px] flex flex-row gap-3 items-end justify-center">
					<div className="relative h-fit">
						<select className={clsx(inputFloatingClasses)}>
							<option value="9" selected={true} className="text-black">9</option>
							<option value="18" className="min-w-[14px] text-black">18</option>
							<option value="27" className="min-w-[14px] text-black">27</option>
							<option value="36" className="min-w-[14px] text-black">36</option>
							<option value="45" className="min-w-[14px] text-black">45</option>
							<option value="54" className="min-w-[14px] text-black">54</option>
						</select>
					</div>
						<button
								className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
							>
								<IconChevronLeft className="h-4 w-4 text-white" />
						</button>
						<button
								className="relative h-9 w-9 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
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
					<img src={item.image} alt={item.title} className="w-full h-full object-cover" />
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

export const Blogs = [
	{
		title: "Why Digital Marketing Training is Essential for Small Medium Enterprises",
		image: "/images/books_1.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "How to Host a Successful Hybrid Event: Insights from Top Keynote Speakers",
		image: "/images/books_2.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "Internal Brand Training: The Secret to Building a Strong Organizational Culture",
		image: "/images/books_3.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "Why Digital Marketing Training is Essential for Small Medium Enterprises",
		image: "/images/books_4.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "How to Host a Successful Hybrid Event: Insights from Top Keynote Speakers",
		image: "/images/books_5.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "Internal Brand Training: The Secret to Building a Strong Organizational Culture",
		image: "/images/books_6.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "Why Digital Marketing Training is Essential for Small Medium Enterprises",
		image: "/images/books_7.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "How to Host a Successful Hybrid Event: Insights from Top Keynote Speakers",
		image: "/images/books_8.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	{
		title: "Internal Brand Training: The Secret to Building a Strong Organizational Culture",
		image: "/images/books_9.png",
		text: "Extraordinary leaders all have a mission to serve. Whether it's serving others or serving a greater good, they know hoxtraordinary leaders all have a Extraordinary leaders all have a mission to serve. Whether it’s serving others or serving a greater good, they know hoxtraordinary leaders all have a",
	},
	
]