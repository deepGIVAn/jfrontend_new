import { IconCircleCheckFilled } from "@tabler/icons-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";

export default function DownloadUltimatePersonalBrand() {
	return (
	<div className="bg-dark-100 relative text-white">
		<div className="max-w-6xl 2xl:max-w-[1440px] m-auto grid grid-cols-1 md:grid-cols-2 gap-8 pt-16 pb-8 px-4 xl:px-0 relative z-[20]">
			<div className="max-w-5xl">
				<SectionTitle text="Your Personal Brand, Reimagined" className="uppercase text-center md:text-start text-2xl md:text-4xl sf-inter-heading font-bold leading-[40px] mb-6" />
				<h2 className="text-xl font-bold mb-6 text-center md:text-start">Download the Ultimate Personal Brand Checklist — FREE from Dr. Jerome Joseph</h2>

				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">In a world where everyone has a digital footprint, how you show up matters more than ever.</div>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">That’s why Dr. Jerome Joseph — ranked #2 Global Brand Guru and best-selling author of “Turn Me On” — has created a game-changing resource:</div>
				<h2 className="text-xl font-bold mb-4 md:mb-6 text-center md:text-start">The Ultimate Personal Brand Checklist</h2>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">This isn’t just a checklist. It’s a proven system built over 29+ years of experience with Fortune 500s, global leaders, and entrepreneurs across 39 countries.</div>
				<div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">Inside, you’ll unlock the exact framework Jerome uses to help professionals:</div>
				<div className=''>
					<ul>
						{ChecklistItem.map((step, index) => (
							<li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
								<div>
									<IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
								</div>
								<div className='flex flex-col gap-1'>
									<span className='opacity-60'>{step}</span>
								</div>
							</li>
						))}
					</ul>
				</div>
				<div className="opacity-60 mb-4 md:mb-4 text-sm md:text-lg text-center md:text-start">If you’re serious about standing out, making an impact, and building your legacy — this is your launchpad.</div>
				<div className="opacity-60 mb-8 md:mb-10 text-sm md:text-lg text-center md:text-start"> Fill out the form to get your free copy instantly.</div>
				<div className="flex justify-center md:justify-start"><Button text="Your next-level brand starts now." size="large" /></div>
			</div>
			<div className="flex justify-end items-center px-4 xl:px-0">
				<img src="/images/Ultimate_Personal_Brand_Checklist.avif" alt="" className="rounded-2xl max-w-sm w-full" />
			</div>
		</div>
	</div>
	)
}

const ChecklistItem = [
	"Audit and refine their personal brand",
	"Define goals and messaging that stick",
	"Build thought leadership & visibility",
	"Master branding across LinkedIn, content, video & more",
	"Evolve into a brand that’s powerful, authentic, and profitable",
]