const AI_LANDING = "/ai-keynote-speaker-singapore";
const SALES_PAGE = "/sales-training-singapore";
const CORPORATE_TRAINING = "/corporate-training";
const AI_ADOPTION = "/ai-adoption-training-for-organisations";
const SG_KEYNOTE = "/keynote-speaker-singapore";

const MERGED_AI_TRAINER_SECTIONS = `
<h2>Training Programmes That Go Beyond Inspiration</h2>
<p>While a keynote creates the shift in mindset, training is where teams learn to apply AI to live work. Interactive workshops help leaders leave with frameworks for decision-making, AI-driven branding and customer insight, and practical methods to lead change with confidence — the difference between an <a href="${AI_LANDING}">AI keynote speaker in Singapore</a> and an AI trainer Singapore organisations can retain.</p>
<h2>AI Awareness vs AI Leadership Readiness</h2>
<p>Understanding AI is not the same as leading with it. Awareness knows what the tools are. Readiness knows how to use them strategically, so teams move from hesitation to measurable performance.</p>
`;

function stripTags(html) {
	return (html || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function injectAfterFirstParagraph(html, snippet) {
	if (!html || !snippet) return html || "";
	if (html.includes(snippet.trim())) return html;
	const match = html.match(/<\/p>/i);
	if (!match) return snippet + html;
	const at = match.index + match[0].length;
	return html.slice(0, at) + snippet + html.slice(at);
}

function wrapFirstPhrase(html, phrase, href) {
	if (!html || html.includes(`>${phrase}</a>`) || html.includes(`>${phrase}</u>`)) return html || "";
	const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return html.replace(new RegExp(escaped), `<a href="${href}">${phrase}</a>`);
}

function promoteShortBoldParagraphsToH2(html) {
	if (!html) return html;
	return html.replace(/<p([^>]*)>\s*<strong>([\s\S]*?)<\/strong>\s*<\/p>/gi, (full, _attrs, inner) => {
		const text = stripTags(inner);
		if (!text || text.length > 90) return full;
		if (/^(Focus|Strength|In Practice|Framework|Blended|Adaptable|Proven|Area|Aspect|Core Focus)\b/i.test(text)) {
			return full;
		}
		return `<h2>${inner}</h2>`;
	});
}

function promoteH3ToH2(html) {
	if (!html) return html;
	return html.replace(/<h3(\s[^>]*)?>/gi, "<h2$1>").replace(/<\/h3>/gi, "</h2>");
}

function rewriteInnerText(html, replacements) {
	if (!html) return html;
	let next = html;
	for (const [from, to] of replacements) {
		next = next.split(from).join(to);
		next = next.split(from.replace(/&/g, "&amp;")).join(to);
	}
	return next;
}

function mapHtmlFields(blog, mapper) {
	return {
		...blog,
		content: mapper(blog.content || ""),
		content2: mapper(blog.content2 || ""),
		content3: mapper(blog.content3 || ""),
	};
}

function linkSingaporeKeynote(html, sentence) {
	if ((html || "").includes(`href="${SG_KEYNOTE}"`)) return html || "";
	return injectAfterFirstParagraph(html || "", sentence);
}

const FIXES = {
	"leadership-coaching-skills-singapore": {
		metatitle: "Leadership Coaching Skills Singapore HR Leaders Need",
		metadescription:
			"The eight leadership coaching skills Singapore HR leaders need to build stronger managers. Practical executive coaching guidance from Dr Jerome Joseph.",
	},
	"best-ai-keynote-speaker-and-trainer-in-singapore-dr-jerome-joseph": {
		metatitle: "Artificial Intelligence Keynote Speaker Singapore",
		metadescription:
			"Looking for an artificial intelligence speaker in Singapore? Dr Jerome Joseph delivers AI keynotes for conferences, summits and leadership events.",
		title: "The Best Artificial Intelligence (AI) Keynote Speaker and Trainer in Singapore",
		transform(blog) {
			let next = mapHtmlFields(blog, (html) =>
				wrapFirstPhrase(html, "AI keynote speaker in Singapore", AI_LANDING)
			);
			const opening =
				"<p>Finding the right artificial intelligence speaker for your event is harder than it looks. Plenty of speakers can explain what AI is. Far fewer can stand in front of 500 leaders and make them understand what it means for their business on Monday morning — and fewer still can do it without either frightening the room or overselling the technology.</p>";
			next = { ...next, content: opening + (next.content || "") };
			return next;
		},
	},
	"how-can-a-keynote-speaker-in-singapore-transform-corporate-learning-and-brand-leadership": {
		metatitle: "How Keynote Speakers Transform Corporate Learning",
		metadescription:
			"How the right keynote speaker turns a conference session into lasting corporate learning, brand leadership and behaviour change across the business.",
		transform(blog) {
			let next = mapHtmlFields(blog, (html) =>
				wrapFirstPhrase(html, "keynote speaker in Singapore", SG_KEYNOTE)
			);
			next = {
				...next,
				content: linkSingaporeKeynote(
					next.content || "",
					`<p>For corporate events, see the dedicated page for a <a href="${SG_KEYNOTE}">keynote speaker in Singapore</a>.</p>`
				),
			};
			return next;
		},
	},
	"corporate-training-in-singapore-how-to-choose-the-right-program-for-maximum-business-impact": {
		metatitle: "How to Choose Corporate Training in Singapore",
		metadescription:
			"A practical guide to choosing corporate training in Singapore: how to assess trainers, match programmes to business goals and measure real ROI.",
		transform(blog) {
			let next = mapHtmlFields(blog, (html) =>
				rewriteInnerText(html, [
					[
						"Section 1: The State of Corporate Training in Singapore - Trends & Opportunities",
						"The State of Corporate Training in Singapore: Trends and Opportunities",
					],
					[
						"Section 1: The State of Corporate Training in Singapore – Trends & Opportunities",
						"The State of Corporate Training in Singapore: Trends and Opportunities",
					],
					[
						"Section 2: The Role of a Corporate Trainer - Skills, Experience & Impact",
						"What Separates a Good Corporate Trainer From a Great One",
					],
					[
						"Section 2: The Role of a Corporate Trainer – Skills, Experience & Impact",
						"What Separates a Good Corporate Trainer From a Great One",
					],
					[
						"Section 3: How to Identify the Best Corporate Training for Your Team - Criteria & Checklist",
						"How to Choose the Right Training Programme for Your Team",
					],
					[
						"Section 3: How to Identify the Best Corporate Training for Your Team – Criteria & Checklist",
						"How to Choose the Right Training Programme for Your Team",
					],
					[
						"Section 4: Case Studies - Companies That Saw Measurable Growth After Training",
						"Case Studies: Measurable Growth After Training",
					],
					[
						"Section 4: Case Studies – Companies That Saw Measurable Growth After Training",
						"Case Studies: Measurable Growth After Training",
					],
					[
						"Section 5: ROI of Corporate Training - How to Measure Success",
						"How to Measure the ROI of Your Training Investment",
					],
					[
						"Section 5: ROI of Corporate Training – How to Measure Success",
						"How to Measure the ROI of Your Training Investment",
					],
				])
			);
			const links = `<p>Explore our <a href="${CORPORATE_TRAINING}">corporate training</a> programmes and <a href="${AI_ADOPTION}">AI adoption training for organisations</a>.</p>`;
			next = { ...next, content: injectAfterFirstParagraph(next.content, links) };
			return next;
		},
	},
	"best-ai-keynote-speaker-singapore": {
		metatitle: "Best AI Keynote Speaker Singapore | Dr Jerome Joseph",
		metadescription:
			"Book Singapore's leading AI keynote speaker. Dr Jerome Joseph delivers high-impact AI, innovation and leadership keynotes for conferences worldwide.",
		transform(blog) {
			const link = `<p>If you are booking an <a href="${AI_LANDING}">AI keynote speaker in Singapore</a>, start with the dedicated landing page for formats, audiences and availability.</p>`;
			let next = {
				...blog,
				content: injectAfterFirstParagraph(blog.content || "", link) + MERGED_AI_TRAINER_SECTIONS,
			};
			return next;
		},
	},
	"9-proven-sales-methodologies-every-sales-leader-should-know": {
		metatitle: "9 Sales Methodologies Compared: MEDDIC, SPIN, Challenger",
		title: "9 Proven Sales Methods and Methodologies Every Sales Leader Should Know",
		transform(blog) {
			const opening =
				"<p>Every sales team already has a sales method — most have simply never written it down. That is the real problem. When each rep runs their own approach to complex deals, pipeline reviews become guesswork and coaching becomes opinion. A shared selling methodology gives your team one language for how deals progress, from first conversation to signature.</p>";
			return {
				...blog,
				content: opening + promoteShortBoldParagraphsToH2(blog.content || ""),
				content2: promoteShortBoldParagraphsToH2(blog.content2 || ""),
				content3: promoteShortBoldParagraphsToH2(blog.content3 || ""),
			};
		},
	},
	"how-modern-sales-training-in-singapore-creates-sales-teams-that-perform": {
		transform(blog) {
			const link = `<p>For programmes that turn classroom learning into Monday-morning behaviour, see our <a href="${SALES_PAGE}">sales coaching in Singapore</a>.</p>`;
			return mapHtmlFields(
				{ ...blog, content: injectAfterFirstParagraph(blog.content || "", link) },
				promoteH3ToH2
			);
		},
	},
	"top-keynote-speakers-in-singapore": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>To book a <a href="${SG_KEYNOTE}">keynote speaker in Singapore</a> for a corporate event or conference, see the dedicated speaking page.</p>`
				),
			};
		},
	},
	"keynote-speaker-in-singapore": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>Event organisers can <a href="${SG_KEYNOTE}">book Dr Jerome for a Singapore event</a> directly from his keynote speaking page.</p>`
				),
			};
		},
	},
	"global-keynote-speaker-singapore": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>Formats, topics and booking details are on <a href="${SG_KEYNOTE}">his Singapore keynote page</a>.</p>`
				),
			};
		},
	},
	"global-keynote-speaker-singapore-leadership-sales-speaker": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>See the full range of <a href="${SG_KEYNOTE}">keynote speaking services</a> for leadership, sales and brand events.</p>`
				),
			};
		},
	},
	"what-makes-a-great-keynote-speaker-and-how-to-choose-one": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>When you are ready to compare topics and formats, <a href="${SG_KEYNOTE}">see the full range of keynote topics</a>.</p>`
				),
			};
		},
	},
	"mistakes-when-hiring-a-keynote-speaker": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>Avoid those mistakes by reviewing how to book a <a href="${SG_KEYNOTE}">keynote speaker in Singapore</a> before you send a brief.</p>`
				),
			};
		},
	},
	"keynote-speaker-guest-speaker-difference": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>If you need a keynote rather than a guest slot, <a href="${SG_KEYNOTE}">book Dr Jerome for a Singapore event</a>.</p>`
				),
			};
		},
	},
	"why-the-right-keynote-speaker-can-change-everything": {
		transform(blog) {
			return {
				...blog,
				content: linkSingaporeKeynote(
					blog.content || "",
					`<p>Details of topics, preparation and booking are on <a href="${SG_KEYNOTE}">his Singapore keynote page</a>.</p>`
				),
			};
		},
	},
};

export function applyBlogSeoFixes(blog) {
	if (!blog?.slug) return blog;
	const fix = FIXES[blog.slug];
	if (!fix) return blog;

	let next = { ...blog };
	if (fix.title) next.title = fix.title;
	if (fix.metatitle) next.metatitle = fix.metatitle;
	if (fix.metadescription) next.metadescription = fix.metadescription;
	if (typeof fix.transform === "function") {
		next = fix.transform(next);
	}
	return next;
}
