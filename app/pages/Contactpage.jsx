// import React from 'react'

import BrandBluePrint from "../components/contact/BrandBluePrint"
// import Consultancy from "../components/contact/Consultancy"
import ContactHeroSection from "../components/contact/ContactHeroSection"
import Enquiryform from "../components/contact/Enquiryform"
import MapSection from "../components/contact/MapSection"
import Faq from "../components/contact/Faq"
// import Whywork from "../components/contact/Whywork"
import Whychoose from "../components/homepage/Whychoose"
// import { useLenis } from "../components/LenisProvider"
import WebLayout from "../layouts/WebLayout"

const Contactpage = ({ faqs }) => {
	// const lenis = useLenis();
	
	// const gotoContactForm = () => {
	// 	// Scroll to the element after state update
	// 	setTimeout(() => {
	// 		const element = document.getElementById(`contact-form`);
	// 		if (element && lenis.current) {
	// 			lenis.current.scrollTo(element, { offset: -110, duration: 1.5 });
	// 		}
	// 	}, 100);
	// }
	
	return (
		<WebLayout>
			<div className="bg-dark-100">
				<ContactHeroSection />
				<Enquiryform />
				<MapSection />
				{/* <Consultancy gotoContactForm={gotoContactForm} /> */}
				<BrandBluePrint />
				<Faq faqs={faqs} />
				<Whychoose discoverMore={false} />
				{/* <Whywork /> */}
			</div>
		</WebLayout>
	)
}

export default Contactpage