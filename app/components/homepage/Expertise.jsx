import { useRef, useState } from "react";
import Button from "../Button";
import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
// import { getCldImageURL } from "../../lib/cloud";
import useDeviceType from "../../lib/device";
import { Routespath } from "../../lib/routes";
import { Link } from "@remix-run/react";

const Expertise = () => {
	const { isDesktop } =  useDeviceType();

	return (
		<div id="expertise" className="bg-dark-100 text-white">
			<div className="max-w-5xl 2xl:max-w-6xl m-auto py-[1rem] relative z-10 px-4 xl:px-0">
				<div className="max-w-4xl m-auto">
					<SectionTitle
						text="expertise"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
					/>
					<AnimatedTitle
						title="DRIVING IMPACTFUL TRANSFORMATIONS"
						containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
					/>
					<div className="text-sm md:text-lg text-white/80 font-medium text-center mb-6 md:mb-10">
						Explore Dr Jerome's work as a keynote speaker and corporate trainer in Singapore, across keynotes, masterclasses, personal brand coaching and strategic advisory.
						{/* Explore the breadth of Dr. Jerome&apos;s years of expertise through
						keynotes, masterclasses, personal brand coaching, and strategic
						advisory services. */}
					</div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl 2xl:max-w-[1600px] mx-auto mt-[0.5rem] md:mt-[1rem]">
						{isDesktop ? <>
							<div className="mt-8 md:mt-20 flex flex-col gap-6">
								<Card
									imageSrc="/images/home_masterclass_vwq9kr.avif"
									title="KEYNOTES"
									para="Inspiring sessions that captivate and energize your audience
												with powerful brand narratives."
									btnTxt="Get Inspired"
									btnLink={Routespath.keynotes}
								/>
								<Card
									imageSrc="/images/home_coaching_zpl5eb.avif"
									title="COACHING"
									para="One-on-one coaching to refine your personal brand and amplify your influence."
									btnTxt="Stand Out"
									btnLink={Routespath.personalbrandcoaching}
								/>
							</div>
							<div className="flex flex-col gap-6">
								<Card
									imageSrc="/images/home_keynotes_oeqqxg.avif"
									title="masterclasses"
									para="Empower your team with hands-on workshops  that build champions from within."
									btnTxt="Level Up"
									btnLink={Routespath.masterclasses}
								/>
								<Card
									imageSrc="/images/home_strategic_advisory.avif"
									title="STRATEGIC ADVISORY"
									para="Delivering strategic insights that drive growth and establish market leadership."
									btnTxt="Drive Success"
									btnLink={Routespath.strategicadvisory}
								/>
							</div>
						</>:
						<>
							<div className="mt-8 md:mt-20 flex flex-col gap-6">
								<MobileCard
									imageSrc="/images/home_masterclass_vwq9kr.avif"
									title="KEYNOTES"
									para="Inspiring sessions that captivate and energize your audience
												with powerful brand narratives."
									btnTxt="Get Inspired"
									btnLink={Routespath.keynotes}
								/>
								<MobileCard
									imageSrc="/images/home_coaching_zpl5eb.avif"
									title="COACHING"
									para="One-on-one coaching to refine your personal brand and amplify your influence."
									btnTxt="Stand Out"
									btnLink={Routespath.personalbrandcoaching}
								/>
							</div>
							<div className="flex flex-col gap-6">
								<MobileCard
									imageSrc="/images/home_keynotes_oeqqxg.avif"
									title="masterclasses"
									para="Empower your team with hands-on workshops  that build champions from within."
									btnTxt="Level Up"
									btnLink={Routespath.masterclasses}
								/>
								<MobileCard
									imageSrc="/images/home_strategic_advisory.avif"
									title="STRATEGIC ADVISORY"
									para="Delivering strategic insights that drive growth and establish market leadership."
									btnTxt="Drive Success"
									btnLink={Routespath.strategicadvisory}
								/>
							</div>
						</>}
				</div>
			</div>
		</div>
	);
};

export default Expertise;

function MobileCard({ imageSrc, title, para, btnTxt, btnLink }) {
	// imageSrc = getCldImageURL(imageSrc, 1000);

	return (
		<div
			className={`rounded-xl border-dark-200 hover:border-slate-700 border p-8 h-[18rem] flex items-end w-full transition-all duration-300`}
			style={{
				backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(10, 10, 10, 1) 100%), url(${imageSrc})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
			}}
		>
			<div className="w-full">
				<div className="uppercase mb-2 md:mb-3 text-[22px] md:text-3xl font-bold text-white/80">
					{title}
				</div>
				<div className="flex justify-between flex-col">
					<div className="w-72 text-sm text-white md:text-white/80">{para}</div>
					<div className="flex items-start md:items-end mt-5 xl:mt-0">
						<Link to={btnLink} prefetch="intent">
							<Button text={btnTxt} size="small" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

function Card({ imageSrc, title, para, btnTxt, btnLink }) {
	const [transformStyle, setTransformStyle] = useState("");
	const itemRef = useRef(null);
	
	const handleMouseMove = (event) => {
		if (!itemRef.current) return;

		const { left, top, width, height } =
			itemRef.current.getBoundingClientRect();

		const relativeX = (event.clientX - left) / width;
		const relativeY = (event.clientY - top) / height;

		const tiltX = (relativeY - 0.5) * 5;
		const tiltY = (relativeX - 0.5) * -5;

		const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.98, .98, .98)`;
		setTransformStyle(newTransform);
	};

	const handleMouseLeave = () => {
		setTransformStyle("");
		itemRef.current.style.backgroundImage = `radial-gradient(circle, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.8) 70%, rgba(10, 10, 10, 1) 100%), url(${imageSrc})`;
	};
	
	// imageSrc = getCldImageURL(imageSrc, 1000);
	
	return (
		<div
			ref={itemRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			// className={`rounded-xl border-slate-700 border p-10 h-[400px] flex items-end w-full`}
			// style={{
			//   backgroundImage: `url(${imageSrc})`,
			//   backgroundSize: "cover",
			//   backgroundPosition: "center",
			//   transform: transformStyle,
			// }}
			className={`rounded-xl border-dark-200 hover:border-slate-700 border p-8 h-[18rem] flex items-end w-full transition-all duration-300`}
			style={{
				backgroundImage: `radial-gradient(circle, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.8) 70%, rgba(10, 10, 10, 1) 100%), url(${imageSrc})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				transform: transformStyle,
			}}
			onMouseEnter={() => {
				itemRef.current.style.backgroundImage = `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(10, 10, 10, 1) 100%), url(${imageSrc})`; // Remove gradient on hover
			}}
			// onMouseLeave={() => {
			//   itemRef.current.style.backgroundImage = `radial-gradient(circle, rgba(10, 10, 10, 0.6) 0%, rgba(10, 10, 10, 0.8) 70%, rgba(10, 10, 10, 1) 100%), url(${imageSrc})`;
			// }}
		>
			<div className="w-full">
				<div className="uppercase mb-3 text-3xl font-bold text-white/80">
					{title}
				</div>
				<div className="flex justify-between flex-col xl:flex-row">
					<div className="w-72 text-sm text-white/80 mb-4 xl:mb-0">{para}</div>
					<div className="flex items-end">
						<Link to={btnLink} prefetch="intent">
							<Button text={btnTxt} size="small" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
