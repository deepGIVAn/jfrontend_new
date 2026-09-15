import { useState } from "react";
import { IconArrowBarToDown, IconChevronRight } from "@tabler/icons-react";
import Button from "../../Button";
// import { Link } from "@remix-run/react";
import { BooksData } from "../../../data/books";
import { Link } from "@remix-run/react";
import { API_URL } from "../../../env";
// import { useProductService } from "../../../services/productService";
// import { useEffect, useState } from "react";
// import { restartLenis, useLenis } from "../../LenisProvider";

export default function Books({openPopup, user, purchasedBooks}) {
  const [downloadingId, setDownloadingId] = useState(null);

	// const { getActiveProducts } = useProductService();
	// const [purchasedBooks, setPurchasedBooks] = useState([]);
	// const lenis = useLenis();

	// const fetchActiveBooks = async () => {
	// 	const response = await getActiveProducts({data: { type: 'book' }, user});
	// 	console.log(response);
	// 	if (response.status == 200) {
	// 		setPurchasedBooks(response?.data?.data || []);
	// 		restartLenis(lenis);
	// 		setTimeout(() => {
	// 			restartLenis(lenis);
	// 		}, 1000);
	// 	}
	// }

	// useEffect(() => {
	// 	if (!user) return;
	// 	if (purchasedBooks.length > 0) return;
	// 	fetchActiveBooks();
	// },[])

  const handleDownload = async (book) => {
	setDownloadingId(book?.product?._id);
	try {
		const response = await fetch(`${API_URL}/lessons/book-pdf/${book.product._id}`, {
      method: 'GET',
      headers: {
		"Content-Type": "application/json",
		"Authorization": user?.token ? `Bearer ${user.token}` : ''
      }
    });

    if (response.ok) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = book?.product?.title || 'book.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setDownloadingId(null);
    } else {
		alert('Failed to download PDF');
      setDownloadingId(null);
    }
	} catch (error) {
		setDownloadingId(null);
	}
  };

	return (
		<div>
			<div className="max-w-7xl mx-auto py-20">
				<h2 className="text-xl font-bold mb-8">Your Books</h2>
				{purchasedBooks.length === 0 ? (
					<>
						<div className="bg-gradient-to-br from-[#A6B2EB08] to-[#A6B2EB03] p-[1.5px] rounded-2xl">
							<div className="bg-[#F5F9FB] rounded-2xl p-8 text-center w-full">
								<h3 className="font-medium text-lg mb-2">You haven’t purchased in any books yet.</h3>
							</div>
						</div>
					</>
				):(
					<>
						<div>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
								{purchasedBooks.map((book, index) => (
									<div key={index} className="p-[1.5px] rounded-2xl">
										<div className="bg-[#F5F9FB] rounded-2xl p-6 h-full flex justify-between flex-col">
											<div>
												<div className="flex justify-center mb-4">
													<img src={book?.product?.imgSrc} alt={book?.product?.title} className="h-48 object-contain" />
												</div>
												<div>
													<h3 className="font-medium text-lg mb-1">{book?.product?.title}</h3>
												</div>
											</div>
											<div className='flex justify-between items-end'>
<button
  onClick={() => handleDownload(book)}
  className="rounded-full p-2 bg-black flex items-center justify-center"
  disabled={downloadingId === book?.product?._id}
>
  {downloadingId === book?.product?._id ? (
	<svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
		<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
		
		<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
	</svg>
  ) : (
	<IconArrowBarToDown color="white" size={18} />
  )}
</button>
												<div className="mt-4 flex justify-end items-end">
													<Link to={`/read-book/${book?.product?._id}`} prefetch="intent" className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
														<IconChevronRight size={18} className="text-white" />
													</Link>
												</div>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>
					</>
				)}
			</div>
			<div className="max-w-7xl mx-auto pb-20">
				<h2 className="text-xl font-bold mb-8">All Books</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{BooksData.map((item, index) => (
						<div key={index} className="p-[1.5px] rounded-2xl py-3">
							<div className=" w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(134,182,255,0.3)]">
								<div className="rounded-2xl h-full p-4 md:p-6 bg-[#F5F9FB] w-full flex flex-col justify-between">
									<div>
										<div className="overflow-hidden mb-4 md:mb-6">
											<img src={item.imgSrc} alt={item.title} className="h-[243px] m-auto" />
										</div>
										<p className="font-medium text-md md:text-xl mb-2">
											{item.title}
										</p>
									</div>
									<div className="flex justify-between items-center">
										<div className="flex gap-4 items-center">
											{item?.soldOut ? <>
												<Button text="Buy now" size="small" nohover={true} customclassName="opacity-50 cursor-not-allowed disabled no-pointer-events" />
											</>:<>
												{/* <Link to={`/order/${item._id}`} prefetch="intent">
													<Button text="Buy now" size="small" nohover={true} />
												</Link> */}
												{(item?._id === "101-ways-to-use-ai" || item?.title?.includes("101 Ways to Use AI")) ? (
													<Button text="Download for free" size="small" onClick={() => openPopup(item)} />
												) : item?.title.includes('Ultimate Personal Brand Checklist') ? (
													<Button text="Download for free" size="small" onClick={() => openPopup(item)} />
												) : (
													<Button text="Buy now" size="small" onClick={() => openPopup(item)} />
												)}
												{/* <Button text="Buy now" size="small" nohover={true} onClick={() => openPopup(item)} /> */}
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
											<div className="text-yellow-500 text-sm">New editions in progress</div>
										</>:<>
											<Button text="View detail" size="smallin" nohover={true} onClick={() => openPopup(item)} />
										</>}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
