import Button from "../Button"
import { useLenis } from "../LenisProvider";
// import SectionTitle from "../SectionTitle"

export default function AboutKeyword({ page }) {
	const lenis = useLenis();
	const gotoContact = () => {
		const element = document.getElementById(`contact-form`);
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	}
	
	return (
		<div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[80px] pb-[20px] md:py-[80px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						{/* <SectionTitle
							text={page.keywordsTitle || ''}
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							
							{page.keywordsParagraph || ''}
						</div> */}
					<div className="keywords-content" dangerouslySetInnerHTML={{ __html: page.keywordsParagraph || '' }} />
				</div>
				<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-6 md:mt-8 items-center mb-6">
					<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(page?.heroTitle || '')}`} target='_blank' rel="noreferrer">
						<Button
							size="largein"
						>
							<div className="flex gap-2 items-center">
								<img src="/svg/mail.svg" alt="Contact Corporate trainer Singapore" title="Contact Corporate trainer Singapore" className="h-5"/>
								Email Us
							</div>
						</Button>
					</a>
					<Button
						size="largein"
						onClick={gotoContact}
					>
						<div className="flex gap-2 items-center">
							<img src="/svg/call.svg" alt="Schedule ai training singapore" title="Schedule ai training singapore" className="h-5"/>
							Schedule a Call
						</div>
					</Button>
					{/* <a href={`tel:+6592716973`} target='_blank' rel="noreferrer">
					</a> */}
					<a href={`https://web.whatsapp.com/send?phone=+6592716973&text=${encodeURIComponent(page?.heroTitle || '')}`} target="_blank" rel="noreferrer">
						<Button
							size="largein"
						>
							<div className="flex gap-2 items-center">
								<img src="/svg/whatsapp.svg" alt="WhatsApp Inquiry for AI Marketing Course" title="WhatsApp Inquiry for AI Marketing Course" className="h-5"/>
								WhatsApp Inquiry
							</div>
						</Button>
					</a>
				</div>
			</div>
			<img src="/images/about_brand.png" alt="Keynote Speaker branding and Personal Branding Speaker" title="Keynote Speaker branding and Personal Branding Speaker" className="absolute right-0 -top-52" />
		</div>
	)
}