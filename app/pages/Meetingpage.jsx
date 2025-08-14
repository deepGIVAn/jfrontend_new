// import React from 'react'
// import Casestudies from "../components/meeting/Casestudies"
import { useSearchParams } from "@remix-run/react"
import { useLenis } from "../components/LenisProvider"
import Checklist from "../components/meeting/Checklist"
import Downloadable from "../components/meeting/Downloadable"
import Enquiryform from "../components/meeting/Enquiryform"
import Meetingfaq from "../components/meeting/Meetingfaq"
import MeetingHeroSection from "../components/meeting/MeetingHeroSection"
import Publicphotos from "../components/meeting/Publicphotos"
import Technical from "../components/meeting/Technical"
import WebLayout from "../layouts/WebLayout"
import { useEffect } from "react"

const Meetingpage = ({ faqs }) => {
	const lenis = useLenis();
	const [searchParams] = useSearchParams();
	const target = searchParams.get("target");
	
	useEffect(() => {
		if (!target) return;
		setTimeout(() => {
			const element = document.getElementById(target);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
		},1000)
	}, [target])

	return (
		<WebLayout>
			<div className="bg-dark-100">
				<MeetingHeroSection />
				<Checklist />
				<Technical />
				<Meetingfaq faqs={faqs} />
				<Downloadable />
				{/* <Casestudies /> */}
				<Enquiryform />
				<Publicphotos />
			</div>
		</WebLayout>
	)
}

export default Meetingpage