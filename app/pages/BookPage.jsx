// import React from 'react'
import { useState } from 'react';
import AllBooks from '../components/books/AllBooks';
import BookHeroSection from '../components/books/BookHeroSection';
import Books from '../components/books/Books';
import GetStarted from '../components/books/GetStarted';
import Resources from '../components/books/Resources';
import Toolkits from '../components/books/Toolkits';
import WebLayout from '../layouts/WebLayout';
import PopupOverlay from '../components/common/PopupOverlay';
import BookDescriptionPopup from '../components/common/BookDescriptionPopup';

export default function BookPage() {
	const [popupData, setPopupData] = useState(false);
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	const openPopup = (book) => {
		if (!book) return;
		setPopupData(book);
		setIsPopupOpen(true);
	}

	const closePopup = () => {
		setPopupData(false)
		setIsPopupOpen(false);
	}
	
	return (
		<WebLayout>
			<div className='bg-dark-100'>
				<BookHeroSection />
				<Books openPopup={openPopup} />
				<AllBooks openPopup={openPopup} />
				<Toolkits />
				<Resources />
				<GetStarted />
				<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
					<BookDescriptionPopup book={popupData} />
				</PopupOverlay>
			</div>
		</WebLayout>
	)
}
