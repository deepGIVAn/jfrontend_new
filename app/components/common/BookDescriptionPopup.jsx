import { Link } from "@remix-run/react";
import Button from "../Button";

export default function BookDescriptionPopup({book}) {
  return (
		<div className="w-full max-w-4xl m-auto  py-12 xl:!py-24 h-full text-white">
			<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-5 xl:py-11 px-6 xl:px-16">
				<div className="flex items-center justify-center mb-4">
					<img src={book.imgSrc} alt="" className="h-full max-h-[12rem] xl:max-h-[16rem] rounded-lg" />
				</div>
				<div className="text-md xl:text-[1.25rem] font-semibold mb-1 xl:mb-1">{book?.title}</div>
				<div className="text-lg xl:text-xl font-semibold mb-2 md:mb-3">$ {book?.price}</div>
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
				<div className="relative">
					<Link to={`/order/${book.id}`} prefetch="intent">
						<Button text="Buy now" size="small" />
					</Link>
				</div>
      </div>
    </div>
  )
}
