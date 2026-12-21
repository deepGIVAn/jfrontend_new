import { useEffect, useState } from "react";
import clsx from "clsx";
import AvailabilityButton from "./AvailabilityButton";
import Section, { Beam } from "./Section";
import { FEATURED_TESTIMONIALS } from "./malaysiaData";

const plain = (html) =>
	String(html || "")
		.replace(/<[^>]*>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&#39;|&rsquo;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/\s+/g, " ")
		.trim();
const key = (text) => plain(text).toLowerCase().replace(/[^a-z]/g, "").slice(0, 40);

/** Featured reviews first, then the dashboard reviews that are not already shown on the page. */
function mergeTestimonials(fromDashboard) {
	const shown = new Set(FEATURED_TESTIMONIALS.map((item) => key(item.review)));
	const rest = (fromDashboard || [])
		.filter((item) => item?.review && !shown.has(key(item.review)))
		.map((item) => ({
			name: item.name?.length > 1 ? item.name : "",
			designation: plain(item.designation).replace(/\s*\|\s*/g, ", "),
			review: plain(item.review),
		}));
	return [...FEATURED_TESTIMONIALS, ...rest];
}

function Card({ item }) {
	return (
		<li className="mb-5 rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-[0_12px_12px_rgba(0,0,0,0.1)]">
			<figure>
				<span aria-hidden="true" className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-dark-100 font-medium">
					{(item.name || item.designation).charAt(0).toUpperCase()}
				</span>
				<blockquote className="text-sm leading-[1.6] font-medium">{item.review}</blockquote>
				<div className="my-5 border-t border-white/25" />
				<figcaption>
					{item.name && <span className="mb-2 block font-medium leading-[1.2]">{item.name}</span>}
					<span className="block text-sm leading-[1.2] text-white/60 font-medium">{item.designation}</span>
				</figcaption>
			</figure>
		</li>
	);
}

/** Endlessly scrolling column. The repeated set is added after load, so it is not in the page HTML. */
function Column({ items, reverse = false, className }) {
	const [looped, setLooped] = useState(false);
	useEffect(() => setLooped(true), []);
	const cards = items.map((item) => <Card key={item.review} item={item} />);

	return (
		<div className={clsx("review-marquee h-full overflow-hidden", className)}>
			<div
				className={clsx(looped && "review-marquee-track", reverse && "review-marquee-reverse")}
				style={{ animationDuration: `${items.length * 8}s` }}
			>
				<ul>{cards}</ul>
				{looped && <ul aria-hidden="true">{cards}</ul>}
			</div>
		</div>
	);
}

export default function Testimonials({ testimonials }) {
	const items = mergeTestimonials(testimonials);
	const [isPhone, setIsPhone] = useState(false);

	useEffect(() => {
		const query = window.matchMedia("(max-width: 767px)");
		const update = () => setIsPhone(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);

	// Phones scroll every review in one column; larger screens split them over three
	const columns = isPhone ? [items] : [0, 1, 2].map((start) => items.filter((_, index) => index % 3 === start));

	return (
		<Section
			id="testimonials"
			title="What Clients and Participants Say"
			intro="Comments from leaders, sales professionals and workshop participants."
			rays="left"
			decor={<Beam name="/images/ecc.avif" className="left-0 -top-96" />}
		>
			<div className="grid md:grid-cols-3 gap-5 h-[600px] md:h-[760px] overflow-hidden">
				{columns.map((column, index) => (
					<Column key={`${columns.length}-${index}`} items={column} reverse={index === 1} />
				))}
			</div>
			<div className="mt-10 flex flex-col items-center gap-6 md:gap-8 text-center">
				<p className="heading-class sf-inter-heading max-w-4xl text-lg md:text-2xl font-bold leading-snug text-balance">
					Planning a conference, sales kick-off or leadership event in Malaysia? Let&apos;s talk about your audience.
				</p>
				<AvailabilityButton />
			</div>
		</Section>
	);
}
