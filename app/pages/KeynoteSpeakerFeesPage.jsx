import WebLayout from "../layouts/WebLayout";
import Enquiryform from "../components/meeting/Enquiryform";
import { headingShadowSecondStyle } from "../lib/utils";

const BANDS = [
	["Virtual keynote, 45 to 60 minutes", "Confirm on enquiry"],
	["In-person keynote, Singapore", "Confirm on enquiry"],
	["In-person keynote, regional or international", "Confirm on enquiry"],
	["Half-day masterclass", "Confirm on enquiry"],
	["Full-day masterclass", "Confirm on enquiry"],
	["Multi-day programme", "Confirm on enquiry"],
];

export default function KeynoteSpeakerFeesPage() {
	return (
		<WebLayout>
			<div className="bg-dark-100 text-white">
				<div className="max-w-4xl 2xl:max-w-5xl m-auto px-4 xl:px-0 pt-[140px] pb-[40px] md:pt-[180px] md:pb-[80px]">
					<h1
						className="uppercase heading-class sf-inter-heading text-2xl md:text-4xl font-bold mb-6"
						style={headingShadowSecondStyle}
					>
						Keynote Speaker Fees and How to Book
					</h1>
					<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 mb-10">
						Speaker fees for Dr Jerome Joseph vary by format, duration, travel and the amount of
						customisation required. Singapore is his base; he also delivers keynotes and masterclasses
						worldwide. Exact bands are confirmed in the proposal for each engagement.
					</p>

					<section className="mb-12">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							What determines the fee
						</h2>
						<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8">
							The fee depends on format (keynote or masterclass), duration, whether the session is
							virtual or in person, travel and the customisation needed to match your audience and
							commercial objective. A local corporate keynote sits in a different band to a multi-day
							masterclass or an overseas engagement.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							Fee bands
						</h2>
						<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 mb-6">
							Ranges will be published here once confirmed. Until then, use the table as a guide to
							formats and ask for a quote with your date, audience size and theme.
						</p>
						<div className="overflow-x-auto border border-white/10 rounded-xl">
							<table className="w-full text-left text-sm md:text-base">
								<thead>
									<tr className="border-b border-white/10">
										<th className="px-4 py-3 font-semibold">Format</th>
										<th className="px-4 py-3 font-semibold">Band</th>
									</tr>
								</thead>
								<tbody>
									{BANDS.map(([format, band]) => (
										<tr key={format} className="border-b border-white/10 last:border-0">
											<td className="px-4 py-3 text-white/80">{format}</td>
											<td className="px-4 py-3 text-white/80">{band}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</section>

					<section className="mb-12">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							What is included as standard
						</h2>
						<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8">
							A briefing call with the organiser, customisation of the session to the audience and
							event theme, pre-event promotion assets, and session recording rights where agreed.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							What is charged separately
						</h2>
						<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8">
							Travel, accommodation, and printed workbooks are charged separately unless the proposal
							states otherwise.
						</p>
					</section>

					<section className="mb-12">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							How to confirm a booking
						</h2>
						<ol className="list-decimal pl-5 text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8 space-y-2">
							<li>Send the event date, audience size and theme.</li>
							<li>You receive a reply within one business day with availability, the speaker brochure and showreel.</li>
							<li>A proposal sets out format, fee band, inclusions and logistics.</li>
							<li>The date is held once the proposal is accepted and the booking terms are signed.</li>
						</ol>
					</section>

					<section className="mb-4">
						<h2 className="uppercase heading-class sf-inter-heading text-xl md:text-2xl font-bold mb-4">
							Cancellation and postponement
						</h2>
						<p className="text-sm md:text-lg text-white/80 font-medium leading-7 md:leading-8">
							Cancellation and postponement terms are set out in the booking agreement in plain
							English. If a date has to move, the team will work with you to find a new slot. Specific
							notice periods and any fees are confirmed in the proposal for that engagement.
						</p>
					</section>
				</div>
				<Enquiryform title="Request a fee quote" />
			</div>
		</WebLayout>
	);
}
