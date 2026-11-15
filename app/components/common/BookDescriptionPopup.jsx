import { Link } from "@remix-run/react";
import Button from "../Button";
import { Routespath } from "../../lib/routes";

export default function BookDescriptionPopup({book, onDownloadFree}) {
  return (
		<div className="w-full max-w-4xl m-auto h-full text-white">
			<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-5 xl:py-8 px-4 xl:px-8">
				<div className="flex items-center justify-center mb-4">
					<img loading="lazy" decoding="async" src={book.imgSrc} alt={book.title || "Book Cover"} className="h-full max-h-[12rem] xl:max-h-[16rem] rounded-lg" />
				</div>
				<div className="text-md xl:text-[1.25rem] font-semibold mb-1 xl:mb-1">{book?.title}</div>
				{(book?.price != null && book?.price != 0) && (
					<div className="text-lg xl:text-xl font-semibold mb-2 md:mb-3">$ {book?.price} <span className="text-sm ms-1 text-white/80">(e-book)</span></div> 
				)}
				<div className="mb-7">
					{book?.description?.map((item, index) => (
						<div key={index} className="text-sm xl:text-md mb-2 md:mb-4">
							{item.type == "para" && <p>{item.data}</p>}
							{item.type == "list" && (
								<ul>
									{item.data.map((listItem, listIndex) => (
										<li key={`${listIndex}_po`} className="list-disc ml-5">
											{listItem}
										</li>
									))}
								</ul>
							)}
						</div>
					))}
				</div>
				<div className="relative flex items-center gap-3 flex-row flex-wrap">
					{(book?.price != null && book?.price != 0) && (
						<Link to={`/order/${book._id}`} prefetch="intent">
							<Button text="Buy e-book (PDF)" size="small" />
						</Link>
					)}
					{(book?._id === "101-ways-to-use-ai" || book?.title?.includes("101 Ways to Use AI")) && (
						<Button 
							text="Download for free" 
							size="small" 
							onClick={() => onDownloadFree && onDownloadFree(book)} 
						/>
					)}
					{(book?.title == "Ultimate Personal Brand Checklist") && (
						<Link to={`${Routespath.personalbrandcoaching}?download_checklist=true`} prefetch="intent">
							<Button text="Download for free" size="small" />
						</Link>
					)}
					{book?.amazonLink && (
						<a href={book?.amazonLink} target="_blank" rel="noopener noreferrer">
							<Button size="small">
								<img loading="lazy" decoding="async" src="/images/amazon_icon.png" alt="Amazon" className="h-4 mr-1 inline-block rounded-full" /> Buy on Amazon (Paperback)
							</Button>
						</a>
					)}
				</div>
      </div>
    </div>
  )
}
