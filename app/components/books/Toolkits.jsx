// import React from 'react'

import AnimatedTitle from "../AnimatedTitle";
import Button from "../Button";
// import SectionTitle from "../SectionTitle";
import SectionTitleH3 from "../SectionTitleH3";

export default function Toolkits() {
	return (
		<div className="w-full bg-dark-100 text-white">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto md:pt-[40px] pb-6 md:pb-0 px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<div className="max-w-4xl mx-auto">
						<SectionTitleH3
							text="toolkits"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<AnimatedTitle
							title="Practical Resources for Branding Success"
							containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
						/>
					</div>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
						Accelerate your growth with easy-to-use toolkits designed by Dr. Jerome Joseph. These resources provide actionable frameworks, templates, and checklists to help you build stronger brands, empower teams, and create meaningful connections.
					</div>
				</div>
				<div className="flex justify-center">
					<Button text="Explore toolkits" size="large"/>
				</div>
			</div>
			<div className="max-w-7xl 2xl:max-w-[1600px] m-auto px-4 xl:px-0">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 mt-12">
					{ToolKitsData.map((item, index)=>(
						<div key={`tc_${index}`}>
							<ToolKitCard item={item} />
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

const ToolKitCard = ({item}) => {
	return (
		<div className="text-white w-full h-full p-[1.5px] pb-0 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
			<div className="rounded-2xl h-full p-4 md:p-6 bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 w-full">
				<div className="w-full aspect-[343/224] rounded-xl md:rounded-2xl overflow-hidden mb-4 md:mb-6">
					<img loading="lazy" decoding="async" src={item.image} alt={item.title} title={item.title} className="w-full h-full object-cover" />
				</div>
				<p className="font-medium text-md md:text-xl mb-2">
					{item.title}
				</p>
				<p className="opacity-60 text-sm">
					{item.text}
				</p>
				<p className="text-md text-yellow-300 font-medium mt-2">
					Coming soon!
				</p>
			</div>
		</div>
	)
}

const ToolKitsData = [
	{
		title : "Personal Brand Audit Toolkit",
		image : "/images/books_1.png",
		text : "Evaluate and refine your personal brand with this comprehensive self-assessment guide.",
	},
	{
		title : "Employee Brand Champion Toolkit",
		image : "/images/books_2.png",
		text : "Equip your team with tools to embody and champion your brand effectively.",
	},
	{
		title : "Customer Experience Design Toolkit",
		image : "/images/books_3.png",
		text : "Create unforgettable customer journeys with step-by-step frameworks and templates.",
	},
	{
		title : "Brand Blueprint Toolkit",
		image : "/images/books_4.png",
		text : "Develop a clear and actionable brand strategy with this step-by-step guide for defining purpose, positioning, and differentiation.",
	},
	{
		title : "Objection Handling Toolkit",
		image : "/images/books_5.png",
		text : "Master the art of addressing client concerns with confidence using proven frameworks and practical scripts.",
	},
	{
		title : "Best AI Tools for Marketing Toolkit",
		image : "/images/books_6.png",
		text : "Discover the most effective AI tools to enhance your marketing campaigns, streamline processes, and maximize results.",
	},
	{
		title : "Best AI Prompts for Branding and Marketing Toolkit",
		image : "/images/books_7.png",
		text : "Leverage expertly crafted AI prompts to create impactful brand narratives, generate compelling content, and drive audience engagement.",
	},
]