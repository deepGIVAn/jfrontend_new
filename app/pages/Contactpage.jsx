// import React from 'react'

import Consultancy from "../components/contact/Consultancy"
import ContactHeroSection from "../components/contact/ContactHeroSection"
import Enquiryform from "../components/contact/Enquiryform"
import Faq from "../components/contact/Faq"
import Whywork from "../components/contact/Whywork"
import WebLayout from "../layouts/WebLayout"

const Contactpage = () => {
	return (
		<WebLayout>
			<div className="bg-dark-100">
				<ContactHeroSection />
				<Enquiryform />
				<Consultancy />
				<Faq />
				<Whywork />
			</div>
		</WebLayout>
	)
}

export default Contactpage