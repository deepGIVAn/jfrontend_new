import Button from "../Button";
import { useLenis } from "../LenisProvider";
import SectionTitle from "../SectionTitle";

export default function StageImages({ page }) {
	const lenis = useLenis();

	const gotoContact = () => {
		const element = document.getElementById(`contact-form`);
		if (element && lenis.current) {
			lenis.current.scrollTo(element, { offset: -360, duration: 5.5 });
		}
	}
	
	return (
		<div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] md:pt-[80px] pb-[20px] md:py-[24px] px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
						<SectionTitle
							text="In the moment. On stage. Impact."
							className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Experience branding power that inspires action
						</div>
				</div>
			</div>
			<img loading="lazy" decoding="async" src="/images/about_brand.png" alt="" className="pointer-events-none absolute right-0 -top-52" />
			<div className="py-0 md:py-[1rem] overflow-x-hidden">
				<StageGallery page={page} />
			</div>
			<div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center mt-10 md:mt-16 items-center pb-[50px] md:pb-[70px]">
				<a href={`mailto:jerome@jeromejoseph.com?subject=${encodeURIComponent(page?.heroTitle || '')}`} target='_blank' rel="noreferrer">
					<Button
						size="largein"
					>
						<div className="flex gap-2 items-center">
							<img loading="lazy" decoding="async" src="/svg/mail.svg" alt="Contact for Corporate Trainer Singapore" title="Contact for Corporate Trainer Singapore" className="h-5"/>
							Email Us
						</div>
					</Button>
				</a>
				<Button
					size="largein"
					onClick={gotoContact}
				>
					<div className="flex gap-2 items-center">
						<img loading="lazy" decoding="async" src="/svg/call.svg" alt="Schedule Keynote Speaker Singapore" title="Schedule Keynote Speaker Singapore" className="h-5"/>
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
							<img loading="lazy" decoding="async" src="/svg/whatsapp.svg" alt="WhatsApp Inquiry for AI courses for beginners" title="WhatsApp Inquiry for AI courses for beginners" className="h-5"/>
							WhatsApp Inquiry
						</div>
					</Button>
				</a>
			</div>
		</div>
	)
}

// 1 to STAGE_STATIC_MAX custom images show as a static centered row; more scroll as a carousel.
// Keep in sync with app/components/admin/StageImagesEditor.jsx and the GBA IntheMoment.tsx.
const STAGE_STATIC_MAX = 5;
// The marquee loops two copies of a set; the set must be wider than the screen, so short lists are repeated
const MARQUEE_MIN_ITEMS = 10;

const StageGallery = ({ page }) => {
	const fallbackAlt = page?.heroTitle || page?.title || "Dr Jerome Joseph on stage";
	const images = (Array.isArray(page?.stageImages) ? page.stageImages : [])
		.filter((img) => img?.imageUrl)
		.map((img) => ({ src: img.imageUrl, alt: img.imageAlt?.trim() || fallbackAlt }));

	if (images.length === 0) return <Marquee />;
	if (images.length <= STAGE_STATIC_MAX) return <StaticStageRow images={images} />;

	let loop = images;
	while (loop.length < MARQUEE_MIN_ITEMS) loop = loop.concat(images);
	return <Marquee images={loop} />;
};

const StaticStageRow = ({ images }) => {
	const single = images.length === 1;
	const sizeClass = single
		? "w-full max-w-3xl h-64 sm:h-80 md:h-[420px]"
		: images.length === 2
			? "w-[calc(50%-0.5rem)] md:w-80 h-56 sm:h-72 md:h-96"
			: "w-[calc(50%-0.5rem)] sm:w-56 md:w-64 h-56 md:h-72";

	return (
		<div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 flex flex-wrap justify-center gap-4">
			{images.map((image, index) => (
				<img
					key={`${image.src}-${index}`}
					src={image.src}
					alt={image.alt}
					title={image.alt}
					className={`${sizeClass} object-cover rounded-xl`}
					loading="lazy"
					decoding="async"
				/>
			))}
		</div>
	);
};

const DEFAULT_STAGE_IMAGES = [
		"/images/stage/ai-keynote-speaker-branding-leadership-singapore.avif",
		"/images/stage/ai-keynote-speaker-corporate-event-singapore.avif",
		"/images/stage/ai-keynote-speaker-engaging-session-singapore.webp",
		"/images/stage/ai-keynote-speaker-global-corporate-conference.avif",
		"/images/stage/ai-keynote-speaker-jeromejoseph-innovation-singapore.webp",
		"/images/stage/ai-keynote-speaker-jeromejoseph-leadership-singapore.webp",
		"/images/stage/ai-keynote-speaker-jeromejoseph-singapore.webp",
		"/images/stage/ai-keynote-speaker-packed-audience-singapore.avif",
		"/images/stage/ai-keynote-speaker-singapore.avif",
		"/images/stage/ai-keynote-speaker-trust-branding-leadership-singapore.avif",
].map((src) => ({ src, alt: "" }));

const Marquee = ({ images = DEFAULT_STAGE_IMAGES }) => {
  return (
    <div className="stage-marquee">
      <div className="stage-marquee-track">
        <div className="stage-marquee-set">
          {images.map((image, index) => (
            <img src={image.src} className="h-72 w-64 object-cover mx-2 rounded-xl" alt={image.alt} title={image.alt || undefined} loading="lazy" decoding="async" key={index} />
          ))}
        </div>
        <div className="stage-marquee-set" aria-hidden="true">
          {images.map((image, index) => (
            <img src={image.src} className="h-72 w-64 object-cover mx-2 rounded-xl" alt="" loading="lazy" decoding="async" key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
