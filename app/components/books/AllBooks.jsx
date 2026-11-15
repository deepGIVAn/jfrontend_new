// import React from 'react'
// import { Link } from "@remix-run/react";
import { BooksData } from "../../data/books";
import SectionTitle from "../SectionTitle";
import Button from "../Button";

const Books = BooksData;

export default function AllBooks({openPopup, openDownloadModal}) {
	return (
		<div className="bg-dark-100">
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0">
				<SectionTitle
					text="All Books"
					className="text-white sf-inter-heading !text-start text-xl md:text-3xl font-bold pb-2"
				/>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-4">
					{Books.map((item, index)=>(
						<div key={`vc_${index}`}>
							<BookCard item={item} openPopup={openPopup} openDownloadModal={openDownloadModal} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

const BookCard = ({item, openPopup, openDownloadModal}) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full flex flex-col justify-between gap-2">
				<div>
					<div className="overflow-hidden mb-4 md:mb-6">
						<img loading="lazy" decoding="async" src={item.imgSrc} alt={item.title} title={item.title} className="h-[243px] m-auto" />
					</div>
					<p className="font-medium text-md md:text-xl mb-2">
						{item.title}
					</p>
				</div>
				<div className="flex justify-between items-center">
					<div className="flex gap-4 items-center">
						{item?.soldOut ? <>
							<Button text="Buy now" size="small" customclassName="opacity-50 cursor-not-allowed disabled no-pointer-events" />
						</>:<>
							{(item?._id === "101-ways-to-use-ai" || item?.title?.includes("101 Ways to Use AI")) ? (
								<Button text="Download for free" size="small" onClick={() => (openDownloadModal ? openDownloadModal(item) : openPopup(item))} />
							) : item?.title?.includes('Ultimate Personal Brand Checklist') ? (
								<Button text="Download for free" size="small" onClick={() => openPopup(item)} />
							) : (
								<Button text="Buy now" size="small" onClick={() => openPopup(item)} />
							)}
						</>}
						{item?.soldOut ? <>
						</>:<>
							{(item?.price != null && item?.price != 0) &&
								<div>
									<p className="font-semibold text-md md:text-lg">
										${item.price}
									</p>
								</div>
							}
						</>}
					</div>
					{item?.soldOut ? <>
						<div className="text-yellow-300 text-sm">New editions in progress</div>
					</>:<>
						<Button text="View detail" size="smallin" onClick={() => openPopup(item)} />
					</>}
				</div>
			</div>
		</div>
	)
}