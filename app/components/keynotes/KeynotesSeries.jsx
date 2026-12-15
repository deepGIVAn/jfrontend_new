import SectionTitle from "../SectionTitle";
import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import Button from "../Button";
import { IconChevronDown, IconPlayerPlayFilled } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "../LenisProvider";
import PopupOverlay from "../common/PopupOverlay";
import BorderWrapper from "../common/BorderWrapper";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const KeynotesSeries = () => {
	const [activeButton, setActiveButton] = useState(0);
	const [openIndices, setOpenIndices] = useState([]);
	const lenis = useLenis();
	const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);

	const closeVideoPopup = () => {
		setIsVideoPopupOpen(false);
	}
	
	const openVideoPopup = (link) => {
		setIsVideoPopupOpen(link);
	}

	const [isPopupOpen, setIsPopupOpen] = useState(false);
	const [isctaPopupOpen, setIsctaPopupOpen] = useState(false);
	const [popupData, setPopupData] = useState(false);
	const [ctaPopupData, setCtaPopupData ] = useState(false);

	const closePopup = () => {
		setPopupData(false)
		setIsPopupOpen(false);
	}

	const closectaPopup = () => {
		setIsctaPopupOpen(false);
		setCtaPopupData(false);
	}

	const openPopup = (expandedContent) => {
		if (!expandedContent) return;
		setPopupData(expandedContent)
		setIsPopupOpen(true);
	}

	const openCtaPopup = (item) => {
		if (!item)  return;
		setCtaPopupData(item);
		setIsctaPopupOpen(true);
	}

	const toggleAccordion = (index) => {
		setOpenIndices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};
	
	const [isVisible, setIsVisible] = useState(false);
	const targetRef = useRef(null); // Reference for the observed div

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
			setIsVisible(entry.isIntersecting); // Update visibility state
			},
			{ threshold: 0.02 } // Trigger when 50% of the div is visible
		);

		const currentTarget = targetRef.current;
		if (currentTarget) {
			observer.observe(currentTarget);
		}

		return () => {
			if (currentTarget) {
				observer.unobserve(currentTarget);
			}
		};
	}, []);

	const buttonClicked = (index) => {
		setActiveButton(index);
		// Scroll to the element after state update
		setTimeout(() => {
			const element = document.getElementById(`keynote_${index}`);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
		}, 100);
	}

	return (
		<>
			<div className="w-full bg-dark-100 text-white relative z-[15] pb-12 -mb-12">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px] xl:py-[20px]">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
					<SectionTitle
						text="The Brand Transformation Model"
						className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
					/>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10" id="keynotes_series">
						This model captures Dr. Jerome Joseph&apos;s comprehensive approach to brand success. Each keynote series builds on the other, creating a powerful journey. Together, they shape brands that don&apos;t just compete - they lead.
					</div>
				</div>
		
				<div className="py-[3rem] md:py-[5rem] flex items-center justify-center relative z-[18] overflow-hidden">
					<img loading="lazy" decoding="async" src="/images/key_transformation_main.png" alt="The Brand Transformation Model - Dr. Jerome Joseph" title="The Brand Transformation Model - Dr. Jerome Joseph" className="relative right-[-2rem] xl:right-[-4rem]" />
					<div className="absolute top-[16%] xl:top-[20%] left-[4%] xl:left-[10%] 2xl:left-[18%]">
						<AnimatedBorderWrapper rayColor="#FF6C3B">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-sm md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(1))} >
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Personal Branding </div>
								<div className="text-white/60 text-[8px] md:text-sm">Your Brand, Your Influence -<br/>Amplified in the Digital World</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					<div className="absolute top-[8%] xl:top-[13%] left-[44%] xl:left-[46%]">
						<AnimatedBorderWrapper rayColor="#83BF4F">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer"  onClick={()=>(buttonClicked(2))}>
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Culture & Leadership<br/> Transformation</div>
								<div className="text-white/60 text-[8px] md:text-sm">Empowering Leaders & Creating<br/>Branded Cultures</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					<div className="absolute top-[46%] left-[1%] md:left-[8%] 2xl:left-[16%]">
						<AnimatedBorderWrapper rayColor="#FFFFFF">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(5))}>
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">AI & Digital</div>
								<div className="text-white/60 text-[8px] md:text-sm">Harness AI for the Future</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					
					<div className="absolute top-[72%] left-[21%] 2xl:left-[26%]">
						<AnimatedBorderWrapper rayColor="#71A3EE">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer"  onClick={()=>(buttonClicked(3))} >
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Customer Experience </div>
								<div className="text-white/60 text-[8px] md:text-sm">Turning Ordinary into<br/>Extraordinary Experiences</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					<div className="absolute top-[45%] xl:top-[45%] left-[34%] xl:left-[38%] 2xl:left-[42%]">
						<AnimatedBorderWrapper rayColor="#564FFD">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(0))}>
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Brand Transformation</div>
								<div className="text-white/60 text-[8px] md:text-sm">Transforming Strategies into<br/>Market Success</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					
					<div className="absolute top-[34%] xl:top-[39%] left-[70%] xl:left-[68%]">
						<AnimatedBorderWrapper rayColor="#F2B200">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(4))}>
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Sales</div>
								<div className="text-white/60 text-[8px] md:text-sm">Drive Sales with Brand<br/>Alignment</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
					<div className="absolute top-[68%] left-[61%]">
						<AnimatedBorderWrapper rayColor="#F75E5E">
							<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-md md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(6))}>
								<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Motivation</div>
								<div className="text-white/60 text-[8px] md:text-sm">Building a Brand Legacy that <br/>Lasts</div>
							</button>
						</AnimatedBorderWrapper>
					</div>
				</div>
		
				<div className="max-w-3xl m-auto px-4 xl:px-0">
					<div className="text-sm md:text-lg text-white/60 font-medium text-center">
					Motivation drives transformation, Brand Strategy sets direction, Leadership and Personal Branding empower teams, and Customer Experience, Sales, and AI & Digital bring the brand to life in the market.
					</div>
				</div>
				</div>
				<img loading="lazy" decoding="async" src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[15]" />
			</div>

			<div className="w-full bg-dark-100 text-white relative">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pb-[40px] relative z-[18]">
				<div ref={targetRef}>
					<div className="max-w-5xl 2xl:max-w-6xl m-auto mt-[10px] xl:mt-[40px] px-4 xl:px-0">
						<SectionTitle
							text="Keynote series"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Explore each series to discover how Dr. Jerome&apos;s insights can elevate your organization to new heights.
						</div>
					</div>
			
					<div className="hidden md:flex gap-6 justify-center flex-wrap relative z-20">
							{Keynotes.map((item, index)=>(
								<button key={`masterbutton_${index}`} onClick={()=>(buttonClicked(index))} >
									<AnimatedBorderWrapper rayColor={item.color} show={index==activeButton ? true : false} gradientStrength={90}>
										<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl py-4 px-8 h-[5rem] flex gap-6 items-center">
											<img loading="lazy" decoding="async" src={item.icon} alt={item.title} title={item.title} className="w-8" />
											<div className={`${index==activeButton ? "text-white" : "text-white/60"} text-start text-md font-semibold max-w-[11.5rem]`}>{item.title}</div>
										</div>
									</AnimatedBorderWrapper>
								</button>
							))}
					</div>
				</div>
			
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto xl:pt-[2rem] px-4 xl:px-0">
						{Keynotes.map((item,index) => (
							<div key={`keynote_${index}`} className="my-4" id={`keynote_${index}`} >
								<AnimatedBorderWrapper rayColor={item.color} speed={14}>
									<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 xl:p-8 relative overflow-hidden">
											{index == 0 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_1_svb3rp.webp" alt="Brand Transformation Keynote Series" title="Brand Transformation Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_1_xcx5qb.webp" alt="Brand Transformation Keynote Series" title="Brand Transformation Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
												// <div className="absolute left-0 bottom-0 z-0 w-full h-full">
												// 	<img src="/images/2151904311a.jpg" alt="" className="absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												// 	<div className="absolute left-0 bottom-0 w-full h-full z-10"
												// 		style={{
												// 			background: 'linear-gradient(to right, #0A0B11 0%, transparent 20%, #0A0B11 60%, #0A0B11 100%)'
												// 		}}
												// 	></div>
												// </div>
											)}
											{index == 1 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_2_c83u72.webp" alt="Personal Branding Keynote Series" title="Personal Branding Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_2_e6aqhu.webp" alt="Personal Branding Keynote Series" title="Personal Branding Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 2 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_3_vav9ou.webp" alt="Culture and Leadership Transformation Keynote Series" title="Culture and Leadership Transformation Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_3_xkhoje.webp" alt="Culture and Leadership Transformation Keynote Series" title="Culture and Leadership Transformation Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 3 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_4_jqrhzy.webp" alt="Customer Experience Keynote Series" title="Customer Experience Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_4_dtq7u7.webp" alt="Customer Experience Keynote Series" title="Customer Experience Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 4 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_5_kntghi.webp" alt="Sales Keynote Series" title="Sales Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_5_aznqya.webp" alt="Sales Keynote Series" title="Sales Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 5 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_6_kotqcr.webp" alt="AI and Digital Keynote Series" title="AI and Digital Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_6_tcucvy.webp" alt="AI and Digital Keynote Series" title="AI and Digital Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 6 && (
												<>
													<img loading="lazy" decoding="async" src="/images/keynotes/key_d_7_geavj8.webp" alt="Motivation Keynote Series" title="Motivation Keynote Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/keynotes/key_m_7_zpgnek.webp" alt="Motivation Keynote Series" title="Motivation Keynote Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											<div className="relative z-10">
												<h3 className="text-xl xl:text-3xl font-semibold mb-1 xl:mb-2">{item.title}</h3>
												<div className="font-semibold mb-3 xl:mb-5 text-md xl:text-xl">{item.subtitle}</div>
												<div className="text-white/70 mb-4 xl:mb-7 text-sm xl:text-md">{item.description}</div>
												<div className="text-white/70 mb-7 xl:mb-14 text-sm xl:text-md"><span className="font-semibold text-white/85">Audience:</span> {item.audience}</div>
												<div>
													<Button text={item.btntxt} size="large" onClick={() => openCtaPopup(item)} ></Button>
												</div>
											</div>
											<div className="relative z-10">
												{item.faqs.map((it, i) => (
													<div key={`${index}_${i}`} className={`${i == item.faqs.length - 1 ? 'mb-0' : 'mb-4' } rounded-2xl bg-gradient-to-r to-[#A6B2EB]/[0.04] from-[#A6B2EB]/[0.01] bg-dark-100 border-[1px] border-white/10`}>
														<button
															onClick={()=>toggleAccordion(`${index}_${i}`)}
															className={`w-full px-4 md:px-6 pt-4 md:pt-6 ${openIndices.includes(`${index}_${i}`) ? "" : "pb-4 md:pb-6"} transition-[padding] duration-300 text-left text-sm flex justify-between items-start gap-2`}
														>
															{it.title}
															<IconChevronDown className={`min-w-7 max-w-7 text-white/20 transition-transform duration-300 ${openIndices.includes(`${index}_${i}`) ? "rotate-180" : "rotate-0"}`} />
														</button>
														<div
															className={`grid transition-[grid-template-rows,padding] duration-300 ease-in-out px-4 md:px-6 ${openIndices.includes(`${index}_${i}`) ? "grid-rows-[1fr] pb-4 md:pb-6" : "grid-rows-[0fr]"}`}
														>
															<div className="overflow-hidden">
																<div className="pt-2 text-sm text-white/60 md:inline hidden" dangerouslySetInnerHTML={{ __html: it.content.slice(0,188) + "..." }} />
																<div className="pt-1 text-xs text-white/60 flex flex-col flex-wrap md:hidden" dangerouslySetInnerHTML={{ __html: it.content.slice(0,88) + "..." }} />
																<button className="inline font-semibold text-white cursor-pointer text-xs md:text-[16px]" onClick={() => openPopup(it?.expandedContent)}> know more</button>
																<div className="sr-only">
																	{it?.expandedContent?.title && <h4>{it.expandedContent.title}</h4>}
																	{it?.expandedContent?.synopsis && (
																		<div>
																			<h5>Synopsis</h5>
																			<div dangerouslySetInnerHTML={{ __html: it.expandedContent.synopsis }} />
																		</div>
																	)}
																	{it?.expandedContent?.outcomes_list && (
																		<div>
																			<h5>Key Learning Outcomes</h5>
																			{it.expandedContent.outcomes_description && <p>{it.expandedContent.outcomes_description}</p>}
																			<ul>
																				{it.expandedContent.outcomes_list.map((outcome, oIdx) => (
																					<li key={`outcome_${index}_${i}_${oIdx}`}>
																						{outcome.subject && <strong>{outcome.subject} </strong>}
																						<span>{outcome.content}</span>
																					</li>
																				))}
																			</ul>
																		</div>
																	)}
																	{it?.expandedContent?.ideal_for && (
																		<div>
																			<h5>This program is ideal for</h5>
																			<ul>
																				{it.expandedContent.ideal_for.map((ideal, iIdx) => (
																					<li key={`ideal_${index}_${i}_${iIdx}`}>
																						{ideal.subject && <strong>{ideal.subject} </strong>}
																						<span>{ideal.content}</span>
																					</li>
																				))}
																			</ul>
																		</div>
																	)}
																	{it?.expandedContent?.target_audience && (
																		<div>
																			<h5>Target Audience</h5>
																			<ul>
																				{it.expandedContent.target_audience.map((aud, aIdx) => (
																					<li key={`aud_${index}_${i}_${aIdx}`}>
																						{aud.subject && <strong>{aud.subject} </strong>}
																						<span>{aud.content}</span>
																					</li>
																				))}
																			</ul>
																		</div>
																	)}
																</div>
															</div>
														</div>
													</div>
												))}
											</div>
									</div>
								</AnimatedBorderWrapper>
							</div>
						))}
					</div>
			</div>
			{/* cta button */}
			<PopupOverlay isOpen={isctaPopupOpen} onClose={()=>closectaPopup()} >
				<div className="w-full max-w-4xl m-auto py-2 xl:!py-2 h-full">
					<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-3 xl:py-4 px-4 xl:px-8">
						<div className="text-md xl:text-[1.25rem] font-semibold mb-3 xl:mb-6">{ctaPopupData?.title}</div>
						<ul className="mb-6">
							{ctaPopupData?.faqs?.map((item, index) => (
								<li key={`keynote_popup_here_a_${index}`} className='text-md flex gap-x-3 mb-3'>
									<div>
										<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-1 md:mt-1.5'></div>
									</div>
									<div className="leading-3">
										{item?.title &&
											<span className='text-xs md:text-sm font-medium opacity-85 me-1'>{item.title}</span>
										}
										<span className="text-xs md:text-sm opacity-60" dangerouslySetInnerHTML={{ __html: item.content.slice(0,188) + "..." }} />
										<button className="inline font-semibold text-white cursor-pointer text-xs md:text-[16px]" onClick={() => openPopup(item?.expandedContent)}> know more</button>
									</div>
								</li>
							))}
						</ul>
						<div className="overflow-hidden">
							<Link to={`${Routespath.contact}`} prefetch="intent" className="mt-6">
								<button className="overflow-hidden bg-white border border-white text-black py-3 px-5 rounded-full font-semibold text-xs transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15">Contact Us</button>
							</Link>
						</div>
					</div>
				</div>
			</PopupOverlay>
			{/* know more */}
			<PopupOverlay isOpen={isPopupOpen} onClose={()=> closePopup()}>
				<div className="w-full max-w-4xl m-auto h-full">
					<div className="bg-[#0A0B11] rounded-lg xl:rounded-2xl py-4 xl:py-6 px-4 xl:px-6">
						<div className="text-md xl:text-[1.25rem] font-semibold mb-2 xl:mb-4">{popupData?.title}</div>
						{popupData?.synopsis && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-2 md:mb-3">Synopsis</div>
								<div className="text-xs md:text-sm text-white/60 mb-3 md:mb-5"
									dangerouslySetInnerHTML={{ __html: popupData?.synopsis }}
								/>
							</>
						)}
						{popupData?.outcomes_list && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-2 md:mb-3">Key Learning Outcomes</div>
								{popupData?.outcomes_description &&
									<div className="text-sm text-white/60 mb-5">{popupData?.outcomes_description}</div>
								}
								<ul className="mb-6">
									{popupData?.outcomes_list?.map((item, index) => (
										<li key={`keynote_popup_${index}`} className='text-md flex gap-x-3 mb-3'>
											<div>
												<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-1.5 md:mt-2.5'></div>
											</div>
											<div className="leading-3">
												{item?.subject &&
													<span className='text-xs md:text-sm font-medium opacity-85 me-1'>{item.subject}</span>
												}
												<span className='text-xs md:text-sm opacity-60'>{item.content}</span>
											</div>
										</li>
									))}
								</ul>
							</>
						)}
						{popupData?.target_audience && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-2 md:mb-3">Target Audience</div>
								<ul className="mb-6">
									{popupData?.target_audience?.map((item, index) => (
										<li key={`keynote_popup_a_${index}`} className='text-md flex gap-x-3 mb-3'>
											<div>
												<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-1.5 md:mt-2.5'></div>
											</div>
											<div className="leading-3">
												{item?.subject &&
													<span className='text-xs md:text-sm font-medium opacity-85 me-1'>{item.subject}</span>
												}
												<span className='text-xs md:text-sm opacity-60'>{item.content}</span>
											</div>
										</li>
									))}
								</ul>
							</>
						)}
						{popupData?.ideal_for && (
							<>
								<div className="text-md xl:text-lg font-semibold mb-2 md:mb-3">This program is ideal for</div>
								<ul className="mb-6">
									{popupData?.ideal_for?.map((item, index) => (
										<li key={`keynote_popup_a_${index}`} className='text-md flex gap-x-3 mb-3'>
											<div>
												<div className='h-1.5 w-1.5 bg-white opacity-80 rounded-full mt-1.5 md:mt-2.5'></div>
											</div>
											<div className="leading-3">
												{item?.subject &&
													<span className='text-xs md:text-sm font-medium opacity-85 me-1'>{item.subject}</span>
												}
												<span className='text-xs md:text-sm opacity-60'>{item.content}</span>
											</div>
										</li>
									))}
								</ul>
							</>
						)}
						<div className="text-md xl:text-lg font-semibold mb-2 md:mb-3">Watch Dr. Jerome Joseph in Action</div>
						<div className="text-sm md:text-[16px] font-semibold mb-2 md:mb-3">See How Dr. Jerome Inspires and Transforms Audiences Worldwide</div>
						<div className="text-xs md:text-sm text-white/60 mb-3 md:mb-6">Experience the dynamic and transformative impact of Dr. Jerome Joseph&apos;s masterclasses and keynotes. Watch as he inspires and empowers audiences around the globe with his insights, strategies, and motivational talks. Discover how you can transform your brand, your leadership, and your personal growth with the guidance of a world-renowned expert.</div>
						<div className="">
							<div className="grid grid-cols-1 md:grid-cols-5 gap-3 xl:gap-4">
								<div className="md:col-span-3">
									<BorderWrapper>
										<img loading="lazy" decoding="async" src="/images/ai-training/youtube-xB7gQ0tNQEo.jpg" alt="Dr. Jerome Joseph Showreel - Keynote Speaker Singapore" title="Dr. Jerome Joseph Showreel - Keynote Speaker Singapore" className="h-full w-full rounded-xl object-cover" />
										<div className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
										<button className="rounded-full bg-white p-3.5 hover:bg-[#f1f1f1]" onClick={()=>openVideoPopup('https://www.youtube.com/embed/xB7gQ0tNQEo?autoplay=1')} >
											<IconPlayerPlayFilled className="text-black" size={20}/>
										</button>
										</div>
									</BorderWrapper>
								</div>
								<div className="grid grid-cols-1 md:col-span-2 gap-3 xl:gap-4">
									<div className="relative group">
										<BorderWrapper>
											<img loading="lazy" decoding="async" src="/images/reels/tesla_car.jpg" alt="Dr. Jerome Joseph - AI Strategy Insights" title="Dr. Jerome Joseph - AI Strategy Insights" className="h-full w-full rounded-xl object-cover" />
											<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
												<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openVideoPopup('/media/tesla_car.mp4')} >
													<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
													<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
												</button>
											</div>
										</BorderWrapper>
									</div>
									<div className="relative group">
										<BorderWrapper>
											<img loading="lazy" decoding="async" src="/images/reels/future_self.jpg" alt="Dr. Jerome Joseph - Personal Branding Workshop" title="Dr. Jerome Joseph - Personal Branding Workshop" className="h-full w-full rounded-xl object-cover" />
											<div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-50">
												<button className="rounded-full bg-white hover:bg-[#f1f1f1] p-2 md:p-3  transition-all duration-300 ease-in-out opacity-0 transform group-hover:opacity-100 translate-y-2 group-hover:translate-y-0" onClick={()=>openVideoPopup('/media/future_self.mp4')} >
													<IconPlayerPlayFilled className="text-black hidden md:block" size={20} />
													<IconPlayerPlayFilled className="text-black block md:hidden" size={16}/>
												</button>
											</div>
										</BorderWrapper>
									</div>
								</div>
								</div>
						</div>
					</div>
				</div>
			</PopupOverlay>
			
			<PopupOverlay isOpen={isVideoPopupOpen} onClose={() => closeVideoPopup()} >
				<div className="w-full p-1 flex items-center justify-center">
						<div className="max-w-4xl aspect-video w-[90vw] md:w-[80vw]">
							{typeof isVideoPopupOpen === "string" && isVideoPopupOpen.includes("youtube.com/embed/") ? (
								<iframe
									src={isVideoPopupOpen}
									title="Dr. Jerome Joseph Showreel"
									className="h-full w-full rounded-lg"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
								/>
							) : (
								<video
									src={isVideoPopupOpen}
									controls
									autoPlay
									className="h-full w-full object-contain"
									// preload="metadata"
									// crossOrigin="anonymous"
								>
									<track kind="captions" />
								</video>
							)}
						</div>
					</div>
			</PopupOverlay>
			
				<img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-10rem] z-[17]" />
				<img loading="lazy" decoding="async" src="/images/choose_right.png" alt="" className="absolute right-0 top-0" />
				<div className={`${isVisible ? "hidden" : "hidden md:block"} sticky bottom-0 w-full z-50`}>
					<div className="m-auto w-fit py-6 max-w-[1300px] overflow-visible px-6 rounded-full relative">
						<div className="flex justify-center flex-wrap relative z-20 gap-4">
							{Keynotes.map((item, index)=>(
								<div key={`masterbutton_${index}`} className="relative p-0">
									<div className="absolute left-0 top-0 w-full h-[3.9rem] z-1 rounded-2xl opacity-90  !bg-white"
										style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 68.46%)'}}
									>
									</div>
									<button onClick={()=>(buttonClicked(index))} className="p-[0px] pb-0 mb-0">
										<AnimatedBorderWrapper rayColor={item.color} show={index==activeButton ? true : false} gradientStrength={90}>
											<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-xl py-2 px-4 h-[3.8rem] flex gap-3 items-center group">
												<img loading="lazy" decoding="async" src={item.icon} alt={item.title} title={item.title} className={`w-6 ${index==activeButton ? 'block' : 'hidden'}  group-hover:block`} />
												<div className={`${index==activeButton ? "text-white" : "text-white/60"} group-hover:text-white ${index==activeButton ? 'text-start' : 'text-center'}  group-hover:text-start text-xs font-semibold max-w-[8.5rem]`}>{item.title}</div>
											</div>
										</AnimatedBorderWrapper>
									</button>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default KeynotesSeries;

const Keynotes = [
	{
		title: "Brand Transformation Series",
		subtitle: "Transforming Strategies into Market Success",
		icon: "/svg/strategic_advisory.svg",
		description: "This series dives into game-changing strategies and frameworks that enable brands to break through in a competitive market. Dr. Jerome Joseph brings deep insights into differentiation, customer connection, and brand experience to ensure brands don't just survive but thrive.",
		audience: "Ideal for business leaders, brand managers, entrepreneurs, and marketing professionals looking to build a strong, differentiated market presence",
		color: "#FF7C93",
		btntxt: "Transform your brand",
		faqs: [
			{
				title: "The Brand Playbook: Game-Changing Strategies and Ideas to Win in the Marketplace", 
				content: "In the dynamic world of branding, having a robust strategy is essential for standing out and achieving growth. Based on Dr. Jerome Joseph's bestselling book, “The Brand Playbook: 88 Game-Changing Strategies and Ideas to Win in the Marketplace,” this keynote", 
				expandedContent: {
					title: "The Brand Playbook: Game-Changing Strategies and Ideas to Win in the Marketplace",
					synopsis: "In the dynamic world of branding, having a robust strategy is essential for standing out and achieving growth. Based on Dr. Jerome Joseph's bestselling book, “The Brand Playbook: 88 Game-Changing Strategies and Ideas to Win in the Marketplace,” this keynote provides an in-depth look at powerful strategies employed by top brands globally. One notable example is Apple, which has masterfully utilized branding techniques to create a strong, iconic market presence and unparalleled customer loyalty. Through this program, you will learn how to implement similar strategies to enhance your brand's credibility and drive unprecedented growth. Dr. Jerome shares insights into differentiating your brand, connecting deeply with your customers, and creating memorable brand experiences. By adopting these proven techniques, your brand can achieve market dominance and lasting success. This program is designed to equip you with the knowledge and tools needed to transform your brand into a market leader. Get ready to elevate your branding game and achieve remarkable results.",
					// outcomes_description: "Candid, concise, entertaining and informative, “10 Principles to Building your Internal Brand” provides essential and relevant principles that will help you:",
					outcomes_list: [
						{
							// subject: "Brand Consistency Across Channels:",
							content: "Develop comprehensive branding strategies that set your brand apart.",
						},
						{
							// subject: "Personalization and Engagement:",
							content: "Enhance brand credibility and trust among your target audience.",
						},
						{
							// subject: "Employee Empowerment and Training:",
							content: "Implement customer-centric approaches to foster deep connections.",
						},
						{
							// subject: "Feedback Loops and Continuous Improvement:",
							content: "Create memorable and impactful brand experiences.",
						},
						{
							content: "Drive significant growth and achieve market dominance through innovative techniques.",
						},
					],
					// target_audience: [
					// 	{
					// 		content: "Junior and Senior Executives",
					// 	},
					// ],
					ideal_for: [
						{
							subject: "Business Leaders",
							content: "Seeking to drive brand success through innovative strategies.",
						},
						{
							subject: "Brand Managers:",
							content: "Looking to build a strong, differentiated market presence."
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to elevate their brand and connect deeply with customers."
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to stay ahead of market trends and leverage cutting-edge branding techniques."
						}
					]
				}
			},
			{
				title: "Experience Branding: Establish Deep Audience Connection Through Our Brand Experience Framework", 
				content: "Creating a deep and lasting connection with your audience is the hallmark of a successful brand. The <strong class='text-white/80'>Experience Branding</strong> session leverages the innovative <strong class='text-white/80'>MIND, HEART, TOUCH Experience</strong> Framework to help you craft powerful emotional connections",
				expandedContent: {
					title: "Experience Branding: Establish Deep Audience Connection Through Our Brand Experience Framework",
					synopsis: "Creating a deep and lasting connection with your audience is the hallmark of a successful brand. The <strong class='text-white/80'>Experience Branding</strong> session leverages the innovative <strong class='text-white/80'>MIND, HEART, TOUCH Experience</strong> Framework to help you craft powerful emotional connections that foster brand loyalty and advocacy. Drawing inspiration from Disney, a brand renowned for its extraordinary customer experiences that leave lasting impressions, this session will guide you through the process of designing and delivering exceptional brand interactions. By tapping into the psychological (MIND), emotional (HEART), and sensory (TOUCH) dimensions of brand experiences, you'll learn to create moments that not only satisfy but also delight and engage your customers. This program equips you with the knowledge to transform ordinary interactions into extraordinary experiences, ensuring your brand remains memorable and beloved. Elevate your brand's impact and build a loyal customer base that champions your brand with every interaction.",
					outcomes_list: [
						{
							content: "Implement the MIND, HEART, TOUCH Experience Framework to create deep emotional connections.",
						},
						{
							content: "Design and deliver extraordinary brand experiences that build loyalty.",
						},
						{
							content: "Foster customer advocacy through memorable and impactful interactions.",
						},
						{
							content: "Enhance brand engagement by appealing to psychological, emotional, and sensory aspects.",
						},
						{
							content: "Transform ordinary customer interactions into extraordinary experiences."
						}
					],
					ideal_for: [
						{
							subject: "Customer Service Teams:",
							content: "Looking to enhance customer interactions and satisfaction."
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to create stronger emotional connections with customers."
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to deliver memorable brand experiences that build loyalty."
						},
						{
							subject: "Business Leaders:",
							content: "Focused on elevating their brand's impact and fostering advocacy."
						},
						
					]
				}
			},
			{
				title: "Lessons From The Legends: Asia or Global",
				content: "Unlock the secrets behind the success of legendary brands with the <strong class='text-white/80'>Lessons From The Legends</strong> keynote. This session dives deep into the stories of iconic brands from Asia and around the globe, offering invaluable insights and actionable lessons that you can apply to your own brand strategy.",
				expandedContent: {
					title: "Lessons From The Legends: Asia or Global",
					synopsis: "Unlock the secrets behind the success of legendary brands with the <strong class='text-white/80'>Lessons From The Legends</strong> keynote. This session dives deep into the stories of iconic brands from Asia and around the globe, offering invaluable insights and actionable lessons that you can apply to your own brand strategy. Take a leaf out of Samsung's playbook, a brand that has revolutionized the tech industry with its relentless innovation and strategic agility. Through detailed case studies, you will learn how these industry leaders overcame challenges, adapted to market shifts, and consistently stayed ahead of the competition. Dr. Jerome Joseph will guide you through the strategic decisions and core principles that propelled these brands to greatness. By understanding these success stories, you'll be equipped to make informed, strategic moves that can transform your brand into a market leader. This program not only highlights the triumphs but also the pitfalls to avoid, ensuring a well-rounded perspective on brand management. Prepare to be inspired and to gain the strategic acumen needed to navigate your brand to new heights.",
					outcomes_list: [
						{
							content: "Learn strategic branding lessons from legendary global brands.",
						},
						{
							content: "Understand how to adapt successful strategies to your own brand context.",
						},
						{
							content: "Gain insights into overcoming common brand challenges.",
						},
						{
							content: "Identify and leverage key market opportunities.",
						},
						{
							content: "Apply actionable lessons to drive your brand's growth and success.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to incorporate successful strategies from iconic brands.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to enhance their brand's market position.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking inspiration and strategic insights from leading brands.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to learn from the best practices of industry giants.",
						},
					]
				}
			},
			{
				title: "Once Upon A Brand: The Power of Brand Storytelling", 
				content: "Unlock the magic of storytelling with the <strong class='text-white/80'>Once Upon A Brand</strong> program. Storytelling is a powerful tool that can transform your brand's narrative and create deep emotional connections with your audience.",
				expandedContent: {
					title: "Once Upon A Brand: The Power of Brand Storytelling",
					synopsis: "Unlock the magic of storytelling with the <strong class='text-white/80'>Once Upon A Brand</strong> program. Storytelling is a powerful tool that can transform your brand's narrative and create deep emotional connections with your audience. This session delves into the art of brand storytelling, equipping you with the skills to craft compelling narratives that resonate deeply. Learn from brands like Nike, which has mastered storytelling to inspire and connect with its customers on a profound level. By understanding the fundamentals of crafting a compelling brand story, you can enhance emotional engagement and build lasting customer loyalty. Dr. Jerome Joseph will guide you through the process of creating authentic and memorable brand stories that reflect your brand's values and vision. Through this program, you'll gain the ability to captivate your audience, drive customer loyalty, and differentiate your brand in a crowded marketplace. Get ready to transform your brand's narrative and connect with your audience in meaningful ways.",
					outcomes_list: [
						{
							content: "Master the fundamentals of brand storytelling to create resonant narratives.",
						},
						{
							content: "Enhance emotional engagement with your audience through powerful stories.",
						},
						{
							content: "Build lasting customer loyalty by connecting deeply with your audience.",
						},
						{
							content: "Craft authentic and memorable brand stories that reflect your brand's values.",
						},
						{
							content: "Differentiate your brand in a crowded marketplace with unique storytelling techniques.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to enhance their brand's narrative and emotional connection with customers.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to create compelling content that drives engagement and loyalty.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking to build a strong, authentic brand story.",
						},
						{
							subject: "Content Creators:",
							content: "Wanting to master the art of storytelling for brand success.",
						},
					]
				}
			},
			{
				title: "AI-Driven Branding: Leveraging AI to Drive Your Brand",
				content: "In the fast-paced world of modern branding, the integration of AI offers unparalleled opportunities to enhance and optimize brand strategies. The <strong class='text-white/80'>AI-Driven Branding</strong> program demonstrates how brands like Coca-Cola have harnessed the power of AI to create more personalized and effective connections with their audience.",
				expandedContent: {
					title: "AI-Driven Branding: Leveraging AI to Drive Your Brand",
					synopsis: "In the fast-paced world of modern branding, the integration of AI offers unparalleled opportunities to enhance and optimize brand strategies. The <strong class='text-white/80'>AI-Driven Branding</strong> program demonstrates how brands like Coca-Cola have harnessed the power of AI to create more personalized and effective connections with their audience. By leveraging AI tools, Coca-Cola has been able to analyze consumer data, predict trends, and deliver highly personalized marketing campaigns that resonate deeply with their customers. This keynote delves into the ways AI can revolutionize your branding efforts, providing you with the knowledge to implement AI-driven strategies that boost your brand's performance. Dr. Jerome Joseph will guide you through the process of utilizing AI analytics to personalize experiences, optimize performance, and stay competitive in a rapidly evolving market. Discover how AI can transform your brand into a smarter, more efficient entity that captivates and engages your audience. Embrace the future of branding with AI and unlock the potential to drive unprecedented growth and success.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance your brand strategies.",
						},
						{
							content: "Personalize brand experiences with AI insights.",
						},
						{
							content: "Optimize brand performance using AI analytics.",
						},
						{
							content: "Predict market trends and consumer behavior with AI.",
						},
						{
							content: "Stay competitive by leveraging cutting-edge AI-driven branding techniques.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to integrate AI into their branding efforts.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to enhance brand performance with AI.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking competitive advantages through innovative branding techniques.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage AI to personalize and optimize brand experiences.",
						},
					]
				},
			},
		]
	},
	{
		title: "Personal Branding Series",
		subtitle: "Your Brand, Your Influence - Amplified in the Digital World",
		icon: "/svg/person_icon.svg",
		description: "For individuals striving to stand out, the Personal Branding Series offers strategies to build a distinctive personal brand that resonates. Dr. Jerome explores everything from digital branding and AI-driven personal branding to positioning oneself as a thought leader.",
		audience: "Ideal for entrepreneurs, career-driven professionals, influencers, and anyone looking to elevate their personal brand.",
		color: "#FFDC7C",
		btntxt: "Amplify your influence",
		faqs: [
			{
				title: "TURN Me ON: Growing Your Personal Brand", 
				content: "In a world where personal branding is pivotal to career success, the TURN Me ON program empowers you to ignite and elevate your personal brand. Inspired by the personal branding strategies of Gary Vaynerchuk, a renowned entrepreneur who has built a powerful personal brand",
				expandedContent: {
					title: "TURN Me ON: Growing Your Personal Brand",
					synopsis: "In a world where personal branding is pivotal to career success, the <strong class='text-white/80'> TURN Me ON </strong> program empowers you to ignite and elevate your personal brand. Inspired by the personal branding strategies of Gary Vaynerchuk, a renowned entrepreneur who has built a powerful personal brand through authenticity and strategic content, this program provides you with the tools to grow and shine. Gary Vee’s approach to leveraging social media, engaging content, and genuine interactions serves as a blueprint for anyone looking to enhance their personal brand. Dr. Jerome Joseph will guide you through practical steps to define, develop, and amplify your personal brand. You will learn to highlight your unique strengths, create a compelling online presence, and foster meaningful connections. By the end of this session, you'll be equipped to stand out in your field, attract new opportunities, and achieve personal and professional success. This program is designed to help you turn on the power of your personal brand and make a lasting impact.",
					outcomes_list: [
						{
							content: "Define and articulate your unique personal brand.",
						},
						{
							content: "Develop strategies to enhance your online presence.",
						},
						{
							content: "Create engaging content that reflects your brand values.",
						},
						{
							content: "Foster meaningful connections and expand your network.",
						},
						{
							content: "Leverage social media to amplify your personal brand.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to build and enhance their personal brand.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to establish a strong, unique brand identity.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to leverage their personal brand for greater influence.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to apply personal branding strategies for career advancement.",
						},
					]
				}
			},
			{
				title: "TURN Me ON: Personal Branding in the Digital Age", 
				content: "In the bustling digital landscape, building a powerful personal brand is more critical than ever. The TURN Me ON: Personal Branding in the Digital Age program empowers you to ignite and elevate your personal brand, leveraging the strategies of renowned figures like Elon",
				expandedContent: {
					title: "TURN Me ON: Personal Branding in the Digital Age",
					synopsis: "In the bustling digital landscape, building a powerful personal brand is more critical than ever. The <strong class='text-white/80'> TURN Me ON: Personal Branding in the Digital Age </strong> program empowers you to ignite and elevate your personal brand, leveraging the strategies of renowned figures like Elon Musk. Musk has mastered the art of personal branding, using social media to share his vision, engage with audiences, and drive his companies' success. This keynote provides you with the tools to enhance your online presence and create a compelling personal brand that stands out. Dr. Jerome Joseph will guide you through practical steps to define your unique value proposition, craft engaging content, and foster meaningful online connections. By the end of this session, you'll be equipped to navigate the digital world effectively, build a strong personal brand, and attract new opportunities. This program is designed to help you harness the power of personal branding and make a lasting impact in the digital age.",
					outcomes_list: [
						{
							content: "Define and articulate your unique personal brand in the digital space.",
						},
						{
							content: "Develop strategies to enhance your online presence.",
						},
						{
							content: "Create engaging digital content that reflects your personal brand values.",
						},
						{
							content: "Foster meaningful connections and expand your digital network.",
						},
						{
							content: "Leverage social media platforms to amplify your personal brand.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to build and enhance their personal brand in the digital space.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to establish a strong, unique online identity.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to leverage their personal brand for greater influence.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to apply personal branding strategies for career advancement.",
						},
					]
				}
			},
			{
				title: "AI Driven Personal Branding: Leveraging AI to Drive Your Personal Brand", 
				content: "In the digital age, harnessing AI for personal branding can set you apart and drive significant success. The <strong class='text-white/80'> AI Driven Personal Branding </strong> program teaches you how to leverage AI to enhance and amplify your personal brand. Inspired by the approach of influencers like Gary",
				expandedContent: {
					title: "AI Driven Personal Branding: Leveraging AI to Drive Your Personal Brand",
					synopsis: "In the digital age, harnessing AI for personal branding can set you apart and drive significant success. The <strong class='text-white/80'> AI Driven Personal Branding </strong> program teaches you how to leverage AI to enhance and amplify your personal brand. Inspired by the approach of influencers like Gary Vaynerchuk, who has adeptly used AI tools to analyze trends, personalize content, and engage more effectively with his audience, this keynote offers a roadmap for integrating AI into your personal branding strategy. Gary Vee’s ability to use data-driven insights to inform his personal brand's growth showcases the power of AI in achieving remarkable results. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, optimize your digital presence, and create personalized experiences that resonate deeply with your audience. By the end of this session, you'll be equipped to harness AI technology to drive your personal brand forward, ensuring a competitive edge and sustained success.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance your personal brand.",
						},
						{
							content: "Personalize content and experiences with AI-driven insights.",
						},
						{
							content: "Optimize your digital presence using AI analytics.",
						},
						{
							content: "Leverage AI to analyze trends and inform your branding strategy.",
						},
						{
							content: "Achieve sustained success by integrating AI into personal branding.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to build and enhance their personal brand using AI.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to establish a strong, unique brand identity with AI.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to leverage AI for greater influence and personal branding.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to apply AI-driven strategies for career advancement.",
						},
					]
				}
			},
		]
	},
	{
		title: "Culture & Leadership Transformation Series",
		subtitle: "Empowering Leaders & Creating Branded Cultures",
		icon: "/svg/wpf_books.svg",
		description: "This series focuses on aligning leadership actions with brand values to cultivate a purpose-driven culture. Dr. Jerome covers leadership essentials like internal branding, fostering brand champions, and building cohesive, value-driven organizations that stand out.",
		audience: "Designed for senior executives, team leaders, and HR professionals looking to strengthen their organization's culture and leadership alignment with brand vision.",
		color: "#FFFFFF",
		btntxt: "Empower Your Leaders",
		faqs: [
			{
				title: "Internal Branding: Growing Your Brand From Within", 
				content: "Building a strong brand starts from within, with your employees as the most important brand ambassadors. The <strong class='text-white/80'>Internal Branding</strong> program emphasizes the importance of cultivating a powerful internal culture that aligns with your brand values.",
				expandedContent: {
					title: "Internal Branding: Growing Your Brand From Within",
					synopsis: "Building a strong brand starts from within, with your employees as the most important brand ambassadors. The <strong class='text-white/80'>Internal Branding</strong> program emphasizes the importance of cultivating a powerful internal culture that aligns with your brand values. Drawing inspiration from Zappos, a company renowned for its exceptional corporate culture and employee engagement, this keynote provides practical strategies to grow your brand from the inside out. Zappos' focus on creating a positive work environment and fostering a sense of ownership among employees has led to a highly engaged and loyal workforce that truly embodies the brand's values. Dr. Jerome Joseph will guide you through the process of developing an internal branding strategy that motivates and empowers your team, ensuring that every employee is an enthusiastic advocate for your brand. This program covers essential steps to align your internal culture with your brand vision, enhance employee engagement, and create a strong, cohesive brand identity. By the end of this session, you'll have the tools to build a brand that resonates deeply with both employees and customers.",
					outcomes_list: [
						{
							content: "Develop an internal branding strategy that aligns with your brand vision.",
						},
						{
							content: "Enhance employee engagement and motivation.",
						},
						{
							content: "Foster a positive work environment that reflects your brand values.",
						},
						{
							content: "Empower employees to become enthusiastic brand ambassadors.",
						},
						{
							content: "Create a cohesive and strong brand identity from within.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to build a strong internal culture and brand identity.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to enhance employee engagement and motivation.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to align internal culture with brand values.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams and foster brand advocacy.",
						},
					]
				}
			},
			{
				title: "The Brand Champion Mindset: Inspiring Employees to Embody and Champion the Brand",
				content: "Creating a brand that employees genuinely believe in and advocate for is essential for long-term success. The <strong class='text-white/80'>Brand Champion Mindset</strong> program focuses on inspiring your employees to embody and champion your brand, turning them into passionate advocates.",
				expandedContent: {
					title: "The Brand Champion Mindset: Inspiring Employees to Embody and Champion the Brand",
					synopsis: "Creating a brand that employees genuinely believe in and advocate for is essential for long-term success. The <strong class='text-white/80'>Brand Champion Mindset</strong> program focuses on inspiring your employees to embody and champion your brand, turning them into passionate advocates. Drawing inspiration from Southwest Airlines, a company known for its outstanding employee engagement and brand loyalty, this keynote provides practical strategies to foster a brand champion mindset within your team. Southwest Airlines' emphasis on a positive company culture and employee empowerment has resulted in a workforce that genuinely loves and promotes the brand. Dr. Jerome Joseph will guide you through the process of instilling a brand champion mindset, enhancing employee motivation, and creating a strong, unified brand identity. This program covers essential steps to align your team's values with your brand, encourage brand advocacy, and build a cohesive internal culture. By the end of this session, you will have the tools to inspire your employees to live and breathe your brand, ensuring its success and longevity.",
					outcomes_list: [
						{
							content: "Foster a brand champion mindset within your team.",
						},
						{
							content: "Enhance employee motivation and engagement.",
						},
						{
							content: "Create a strong, unified brand identity.",
						},
						{
							content: "Align your team's values with your brand.",
						},
						{
							content: "Encourage brand advocacy and loyalty among employees.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to build a strong internal culture and brand identity.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to enhance employee engagement and motivation.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to align internal culture with brand values.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams and foster brand advocacy.",
						},
					]
				}
			},
			{
				title: "Purpose Driven Leadership: Aligning Leadership with Brand Purpose for Lasting Impact",
				content: "In today's ever-evolving business landscape, leaders who align their leadership with a clear and compelling brand purpose can drive profound and lasting impact. The Purpose Driven Leadership program is designed to empower you to lead with purpose and align your team with your brand's mission.",
				expandedContent: {
					title: "Purpose Driven Leadership: Aligning Leadership with Brand Purpose for Lasting Impact",
					synopsis: "In today's ever-evolving business landscape, leaders who align their leadership with a clear and compelling brand purpose can drive profound and lasting impact. The <strong class='text-white/80'>Purpose Driven Leadership</strong> program is designed to empower you to lead with purpose and align your team with your brand's mission. Inspired by the leadership approach of Patagonia, a company that has seamlessly integrated its environmental mission into its business model, this keynote offers practical strategies to achieve a meaningful alignment between leadership and brand purpose. Patagonia's commitment to sustainability and corporate responsibility has set a high standard for purpose-driven leadership. Dr. Jerome Joseph will guide you through the steps to embed purpose into your leadership practices, fostering a culture that resonates with your brand values and drives impactful results. This program covers essential strategies to lead with authenticity, engage your team, and create a lasting legacy. By the end of this session, you'll be equipped to inspire your team, align leadership with your brand purpose, and achieve lasting success.",
					outcomes_list: [
						{
							content: "Align leadership practices with your brand's purpose.",
						},
						{
							content: "Lead with authenticity and inspire your team.",
						},
						{
							content: "Foster a culture that resonates with your brand values.",
						},
						{
							content: "Drive impactful results through purpose-driven leadership.",
						},
						{
							content: "Create a lasting legacy by integrating purpose into your leadership.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to align their leadership with their brand purpose.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to foster a purpose-driven organizational culture.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to integrate brand values into leadership practices.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to inspire their teams through purpose-driven leadership.",
						},
					]
				}
			},
			{
				title: "Purpose: Why Every Brand Needs One",
				content: "In an increasingly competitive market, having a clear and compelling purpose is essential for any brand to stand out and build lasting connections with its audience. The Purpose: Why Every Brand Needs One program emphasizes the importance of defining and communicating your brand's purpose, ensuring it resonates deeply with customers and employees alike.",
				expandedContent: {
					title: "Purpose: Why Every Brand Needs One",
					synopsis: "In an increasingly competitive market, having a clear and compelling purpose is essential for any brand to stand out and build lasting connections with its audience. The <strong class='text-white/80'>Purpose: Why Every Brand Needs One</strong> program emphasizes the importance of defining and communicating your brand's purpose, ensuring it resonates deeply with customers and employees alike. Taking inspiration from brands like TOMS, which has built a strong reputation through its One for One initiative, this keynote provides practical strategies to articulate and live your brand's purpose. TOMS' commitment to social impact and giving back has not only differentiated it from competitors but also fostered a loyal customer base. Dr. Jerome Joseph will guide you through the steps to define your brand's purpose, integrate it into your business practices, and communicate it effectively to your audience. By the end of this session, you will have the tools to build a purpose-driven brand that inspires trust, loyalty, and advocacy.",
					outcomes_list: [
						{
							content: "Define and articulate your brand's purpose.",
						},
						{
							content: "Integrate your brand's purpose into business practices.",
						},
						{
							content: "Communicate your brand's purpose effectively to your audience.",
						},
						{
							content: "Build trust and loyalty through purpose-driven initiatives.",
						},
						{
							content: "Inspire advocacy and long-term engagement with a clear brand purpose.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to build a purpose-driven brand.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to differentiate their brand with a clear purpose.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Seeking to communicate brand purpose effectively.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to establish a strong and meaningful brand identity.",
						},
					]
				}
			},
			{
				title: "Brand Leadership: Inspiring Leaders to Embody and Champion the Brand",
				content: "Effective brand leadership requires leaders who not only understand the brand's values but also embody and champion them. The <strong class='text-white/80'>Brand Leadership</strong> program is designed to inspire leaders to take on the role of brand ambassadors, ensuring a cohesive and impactful brand presence.",
				expandedContent: {
					title: "Brand Leadership: Inspiring Leaders to Embody and Champion the Brand",
					synopsis: "Effective brand leadership requires leaders who not only understand the brand's values but also embody and champion them. The <strong class='text-white/80'>Brand Leadership</strong> program is designed to inspire leaders to take on the role of brand ambassadors, ensuring a cohesive and impactful brand presence. Drawing inspiration from Apple, a company whose leaders consistently embody the brand's ethos of innovation and design excellence, this keynote provides practical strategies for leaders to align themselves with their brand. Apple's leadership, from Steve Jobs to Tim Cook, has demonstrated how inspiring and championing the brand can drive success and loyalty. Dr. Jerome Joseph will guide you through the steps to become a brand leader who lives and breathes the brand's values, creating a culture of brand advocacy and excellence. This program covers essential strategies to inspire your team, foster a strong brand identity, and lead with purpose and conviction. By the end of this session, you'll be equipped to champion your brand effectively and inspire others to do the same.",
					outcomes_list: [
						{
							content: "Understand and embody your brand's values as a leader.",
						},
						{
							content: "Inspire your team to become brand advocates.",
						},
						{
							content: "Foster a strong and cohesive brand identity.",
						},
						{
							content: "Lead with purpose and conviction.",
						},
						{
							content: "Create a culture of brand advocacy and excellence.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to align their leadership with their brand values.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to inspire their team to champion the brand.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Seeking to foster a culture of brand advocacy.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to lead with purpose and build a strong brand identity.",
						},
					]
				}
			},
			{
				title: "AI-Driven Leadership: Leveraging AI to Drive Your Leadership",
				content: "In the rapidly evolving landscape of modern leadership, integrating AI can significantly enhance decision-making and team performance. The <strong class='text-white/80'>AI-Driven Leadership</strong> program reveals how AI can transform your leadership approach, helping you make more informed decisions and drive team",
				expandedContent: {
					title: "AI-Driven Leadership: Leveraging AI to Drive Your Leadership",
					synopsis: "In the rapidly evolving landscape of modern leadership, integrating AI can significantly enhance decision-making and team performance. The <strong class='text-white/80'>AI-Driven Leadership</strong> program reveals how AI can transform your leadership approach, helping you make more informed decisions and drive team success with intelligent insights. Inspired by the success of Google, a company that uses AI to optimize leadership practices and foster innovation, this session provides a roadmap for leveraging AI to become a more effective leader. Google's use of AI in data analysis and decision-making processes has set a benchmark for innovative leadership. Dr. Jerome Joseph will guide you through the practical application of AI tools to enhance your leadership skills, foster innovation, and lead your team more effectively. This keynote is designed to help you embrace AI, providing the knowledge and strategies to integrate AI into your leadership practices. Elevate your leadership capabilities, drive team success, and foster a culture of innovation with AI-driven insights.",
					outcomes_list: [
						{
							content: "Enhance leadership skills with AI-driven insights and tools.",
						},
						{
							content: "Make more informed and data-driven decisions.",
						},
						{
							content: "Foster innovation and creativity within your team.",
						},
						{
							content: "Improve team performance through AI-optimized strategies.",
						},
						{
							content: "Lead effectively by integrating AI into leadership practices.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to enhance their leadership skills with AI.",
						},
						{
							subject: "Managers:",
							content: "Aiming to improve team performance and foster innovation.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking to leverage AI for better decision-making and leadership.",
						},
						{
							subject: "HR Professionals:",
							content: "Interested in integrating AI into leadership development programs",
						},
					]
				}
			},
		]
	},
	{
		title: "Customer Experience Series",
		subtitle: "Turning Ordinary into Extraordinary Experiences",
		icon: "/svg/fluent-person-filled.svg",
		description: "Customer experience is key to loyalty. This series explores the art of crafting branded experiences that not only satisfy but transform customers into advocates. Learn Dr. Jerome's proven frameworks for building loyalty and creating memorable brand interactions.",
		audience: "Perfect for customer service teams, marketing professionals, and brand managers focused on elevating customer satisfaction and loyalty.",
		color: "#564FFD",
		btntxt: "Turn customer moments into magic",
		faqs: [
			{
				title: "Branded Customer Experience: Staging Extraordinary Branded Experiences",
				content: "Creating exceptional customer experiences is crucial for building lasting loyalty and making your brand unforgettable. In theBranded Customer Experience program, you'll uncover the secrets to designing and delivering extraordinary branded interactions that captivate your audience. Taking a cue from Disney, a brand renowned",
				expandedContent: {
					title: "Branded Customer Experience: Staging Extraordinary Branded Experiences",
					synopsis: "Creating exceptional customer experiences is crucial for building lasting loyalty and making your brand unforgettable. In the <strong class='text-white/80'>Branded Customer Experience</strong> program, you'll uncover the secrets to designing and delivering extraordinary branded interactions that captivate your audience. Taking a cue from Disney, a brand renowned for its immersive and memorable experiences, this program demonstrates how to leave a lasting impact on your customers. By implementing innovative techniques, you will elevate every customer interaction, transforming ordinary moments into extraordinary ones that resonate deeply with your audience. Dr. Jerome Joseph will guide you through the process of crafting these remarkable experiences, ensuring that your brand not only satisfies but delights and engages customers at every touchpoint. Learn to build loyalty, foster advocacy, and create a brand experience that stands out in a competitive market. This keynote is designed to provide you with practical strategies and insights to make your brand experiences truly exceptional.",
					outcomes_list: [
						{
							content: "Design extraordinary branded customer experiences.",
						},
						{
							content: "Enhance brand loyalty through memorable interactions.",
						},
						{
							content: "Implement innovative techniques to exceed customer expectations.",
						},
						{
							content: "Foster customer advocacy by creating impactful brand moments.",
						},
						{
							content: "Transform ordinary customer interactions into extraordinary experiences.",
						},
					],
					ideal_for: [
						{
							subject: "Customer Service Teams:",
							content: "Looking to enhance customer interactions and satisfaction.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to build stronger emotional connections with customers.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to deliver memorable brand experiences that build loyalty.",
						},
						{
							subject: "Business Leaders:",
							content: "Focused on elevating their brand's impact and fostering advocacy.",
						},
					]
				}
			},
			{
				title: "Brand Loyalty: How to Transform Customers into Raving Fans",
				content: "In today's competitive market, turning satisfied customers into passionate advocates is the key to sustained brand success. The Brand Loyalty program teaches you how to create devoted fans who eagerly promote your brand. Drawing inspiration from Starbucks, a brand renowned for its exceptional customer loyalty programs, this session delves into the strategies that",
				expandedContent: {
					title: "Brand Loyalty: How to Transform Customers into Raving Fans",
					synopsis: "In today's competitive market, turning satisfied customers into passionate advocates is the key to sustained brand success. The Brand Loyalty program teaches you how to create devoted fans who eagerly promote your brand. Drawing inspiration from Starbucks, a brand renowned for its exceptional customer loyalty programs, this session delves into the strategies that transform casual customers into enthusiastic brand ambassadors. By fostering strong customer relationships and developing effective loyalty programs, you can ensure that your customers keep coming back and spreading the word about your brand. Dr. Jerome Joseph will guide you through the process of building a loyal customer base, providing you with the tools to create lasting connections and drive advocacy. Discover the techniques that make brands like Starbucks stand out, and learn how to implement them in your own strategy. This program is designed to help you cultivate a dedicated community of brand advocates, leading to increased customer retention and organic growth. Elevate your brand loyalty efforts and turn your customers into raving fans.",
					outcomes_list: [
						{
							content: "Build strong customer relationships that foster loyalty.",
						},
						{
							content: "Develop effective loyalty programs that encourage repeat business.",
						},
						{
							content: "Transform casual customers into enthusiastic brand advocates.",
						},
						{
							content: "Enhance customer retention through personalized engagement strategies.",
						},
						{
							content: "Drive organic growth by leveraging customer advocacy.",
						},
					],
					ideal_for: [
						{
							subject: "Customer Service Teams:",
							content: "Looking to enhance customer loyalty and satisfaction.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to build and manage successful loyalty programs.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to create strong connections and advocacy among customers.",
						},
						{
							subject: "Business Leaders:",
							content: "Focused on driving customer retention and organic growth.",
						},
					]
				}
			},
		]
	},
	{
		title: "Sales Series",
		subtitle: "Drive Sales with Brand Alignment",
		icon: "/svg/sales_icon.svg",
		description: "Combining consultative selling with brand alignment, this series guides sales professionals in creating trust-driven relationships. Jerome's insights help participants develop skills in consultative selling, social selling, and AI-powered sales, all while strengthening brand credibility.",
		audience: "Geared toward sales executives, business development managers, and entrepreneurs seeking to deepen customer connections and drive growth.",
		color: "#FF7C93",
		btntxt: "Strengthen your sales strategy",
		faqs: [
			{
				title: "Future of Selling: Mastering the New Rules of Sales in a Disruptive World", 
				content: "In an ever-changing sales landscape, adapting to new rules and trends is crucial for success. The <strong class='text-white/80'>Future of Selling</strong> program equips you with strategies designed to help you excel in today's disruptive market. By drawing insights from innovative companies like Amazon, which has revolutionized online retail and sales",
				expandedContent: {
					title: "",
					synopsis: "In an ever-changing sales landscape, adapting to new rules and trends is crucial for success. The <strong class='text-white/80'>Future of Selling</strong> program equips you with strategies designed to help you excel in today's disruptive market. By drawing insights from innovative companies like Amazon, which has revolutionized online retail and sales strategies, this keynote provides the tools you need to stay ahead. Amazon's approach to personalized customer experiences, data-driven decisions, and leveraging technology offers a blueprint for navigating the complexities of modern sales. Dr. Jerome Joseph will guide you through the latest trends and techniques in sales, ensuring you have the knowledge to thrive in a competitive environment. This program covers everything from leveraging digital tools to understanding consumer behavior and adapting to market shifts. By the end of this session, you'll be equipped to transform your sales approach and achieve remarkable results. Prepare to master the new rules of sales and lead your team to success in a rapidly evolving world.",
					outcomes_list: [
						{
							content: "Understand and implement the latest trends and techniques in sales.",
						},
						{
							content: "Leverage digital tools and technology to enhance sales performance.",
						},
						{
							content: "Analyze and adapt to changing consumer behavior.",
						},
						{
							content: "Develop strategies to stay competitive in a disruptive market.",
						},
						{
							content: "Transform your sales approach to achieve remarkable results.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Executives:",
							content: "Looking to stay ahead with innovative sales strategies.",
						},
						{
							subject: "Business Development Managers:",
							content: "Aiming to enhance their sales techniques and performance.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Seeking to understand and adapt to modern sales trends.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage new sales techniques to grow their business.",
						},
					]
				}
			},
			{
				title: "Sell the Brand: A Consultative Approach to Sales Success",
				content: "In the realm of modern sales, understanding and meeting customer needs is paramount to success. The <strong class='text-white/80'>Sell the Brand</strong> program focuses on a consultative approach that transforms how you interact with clients. Inspired by the strategies used by IBM, a brand that has perfected consultative",
				expandedContent: {
					title: "Sell the Brand: A Consultative Approach to Sales Success",
					synopsis: "In the realm of modern sales, understanding and meeting customer needs is paramount to success. The <strong class='text-white/80'>Sell the Brand</strong> program focuses on a consultative approach that transforms how you interact with clients. Inspired by the strategies used by IBM, a brand that has perfected consultative selling to build lasting customer relationships and drive significant sales, this session provides you with the tools to emulate such success. IBM's emphasis on understanding customer needs and delivering tailored solutions has set a benchmark in the industry. Through this program, you will learn to adopt similar strategies, ensuring that your sales interactions are not just transactions but value-based engagements that foster trust and loyalty. Dr. Jerome Joseph will guide you through the process of building strong customer relationships, enhancing sales outcomes, and achieving success by selling your brand effectively. Get ready to transform your sales approach and drive growth through meaningful, consultative engagements that deliver real value to your customers.",
					outcomes_list: [
						{
							content: "Understand and meet customer needs to drive sales success.",
						},
						{
							content: "Deliver brand value through consultative sales interactions.",
						},
						{
							content: "Build strong, trust-based customer relationships.",
						},
						{
							content: "Enhance sales outcomes with a value-based approach.",
						},
						{
							content: "Foster customer loyalty and long-term engagement.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Professionals:",
							content: "Seeking to adopt a consultative selling approach.",
						},
						{
							subject: "Business Leaders:",
							content: "Aiming to improve sales outcomes through customer-focused strategies.",
						},
						{
							subject: "Customer Service Managers:",
							content: "Looking to enhance their team’s sales techniques.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to build strong, value-driven customer relationships.",
						},
					]
				}
			},
			{
				title: "Branded Social Selling: Using Your Digital Brand to Build Credibility, Influence, and Trust", 
				content: "In today's digital age, leveraging your online presence is essential for building trust, establishing credibility, and influencing your audience. The <strong class='text-white/80'> Branded Social Selling </strong> program teaches you how to harness the power of your digital brand to create meaningful connections and drive sales.",
				expandedContent: {
					title: "Branded Social Selling: Using Your Digital Brand to Build Credibility, Influence, and Trust",
					synopsis: "In today's digital age, leveraging your online presence is essential for building trust, establishing credibility, and influencing your audience. The <strong class='text-white/80'> Branded Social Selling </strong> program teaches you how to harness the power of your digital brand to create meaningful connections and drive sales. By learning from successful brands like LinkedIn, which has mastered the art of social selling to create a network of professionals and influencers, this program provides you with the strategies to engage and convert your online audience effectively. LinkedIn's approach to building credibility and trust through authentic content and strategic networking offers a blueprint for success in social selling. Dr. Jerome Joseph will guide you through essential social selling techniques, helping you build a strong digital brand that resonates with your audience. This session covers everything from creating authentic content to leveraging social media platforms for maximum impact. By the end of this program, you'll be equipped to enhance your digital presence, build trust, and influence your audience, driving significant growth for your brand.",
					outcomes_list: [
						{
							content: "Develop strategies to build trust and credibility online.",
						},
						{
							content: "Enhance your digital brand through effective social selling techniques.",
						},
						{
							content: "Engage and influence your audience with authentic content.",
						},
						{
							content: "Leverage social media platforms to boost sales opportunities.",
						},
						{
							content: "Convert your online audience effectively through strategic social selling.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Professionals:",
							content: "Looking to adopt social selling techniques to enhance their sales strategies.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to build a strong digital brand and engage their audience.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking to leverage their online presence to drive business growth.",
						},
						{
							subject: "Business Leaders:",
							content: "Focused on building credibility and trust through digital platforms.",
						},
					]
				}
			},
			{
				title: "Sales Mastery Playbook – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI.", 
				content: "<strong class='text-white/80'>Sales Mastery Playbook™ – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI</strong> is a game-changing program designed for the modern sales professional. In today’s fast-changing, AI-driven world",
				expandedContent: {
					title: "Sales Mastery Playbook – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI.",
					synopsis: "<strong class='text-white/80'>Sales Mastery Playbook™ – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI</strong> is a game-changing program designed for the modern sales professional. In today’s fast-changing, AI-driven world, traditional sales methods are no longer enough. Buyers are smarter, more skeptical, and expect more. This program bridges the gap between timeless sales principles and cutting-edge AI-driven strategies.<br/><br/>Built on Dr. Jerome Joseph’s 30+ years of global sales and branding expertise, this system empowers participants to create a personal brand that commands attention, builds trust, and accelerates sales outcomes. It’s not just about closing deals—it’s about creating real relationships, mastering value-driven conversations, and leveraging technology to sell smarter, faster, and more effectively.<br/><br/>The program combines practical frameworks with proven strategies in personal branding, lead generation, AI-driven selling, and key account management. You’ll learn how to shift from being a transactional seller to becoming a trusted advisor—someone your clients respect, remember, and return to.<br/><br/>Whether you’re an entrepreneur, a sales professional, or a business leader, this system will give you the tools to build a powerful sales brand, attract high-quality clients, and drive sustainable growth in the digital era.<br/><br/><strong class='text-white/80'>This isn’t theory. This is a proven, actionable playbook for anyone ready to transform their sales game and future-proof their success.</strong>",
					outcomes_list: [
						{
							content: "Build a personal sales brand that attracts, engages, and converts high-value clients.",
						},
						{
							content: "Master modern lead generation strategies powered by AI and automation.",
						},
						{
							content: "Adopt consultative selling techniques that build trust and drive customer loyalty.",
						},
						{
							content: "Close more deals with a proven, repeatable sales system rooted in psychology and technology.",
						},
						{
							content: "Develop scalable, future-proof sales strategies that drive long-term revenue growth.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to improve team sales outcomes through modern, client-focused strategies.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Eager to build strong, value-driven customer relationships and scale through effective key account management and sales performance.",
						},
					]
				}
			},
		]
	},
	{
		title: "AI & Digital Series",
		subtitle: "Harness AI for the Future",
		icon: "/svg/ri_speak-ai-fill.svg",
		description: "The AI & Digital Series provides a roadmap for leveraging AI and digital tools to enhance branding, marketing, and personal brand influence. Learn to integrate cutting-edge technology to create efficient, memorable, and scalable brand experiences that resonate in the digital age.",
		audience: "Perfect for professionals in marketing, sales, digital strategy, and anyone aiming to future-proof their brand with AI.",
		color: "#83BF4F",
		btntxt: "Stay ahead of the curve",
		faqs: [
			{
				title: "AI Driven Branding: Leveraging AI to Drive Your Brand",
				content: "In the ever-evolving landscape of branding, staying ahead of the curve means integrating advanced technologies like artificial intelligence (AI). The <strong class='text-white/80'>AI Driven Branding program</strong> unlocks the potential of AI to revolutionize your branding strategies, ensuring smarter and more effective connections with your audience.",
				expandedContent: {
					title: "AI Driven Branding: Leveraging AI to Drive Your Brand",
					synopsis: "In the ever-evolving landscape of branding, staying ahead of the curve means integrating advanced technologies like artificial intelligence (AI). The <strong class='text-white/80'>AI Driven Branding program</strong> unlocks the potential of AI to revolutionize your branding strategies, ensuring smarter and more effective connections with your audience. One standout example is Netflix, which utilizes AI to personalize content recommendations, enhancing user engagement and satisfaction. This keynote delves into how you can leverage similar AI tools to enhance your brand strategies, create personalized experiences, and optimize performance through AI analytics. Dr. Jerome Joseph will guide you through the transformative power of AI, providing practical insights and techniques to implement these advanced tools in your branding efforts. By harnessing the power of AI, your brand can achieve greater efficiency, deeper customer connections, and a competitive edge in the market. Discover the future of branding with AI and learn to drive your brand towards unprecedented growth and success. Elevate your brand's impact and stay ahead in the digital age with AI-driven branding strategies.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance your brand strategies.",
						},
						{
							content: "Personalize brand experiences with AI-driven insights.",
						},
						{
							content: "Optimize brand performance using AI analytics.",
						},
						{
							content: "Utilize AI to predict market trends and consumer behavior.",
						},
						{
							content: "Stay competitive by leveraging cutting-edge AI-driven branding techniques.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to integrate AI into their branding efforts.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to enhance brand performance with AI.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking competitive advantages through innovative branding techniques.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage AI to personalize and optimize brand experiences.",
						},
					]
				}
			},
			{
				title: "AI Driven Marketing: Leveraging AI to Drive Your Marketing",
				content: "In the dynamic world of marketing, integrating AI can dramatically enhance your strategies and results. The <strong class='text-white/80'>AI Driven Marketing</strong> program unlocks the potential of AI to revolutionize your marketing efforts, leveraging data-driven insights and automation for superior outcomes.",
				expandedContent: {
					title: "AI Driven Marketing: Leveraging AI to Drive Your Marketing",
					synopsis: "In the dynamic world of marketing, integrating AI can dramatically enhance your strategies and results. The <strong class='text-white/80'>AI Driven Marketing</strong> program unlocks the potential of AI to revolutionize your marketing efforts, leveraging data-driven insights and automation for superior outcomes. Inspired by the success of brands like Amazon, which uses AI to optimize its marketing campaigns and provide personalized recommendations, this keynote offers a deep dive into the transformative power of AI in marketing. Amazon's use of AI enables it to analyze vast amounts of data, predict customer preferences, and automate processes to deliver highly effective marketing strategies. Dr. Jerome Joseph will guide you through the practical steps to integrate AI into your marketing strategies, helping you to optimize campaigns, increase efficiency, and achieve exceptional results. By adopting AI-driven marketing techniques, your brand can stay ahead in a competitive market, enhance customer engagement, and drive significant growth. Embrace the future of marketing with AI and unlock new opportunities for your brand.",
					outcomes_list: [
						{
							content: "Implement AI tools to optimize marketing campaigns.",
						},
						{
							content: "Utilize data-driven insights to enhance marketing strategies.",
						},
						{
							content: "Increase efficiency through AI-driven automation.",
						},
						{
							content: "Predict customer preferences and tailor marketing efforts accordingly.",
						},
						{
							content: "Achieve superior marketing results with AI technology.",
						},
					],
					ideal_for: [
						{
							subject: "Marketing Professionals:",
							content: "Looking to integrate AI into their strategies for better results.",
						},
						{
							subject: "Digital Marketers:",
							content: "Aiming to enhance campaign performance with data-driven insights.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking competitive advantages through innovative marketing techniques.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage AI to personalize and optimize their marketing efforts.",
						},
					]
				}
			},
			{
				title: "AI Driven Content Marketing: Leveraging AI to Drive Content Marketing",
				content: "In today's digital age, content marketing is crucial for engaging your audience and driving brand success. The <strong class='text-white/80'>AI Driven Content Marketing</strong> program shows you how to revolutionize your content strategies using AI technology, ensuring that your content is personalized, high-impact, and resonates deeply with your audience.",
				expandedContent: {
					title: "AI Driven Content Marketing: Leveraging AI to Drive Content Marketing",
					synopsis: "In today's digital age, content marketing is crucial for engaging your audience and driving brand success. The <strong class='text-white/80'>AI Driven Content Marketing</strong> program shows you how to revolutionize your content strategies using AI technology, ensuring that your content is personalized, high-impact, and resonates deeply with your audience. By following the example of brands like Netflix, which utilizes AI to recommend personalized content to its users, you can create content that meets the specific needs and preferences of your audience. This session will guide you through the practical application of AI tools to enhance content effectiveness, automate content creation and distribution processes, and drive higher engagement. Dr. Jerome Joseph will help you harness the power of AI to deliver content that not only captivates but also converts. With AI-driven insights, you can ensure that your content marketing efforts are both efficient and effective, ultimately leading to greater brand loyalty and growth.",
					outcomes_list: [
						{
							content: "Implement AI tools to create personalized content.",
						},
						{
							content: "Enhance content effectiveness using AI analytics.",
						},
						{
							content: "Automate content creation and distribution processes.",
						},
						{
							content: "Drive higher engagement with AI-driven content strategies.",
						},
						{
							content: "Optimize content performance through continuous AI feedback.",
						},
					],
					ideal_for: [
						{
							subject: "Content Marketers:",
							content: "Looking to integrate AI into their content strategies for better results.",
						},
						{
							subject: "Digital Marketers:",
							content: "Aiming to enhance content effectiveness and engagement.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to optimize content marketing efforts with AI.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage AI to create impactful, personalized content.",
						},
					]
				}
			},
			{
				title: "AI Driven Leadership: Leveraging AI to Drive Your Leadership",
				content: "In the rapidly evolving landscape of modern leadership, integrating AI can significantly enhance decision-making and team performance. The <strong class='text-white/80'>AI Driven Leadership</strong> program reveals how AI can transform your leadership approach, helping you make more informed decisions and drive team success with intelligent insights.",
				expandedContent: {
					title: "AI Driven Leadership: Leveraging AI to Drive Your Leadership",
					synopsis: "In the rapidly evolving landscape of modern leadership, integrating AI can significantly enhance decision-making and team performance. The <strong class='text-white/80'>AI Driven Leadership</strong> program reveals how AI can transform your leadership approach, helping you make more informed decisions and drive team success with intelligent insights. Inspired by the success of Google, a company that uses AI to optimize leadership practices and foster innovation, this session provides a roadmap for leveraging AI to become a more effective leader. Google's use of AI in data analysis and decision-making processes has set a benchmark for innovative leadership. Dr. Jerome Joseph will guide you through the practical application of AI tools to enhance your leadership skills, foster innovation, and lead your team more effectively. This keynote is designed to help you embrace AI, providing the knowledge and strategies to integrate AI into your leadership practices. Elevate your leadership capabilities, drive team success, and foster a culture of innovation with AI-driven insights.",
					outcomes_list: [
						{
							content: "Enhance leadership skills with AI-driven insights and tools.",
						},
						{
							content: "Make more informed and data-driven decisions.",
						},
						{
							content: "Foster innovation and creativity within your team.",
						},
						{
							content: "Improve team performance through AI-optimized strategies.",
						},
						{
							content: "Lead effectively by integrating AI into leadership practices.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to enhance their leadership skills with AI.",
						},
						{
							subject: "Managers:",
							content: "Aiming to improve team performance and foster innovation.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking to leverage AI for better decision-making and leadership.",
						},
						{
							subject: "HR Professionals:",
							content: "Interested in integrating AI into leadership development programs.",
						},
					]
				}
			},
			{
				title: "Digital Branding: Crafting Your Brand's Digital Future",
				content: "In today's digital-first world, a strong online presence is crucial for any brand aiming to stay competitive and relevant. The <strong class='text-white/80'>Digital Branding</strong> program empowers you to shape your brand's digital future with advanced strategies and technologies designed to enhance online presence and engagement. A great example of this is Nike, which has",
				expandedContent: {
					title: "Digital Branding: Crafting Your Brand's Digital Future",
					synopsis: "In today's digital-first world, a strong online presence is crucial for any brand aiming to stay competitive and relevant. The <strong class='text-white/80'>Digital Branding</strong> program empowers you to shape your brand's digital future with advanced strategies and technologies designed to enhance online presence and engagement. A great example of this is Nike, which has successfully transitioned its brand to the digital world by leveraging cutting-edge technology and innovative online strategies. Nike's use of digital platforms to engage customers, personalized marketing, and immersive brand experiences has set the standard for effective digital branding. This session will guide you through the process of crafting a future-proof digital brand, from identifying the right digital platforms to creating impactful digital campaigns. Dr. Jerome Joseph will provide you with practical insights and techniques to ensure your brand thrives in the digital age. By embracing digital branding, you can create memorable online experiences, engage with your audience more effectively, and drive significant growth for your brand.",
					outcomes_list: [
						{
							content: "Implement advanced digital branding strategies to enhance online presence.",
						},
						{
							content: "Transition your brand successfully to the digital world.",
						},
						{
							content: "Create impactful digital campaigns that resonate with your audience.",
						},
						{
							content: "Leverage digital platforms for maximum engagement and brand visibility.",
						},
						{
							content: "Develop a future-proof digital brand strategy that ensures long-term success.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to strengthen their brand's digital presence.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to create effective digital campaigns.",
						},
						{
							subject: "Digital Strategists:",
							content: "Seeking to leverage the latest technologies and platforms.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to build a robust online brand presence",
						},
					]
				}
			},
			{
				title: "Branding 5.0: New Media, New Conversations, New Experiences",
				content: "As the branding landscape evolves, staying ahead requires embracing new media, innovative conversations, and immersive experiences. The <strong class='text-white/80'>Branding 5.0</strong> program explores the future of branding, helping you navigate this dynamic environment to create a brand that resonates deeply in the modern market.",
				expandedContent: {
					title: "Branding 5.0: New Media, New Conversations, New Experiences",
					synopsis: "As the branding landscape evolves, staying ahead requires embracing new media, innovative conversations, and immersive experiences. The <strong class='text-white/80'>Branding 5.0</strong> program explores the future of branding, helping you navigate this dynamic environment to create a brand that resonates deeply in the modern market. Inspired by the forward-thinking strategies of brands like Red Bull, which has pioneered immersive experiences and engaging content to build a loyal following, this session offers insights into leveraging the latest trends and technologies. Red Bull's use of extreme sports, social media engagement, and innovative storytelling exemplifies the potential of Branding 5.0 to create meaningful connections with audiences. Dr. Jerome Joseph will guide you through the practical steps to integrate new media, foster innovative conversations, and design immersive experiences that captivate your audience. By embracing these elements, you can ensure your brand remains relevant, engaging, and impactful. Get ready to explore the cutting-edge of branding and lead your brand into the future with Branding 5.0.",
					outcomes_list: [
						{
							content: "Leverage new media to enhance brand visibility and engagement.",
						},
						{
							content: "Foster innovative conversations that resonate with your audience.",
						},
						{
							content: "Design immersive brand experiences that captivate and engage.",
						},
						{
							content: "Utilize the latest trends and technologies to stay ahead of the competition.",
						},
						{
							content: "Create a brand that resonates deeply in the modern market.",
						}
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to future-proof their branding strategies.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to leverage new media and innovative techniques.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to create impactful and engaging brand experiences.",
						},
						{
							subject: "Digital Strategists:",
							content: "Wanting to explore the latest trends and technologies in branding.",
						},
					]
				}
			},
			{
				title: "AI Driven Sales: Leveraging AI to Drive Your Sales",content: "In the competitive world of sales, leveraging AI can significantly transform your approach and drive exceptional results. The <strong class='text-white/80'>AI Driven Sales</strong> program demonstrates how AI can enhance every stage of the sales process, from customer targeting to engagement and conversion rates.",
				expandedContent: {
					title: "AI Driven Sales: Leveraging AI to Drive Your Sales",
					synopsis: "In the competitive world of sales, leveraging AI can significantly transform your approach and drive exceptional results. The <strong class='text-white/80'>AI Driven Sales</strong> program demonstrates how AI can enhance every stage of the sales process, from customer targeting to engagement and conversion rates. Inspired by the success of Salesforce, which has integrated AI to optimize its sales strategies and improve customer interactions, this session provides a comprehensive guide to utilizing AI in sales. Salesforce’s use of AI-driven insights and automation has set a benchmark for effective sales strategies, allowing for more precise targeting, personalized engagement, and higher conversion rates. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, ensuring your sales team operates at peak efficiency. By embracing AI, you can gain a competitive edge, improve sales performance, and achieve remarkable outcomes. This program is designed to equip you with the knowledge and skills needed to harness AI, transforming your sales approach for better results.",
					outcomes_list: [
						{
							content: "Enhance customer targeting with AI-driven insights.",
						},
						{
							content: "Improve sales engagement using AI technologies.",
						},
						{
							content: "Boost conversion rates through AI-optimized strategies.",
						},
						{
							content: "Analyze and predict customer behavior with AI analytics.",
						},
						{
							content: "Transform your sales processes for superior results with AI.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Professionals:",
							content: "Seeking to leverage AI for better sales outcomes.",
						},
						{
							subject: "Sales Managers:",
							content: "Aiming to optimize their team's performance with AI.",
						},
						{
							subject: "Business Leaders:",
							content: "Looking to integrate AI into their sales strategy for competitive advantage.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Interested in using AI to enhance sales and customer interactions.",
						},
					]
				}
			},
			{
				title: "The Future of Selling: Mastering the New Rules of Sales in a Disruptive World",
				content: "In a constantly changing sales environment, mastering new rules and trends is essential for achieving success. The <strong class='text-white/80'>Future of Selling</strong> program is designed to help you navigate the evolving sales landscape with strategies tailored to adapt and excel. Drawing inspiration from Salesforce, a",
				expandedContent: {
					title: "The Future of Selling: Mastering the New Rules of Sales in a Disruptive World",
					synopsis: "In a constantly changing sales environment, mastering new rules and trends is essential for achieving success. The <strong class='text-white/80'>Future of Selling</strong> program is designed to help you navigate the evolving sales landscape with strategies tailored to adapt and excel. Drawing inspiration from Salesforce, a company that has revolutionized sales practices with innovative techniques and technologies, this keynote provides comprehensive insights into the latest trends and techniques. Salesforce’s ability to leverage data analytics, AI, and cloud-based solutions has set a new standard for sales excellence. Dr. Jerome Joseph will guide you through the cutting-edge strategies that will equip you with the knowledge needed to stay ahead in a competitive market. This program covers everything from digital transformation to understanding consumer behavior and implementing disruptive sales technologies. By the end of this session, you'll be ready to transform your sales approach, adapt to market shifts, and achieve remarkable results. Embrace the future of selling and lead your team to new heights.",
					outcomes_list: [
						{
							content: "Understand and implement the latest trends and techniques in sales.",
						},
						{
							content: "Leverage digital transformation to enhance sales processes.",
						},
						{
							content: "Analyze and adapt to changing consumer behavior.",
						},
						{
							content: "Develop strategies to stay competitive in a disruptive market.",
						},
						{
							content: "Implement innovative technologies to drive sales success.",
						}
					],
					ideal_for: [
						{
							subject: "Sales Executives:",
							content: "Looking to stay ahead with innovative sales strategies.",
						},
						{
							subject: "Business Development Managers:",
							content: "Aiming to enhance their sales techniques and performance.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Seeking to understand and adapt to modern sales trends.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage new sales techniques to grow their business.",
						},
					]
				}
			},
		]
	},
	{
		title: "Motivation Series",
		subtitle: "Building a Brand Legacy that Lasts",
		icon: "/svg/mdi_fire.svg",
		description: "Dr. Jerome's Motivation Series inspires individuals to create meaningful brands that endure. With insights on resilience, legacy, and personal growth, this series equips leaders and professionals to leave an indelible mark, aligning brand goals with personal values.",
		audience: "Suited for leaders, entrepreneurs, and professionals focused on personal and brand growth, aiming to inspire and leave a legacy.",
		color: "#FF7C93",
		btntxt: "Build your legacy",
		faqs: [
			{
				title: "Your Brand Legacy: Creating a Brand That You Are Remembered For", 
				content: "In an era where brands come and go, establishing a legacy that endures is a mark of true success. The <strong class='text-white/80'>Your Brand Legacy</strong> program empowers you to create a lasting brand by defining and communicating your unique value. Inspired by the enduring legacy of brands like Nike, which has consistently communicated its values and vision to build a global following, this keynote provides you with the tools to ensure your",
				expandedContent: {
					title: "Your Brand Legacy: Creating a Brand That You Are Remembered For",
					synopsis: "In an era where brands come and go, establishing a legacy that endures is a mark of true success. The <strong class='text-white/80'>Your Brand Legacy</strong> program empowers you to create a lasting brand by defining and communicating your unique value. Inspired by the enduring legacy of brands like Nike, which has consistently communicated its values and vision to build a global following, this keynote provides you with the tools to ensure your brand is remembered for years to come. Nike's focus on innovation, performance, and inspiration has left an indelible mark on the world, setting a high standard for brand legacy. Dr. Jerome Joseph will guide you through the process of building a brand that truly reflects your values and vision, helping you craft a legacy that stands the test of time. This program covers the essential steps to define your brand’s unique value, communicate it effectively, and build a lasting impact. By the end of this session, you will have the strategies needed to ensure your brand remains influential and cherished.",
					outcomes_list: [
						{
							content: "Define and articulate your brand's unique value and vision.",
						},
						{
							content: "Communicate your brand values effectively to build trust and loyalty.",
						},
						{
							content: "Create a brand strategy that ensures long-term impact and relevance.",
						},
						{
							content: "Build a lasting emotional connection with your audience.",
						},
						{
							content: "Foster a legacy that reflects your brand's values and achievements.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to build a lasting brand legacy.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to ensure their brand remains relevant and impactful.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Seeking to define and communicate their unique value.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to create a lasting impact through effective brand communication.",
						},
					]
				}
				
			},
			{
				title: "Unbreakable Branding: Harnessing Your Personal Brand Power to Achieve Success", 
				content: "In an increasingly competitive landscape, your personal brand is a key asset that can set you apart and drive your career forward. TheUnbreakable Branding program empowers you to leverage the power of your personal brand, using strategies that highlight your unique strengths and qualities.",
				expandedContent: {
					title: "Unbreakable Branding: Harnessing Your Personal Brand Power to Achieve Success",
					synopsis: "In an increasingly competitive landscape, your personal brand is a key asset that can set you apart and drive your career forward. The <strong class='text-white/80'>Unbreakable Branding</strong> program empowers you to leverage the power of your personal brand, using strategies that highlight your unique strengths and qualities. Drawing inspiration from Oprah Winfrey, who has built a formidable personal brand based on authenticity, resilience, and connection, this session guides you in identifying and amplifying your personal brand. Oprah’s ability to stay true to her values while expanding her influence serves as a powerful example of how a strong personal brand can lead to unparalleled success. Dr. Jerome Joseph will provide you with practical tools and techniques to define and enhance your personal brand, positioning you for career growth and long-term success. This program is designed to help you stand out, build credibility, and create a lasting impact in your field.",
					outcomes_list: [
						{
							content: "Identify and articulate your unique strengths and qualities.",
						},
						{
							content: "Develop strategies to amplify your personal brand effectively.",
						},
						{
							content: "Build credibility and trust with your audience.",
						},
						{
							content: "Enhance your visibility and influence in your field.",
						},
						{
							content: "Position yourself for career growth and long-term success.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to build and enhance their personal brand.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to establish a strong, unique brand identity.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to leverage their personal brand for greater influence.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to apply personal branding strategies for career advancement.",
						},
					]
				}
			},
		]
	},
];
