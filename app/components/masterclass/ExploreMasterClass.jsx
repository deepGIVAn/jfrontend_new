import AnimatedBorderWrapper from "../common/AnimatedBorderWrapper";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { IconChevronDown, IconPlayerPlayFilled } from "@tabler/icons-react";
import { useLenis } from "../LenisProvider";
import { useEffect, useRef, useState } from "react";
import PopupOverlay from "../common/PopupOverlay";
import BorderWrapper from "../common/BorderWrapper";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const ExploreMasterClass = () => {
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
			const element = document.getElementById(`masterclass_${index}`);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
		}, 100);
	}

	return (
		<>
			<div className="w-full bg-dark-100 text-white relative z-[15]">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px] xl:py-[20px]">
					<div className="max-w-5xl 2xl:max-w-6xl m-auto px-4 xl:px-0">
						<SectionTitle
								text="The Brand Transformation Model"
								className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
							/>
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10" id="explore_masterclass">
							This model captures Dr. Jerome Joseph&apos;s comprehensive approach to brand success. Each keynote series builds on the other, creating a powerful journey. Together, they shape brands that don&apos;t just compete - they lead.
						</div>
					</div>

					<div className="py-[4rem] md:py-[5rem] flex items-center justify-center relative z-[18] overflow-hidden">
						<img loading="lazy" decoding="async" src="/images/key_transformation_main.png" alt="The Brand Transformation Model - Dr. Jerome Joseph" title="The Brand Transformation Model - Dr. Jerome Joseph" className="ms-[4rem]" />
						<div className="absolute top-[16%] xl:top-[20%] left-[4%] xl:left-[8%] 2xl:left-[16%]">
							<AnimatedBorderWrapper rayColor="#FF6C3B">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-sm md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(5))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Personal Branding </div>
										<div className="text-white/60 text-[8px] md:text-sm">Your Brand, Your Influence -<br/>Amplified in the Digital World</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[8%] xl:top-[15%] left-[44%] xl:left-[42%]">
							<AnimatedBorderWrapper rayColor="#83BF4F">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-10 rounded-sm md:rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(3))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Culture & Leadership<br/> Transformation</div>
										<div className="text-white/60 text-[8px] md:text-sm">Empowering Leaders & Creating<br/>Branded Cultures</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[46%] left-[1%] md:left-[8%] 2xl:left-[16%]">
							<AnimatedBorderWrapper rayColor="#FFFFFF">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-8 rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(2))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">AI & Digital</div>
										<div className="text-white/60 text-[8px] md:text-sm">Harness AI for the Future</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[72%] left-[21%] 2xl:left-[26%]">
							<AnimatedBorderWrapper rayColor="#71A3EE">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-8 rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(7))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Customer Experience </div>
										<div className="text-white/60 text-[8px] md:text-sm">Turning Ordinary into<br/>Extraordinary Experiences</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[45%] xl:top-[45%] left-[34%] xl:left-[38%] 2xl:left-[40%]">
							<AnimatedBorderWrapper rayColor="#564FFD">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-8 rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(0))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Brand Transformation</div>
										<div className="text-white/60 text-[8px] md:text-sm">Transforming Strategies into<br/>Market Success</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[34%] xl:top-[39%] left-[70%] xl:left-[68%] 2xl:left-[65%]">
							<AnimatedBorderWrapper rayColor="#F2B200">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-8 rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(2))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Sales</div>
										<div className="text-white/60 text-[8px] md:text-sm">Drive Sales with Brand<br/>Alignment</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
						<div className="absolute top-[68%] left-[61%]">
							<AnimatedBorderWrapper rayColor="#F75E5E">
								<button className="text-center bg-[radial-gradient(90.79%_92.39%_at_63.06%_110.8%,_#2C2F3D_0%,_#121319_100%)] py-2 xl:py-4 px-3 xl:px-8 rounded-2xl cursor-pointer" onClick={()=>(buttonClicked(7))}>
										<div className="font-semibold text-[10px] md:text-lg mb-1 md:mb-3">Motivation</div>
										<div className="text-white/60 text-[8px] md:text-sm">Building a Brand Legacy that <br/>Lasts</div>
								</button>
							</AnimatedBorderWrapper>
						</div>
					</div>

					<div className="max-w-3xl m-auto pb-4 px-4 xl:px-0">
						<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
							Motivation drives transformation, Brand Strategy sets direction, Leadership and Personal Branding empower teams, and Customer Experience, Sales, and AI & Digital bring the brand to life in the market.
						</div>
					</div>
				</div>
				<img loading="lazy" decoding="async" src="/images/key_ellipse.png" alt="" className="absolute right-0 top-[-10rem] z-[15]" />
			</div>
			<div className="w-full bg-dark-100 text-white relative mt-[-4rem]">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto xl:mt-[60px] pb-[40px] relative z-[25]">
					<div ref={targetRef} className="pt-[20px]">
						<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
							<SectionTitle
									text="Explore Our Masterclasses"
									className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
								/>
							<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
								Explore each series to discover how Dr. Jerome&apos;s insights can elevate your organization to new heights.
							</div>
						</div>
						
						<div className="hidden md:flex gap-6 justify-center flex-wrap relative z-20">
							{MasterClasses.map((item, index)=>(
								<button key={`masterbutton_${index}`} onClick={()=>(buttonClicked(index))} >
									<AnimatedBorderWrapper rayColor={item.color} show={index==activeButton ? true : false} gradientStrength={90}>
										<div className="bg-gradient-to-l from-[rgba(166,178,235,0.08)] to-[rgba(166,178,235,0.01)] overflow-hidden rounded-2xl py-4 px-5 h-[5rem] flex gap-3 items-center">
											<img loading="lazy" decoding="async" src={item.icon} alt={item.title} title={item.title} className="w-8" />
											<div className={`${index==activeButton ? "text-white" : "text-white/60"} text-start text-md font-semibold max-w-[11.5rem]`}>{item.title}</div>
										</div>
									</AnimatedBorderWrapper>
								</button>
							))}
						</div>
					</div>
	
					<div className="max-w-6xl 2xl:max-w-[1440px] m-auto xl:pt-[2rem] px-4 xl:px-0">
						{MasterClasses.map((item,index) => (
							<div key={`class_${index}`} className="my-4" id={`masterclass_${index}`}>
								<AnimatedBorderWrapper rayColor={item.color} speed={14}>
									<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 xl:p-8 relative overflow-hidden">
											{index == 0 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_1_rm6yeq.webp" alt="Brand Transformation Masterclass Series" title="Brand Transformation Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_1_nkwiqk.webp" alt="Brand Transformation Masterclass Series" title="Brand Transformation Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 1 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_3_sntbbf.webp" alt="AI and Digital Masterclass Series" title="AI and Digital Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_3_xcft3z.webp" alt="AI and Digital Masterclass Series" title="AI and Digital Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
												// <img src="/images/masterclass2back.png" alt="" className="absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
											)}
											{index == 2 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_8_udfirl.webp" alt="Sales Masterclass Series" title="Sales Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_8_lgmazk.webp" alt="Sales Masterclass Series" title="Sales Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 3 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_4_zptazf.webp" alt="Culture and Leadership Transformation Masterclass Series" title="Culture and Leadership Transformation Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_4_mxdjuy.webp" alt="Culture and Leadership Transformation Masterclass Series" title="Culture and Leadership Transformation Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 4 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_5_vjsvne.webp" alt="Leadership Masterclass Series" title="Leadership Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_5_dxuxrc.webp" alt="Leadership Masterclass Series" title="Leadership Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 5 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_6_s37qvx.webp" alt="Personal Branding Masterclass Series" title="Personal Branding Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_6_hs8onl.webp" alt="Personal Branding Masterclass Series" title="Personal Branding Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 6 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_7_cdojpn.webp" alt="Customer Experience Masterclass Series" title="Customer Experience Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_7_ls6gay.webp" alt="Customer Experience Masterclass Series" title="Customer Experience Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
												</>
											)}
											{index == 7 && (
												<>
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_d_2_r6qxio.webp" alt="Motivation Masterclass Series" title="Motivation Masterclass Series" className="hidden lg:block absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
													<img loading="lazy" decoding="async" src="/images/masterclasses/masterclass_m_2_cjtdzy.webp" alt="Motivation Masterclass Series" title="Motivation Masterclass Series" className="lg:hidden absolute left-0 bottom-0 z-0 w-full h-full object-cover" />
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
																<button className="font-semibold text-white cursor-pointer inline text-xs md:text-[16px]" onClick={() => openPopup(it?.expandedContent)}> know more</button>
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
																					<li key={`mc_outcome_${index}_${i}_${oIdx}`}>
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
																					<li key={`mc_ideal_${index}_${i}_${iIdx}`}>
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
																					<li key={`mc_aud_${index}_${i}_${aIdx}`}>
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
											<img loading="lazy" decoding="async" src="/images/ai-training/youtube-xB7gQ0tNQEo.jpg" alt="Dr. Jerome Joseph Showreel - Masterclass Highlights" title="Dr. Jerome Joseph Showreel - Masterclass Highlights" className="h-full w-full rounded-xl object-cover" />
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
				
				<img loading="lazy" decoding="async" src="/images/choose_left.png" alt="" className="absolute left-0 top-[-10rem] z-[20]" />
				<img loading="lazy" decoding="async" src="/images/choose_right.png" alt="" className="absolute right-0 top-0" />
			
				<div className={`${isVisible ? "hidden" : "hidden md:block"} sticky bottom-0 w-full z-50`}>
					<div className="m-auto w-fit py-6 max-w-[1260px] overflow-visible px-6 rounded-full relative">
						<div className="flex justify-center flex-wrap relative z-20 gap-4">
							{MasterClasses.map((item, index)=>(
								<div key={`masterbutton_${index}`} className="relative p-0">
									<div className="absolute left-0 top-0 w-full h-[3.9rem] z-1 rounded-2xl opacity-90 !bg-white"
										style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 68.46%)'}}
									>
									</div>
									<button  onClick={()=>(buttonClicked(index))} className="p-[0px] pb-0 mb-0" >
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

export default ExploreMasterClass;

const MasterClasses = [
	{
		title: "Brand Transformation Series",
		subtitle: "Empower Your Brand to Lead, Not Follow",
		icon: "/svg/strategic_advisory.svg",
		description: "Redefine your brand's potential with frameworks and strategies to dominate the marketplace. From emotional branding to strategic planning, these sessions are designed to build brands that stand out.",
		audience: "Brand managers, entrepreneurs, and business leaders ready to innovate and lead.",
		color: "#FFDC7C",
		btntxt: "Transform Your Brand",
		faqs: [
			{
				title: "The Brand Playbook: Game-Changing Strategies and Ideas to Win in the Marketplace",
				content: "In the dynamic world of branding, having a robust strategy is essential for standing out and achieving growth. Based on Dr. Jerome Joseph's bestselling book, “The Brand Playbook: 88 Game-Changing Strategies and Ideas to Win in the Marketplace,” this keynote provides an in-depth look at powerful strategies employed",
				expandedContent: {
					title: "The Brand Playbook: Game-Changing Strategies and Ideas to Win in the Marketplace",
					synopsis: "In the dynamic world of branding, having a robust strategy is essential for standing out and achieving growth. Based on Dr. Jerome Joseph's bestselling book, “The Brand Playbook: 88 Game-Changing Strategies and Ideas to Win in the Marketplace,” this keynote provides an in-depth look at powerful strategies employed by top brands globally. One notable example is Apple, which has masterfully utilized branding techniques to create a strong, iconic market presence and unparalleled customer loyalty. Through this program, you will learn how to implement similar strategies to enhance your brand's credibility and drive unprecedented growth. Dr. Jerome shares insights into differentiating your brand, connecting deeply with your customers, and creating memorable brand experiences. By adopting these proven techniques, your brand can achieve market dominance and lasting success. This program is designed to equip you with the knowledge and tools needed to transform your brand into a market leader. Get ready to elevate your branding game and achieve remarkable results.",
					outcomes_list: [
						{
							content: "Develop comprehensive branding strategies that set your brand apart.",
						},
						{
							content: "Enhance brand credibility and trust among your target audience.",
						},
						{
							content: "Implement customer-centric approaches to foster deep connections.",
						},
						{
							content: "Create memorable and impactful brand experiences.",
						},
						{
							content: "Drive significant growth and achieve market dominance through innovative techniques.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Seeking to drive brand success through innovative strategies.",
						},
						{
							subject: "Brand Managers:",
							content: "Looking to build a strong, differentiated market presence.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to elevate their brand and connect deeply with customers.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to stay ahead of market trends and leverage cutting-edge branding techniques.",
						},
					]
				}
			},
			{
				title: "Experience Branding: Establish Deep Audience Connection Through Our Brand Experience Framework",
				content: "Creating a deep and lasting connection with your audience is the hallmark of a successful brand. The <strong class='text-white/80'>Experience Branding</strong> session leverages the innovative <strong class='text-white/80'>MIND, HEART, TOUCH Experience Framework</strong> to help you craft powerful emotional connections that foster brand",
				expandedContent: {
					title: "Experience Branding: Establish Deep Audience Connection Through Our Brand Experience Framework",
					synopsis: "Creating a deep and lasting connection with your audience is the hallmark of a successful brand. The <strong class='text-white/80'>Experience Branding</strong> session leverages the innovative <strong class='text-white/80'>MIND, HEART, TOUCH Experience Framework</strong> to help you craft powerful emotional connections that foster brand loyalty and advocacy. Drawing inspiration from Disney, a brand renowned for its extraordinary customer experiences that leave lasting impressions, this session will guide you through the process of designing and delivering exceptional brand interactions. By tapping into the psychological (MIND), emotional (HEART), and sensory (TOUCH) dimensions of brand experiences, you'll learn to create moments that not only satisfy but also delight and engage your customers. This program equips you with the knowledge to transform ordinary interactions into extraordinary experiences, ensuring your brand remains memorable and beloved. Elevate your brand's impact and build a loyal customer base that champions your brand with every interaction.",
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
							content: "Aiming to create stronger emotional connections with customers.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to deliver memorable brand experiences that build loyalty.",
						},
						{
							subject: "Business Leaders:",
							content: "Focused on elevating their brand’s impact and fostering advocacy.",
						},
					]
				}
			},
			{
				title: "Once Upon A Brand: The Power of Brand Storytelling",
				content: "Unlock the magic of storytelling with the <strong class='text-white/80'>Once Upon A Brand</strong> program. Storytelling is a powerful tool that can transform your brand's narrative and create deep emotional connections with your audience. This session delves into the art of brand storytelling, equipping you with",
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
				title: "Design Thinking for Brands",
				content: "Unlock the potential of design thinking to innovate and transform your brand strategies. The <strong class='text-white/80'>Design Thinking for Brands</strong> program empowers you to leverage the principles of design thinking to create user-centric solutions and drive brand success. Taking inspiration from companies like IBM, which",
				expandedContent: {
					title: "Design Thinking for Brands",
					synopsis: "Unlock the potential of design thinking to innovate and transform your brand strategies. The <strong class='text-white/80'>Design Thinking for Brands</strong> program empowers you to leverage the principles of design thinking to create user-centric solutions and drive brand success. Taking inspiration from companies like IBM, which has successfully integrated design thinking into its culture to foster innovation and customer satisfaction, this keynote provides practical insights into applying design thinking to branding. IBM's approach to design thinking has led to groundbreaking solutions and enhanced customer experiences, setting a benchmark for others to follow. Dr. Jerome Joseph will guide you through the five stages of design thinking—empathize, define, ideate, prototype, and test—providing the tools to apply these stages to your brand strategies. By embracing design thinking, you can foster a culture of innovation, better understand your customers' needs, and create impactful solutions that resonate with your audience. This program is designed to help you navigate the complexities of modern branding and achieve remarkable results.",
					outcomes_list: [
						{
							content: "Understand and apply the principles of design thinking to branding.",
						},
						{
							content: "Foster a culture of innovation within your organization.",
						},
						{
							content: "Create user-centric solutions that enhance customer experiences.",
						},
						{
							content: "Develop effective prototypes and test innovative ideas.",
						},
						{
							content: "Drive brand success through continuous iteration and improvement.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to integrate design thinking into their branding efforts.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to create user-centric solutions and innovative campaigns.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to foster a culture of innovation and customer satisfaction.",
						},
						{
							subject: "Product Managers:",
							content: "Wanting to apply design thinking principles to product development and branding.",
						},
					]
				}
			},
			{
				title: "Digital Branding Masterclass",
				content: "In today's fast-paced digital world, mastering digital branding is essential for standing out and engaging with your audience effectively. The <strong class='text-white/80'>Digital Branding Masterclass</strong> program provides you with advanced strategies and insights to elevate your brand's online presence and create a lasting impact.",
				expandedContent: {
					title: "Digital Branding Masterclass",
					synopsis: "In today's fast-paced digital world, mastering digital branding is essential for standing out and engaging with your audience effectively. The <strong class='text-white/80'>Digital Branding Masterclass</strong> program provides you with advanced strategies and insights to elevate your brand's online presence and create a lasting impact. Inspired by the successful digital branding techniques of companies like Starbucks, which has excelled in creating a cohesive and immersive online experience, this masterclass offers a deep dive into the nuances of digital branding. Starbucks' ability to connect with customers through personalized digital content and innovative campaigns serves as a benchmark for effective digital branding. Dr. Jerome Joseph will guide you through the core principles of digital branding, from creating a strong online identity to leveraging social media and digital platforms. By the end of this masterclass, you'll be equipped with the tools and techniques to enhance your brand's visibility, engage your audience, and drive significant growth in the digital space.",
					outcomes_list: [
						{
							content: "Develop a strong and cohesive digital brand identity.",
						},
						{
							content: "Leverage social media and digital platforms for maximum engagement.",
						},
						{
							content: "Create personalized digital content that resonates with your audience.",
						},
						{
							content: "Implement innovative digital branding strategies and campaigns.",
						},
						{
							content: "Enhance your brand's online presence and drive growth.",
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
							content: "Wanting to build a robust online brand presence.",
						},
					]
				}
			},
			{
				title: "Strategic Planning Blueprint: Planning for Market Domination",
				content: "In an increasingly competitive business environment, having a robust strategic plan is essential for achieving market domination. The <strong class='text-white/80'>Strategic Planning Blueprint</strong> program equips you with the tools and insights needed to craft a comprehensive plan that drives your business to the forefront",
				expandedContent: {
					title: "Strategic Planning Blueprint: Planning for Market Domination",
					synopsis: "In an increasingly competitive business environment, having a robust strategic plan is essential for achieving market domination. The <strong class='text-white/80'>Strategic Planning Blueprint</strong> program equips you with the tools and insights needed to craft a comprehensive plan that drives your business to the forefront of your industry. Drawing inspiration from market leaders like Amazon, which has successfully executed strategic plans to dominate various sectors, this program offers practical strategies to plan for long-term success. Amazon’s meticulous approach to strategic planning, innovation, and market analysis has set a benchmark for achieving market leadership. Dr. Jerome Joseph will guide you through the critical steps of strategic planning, from market analysis to implementation and evaluation. By embracing these strategies, you can ensure your business is well-positioned to dominate the market. This program covers essential elements of strategic planning, helping you build a blueprint that ensures sustained growth and competitive advantage.",
					outcomes_list: [
						{
							content: "Develop a comprehensive strategic planning process.",
						},
						{
							content: "Conduct thorough market analysis to identify opportunities and threats.",
						},
						{
							content: "Create actionable plans that align with your business objectives.",
						},
						{
							content: "Implement strategies effectively and monitor progress.",
						},
						{
							content: "Achieve market domination through continuous evaluation and adaptation.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to craft a strategic plan for market leadership.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to position their business for long-term success.",
						},
						{
							subject: "Strategic Planners:",
							content: "Seeking to enhance their planning skills and strategies.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to align marketing efforts with strategic goals.",
						},
					]
				}
			},
			{
				title: "Branding 5.0: New Conversations, New Technologies, New Experiences",
				content: "As the branding landscape evolves, staying ahead requires embracing new conversations, cutting-edge technologies, and immersive experiences. The <strong class='text-white/80'>Branding 5.0 </strong> program explores the future of branding, helping you navigate this dynamic environment to create a brand that resonates deeply in the modern market.",
				expandedContent: {
					title: "Branding 5.0: New Conversations, New Technologies, New Experiences",
					synopsis: "As the branding landscape evolves, staying ahead requires embracing new conversations, cutting-edge technologies, and immersive experiences. The <strong class='text-white/80'>Branding 5.0</strong> program explores the future of branding, helping you navigate this dynamic environment to create a brand that resonates deeply in the modern market. Inspired by the forward-thinking strategies of brands like Red Bull, which has pioneered immersive experiences and engaging content to build a loyal following, this session offers insights into leveraging the latest trends and technologies. Red Bull's use of extreme sports, social media engagement, and innovative storytelling exemplifies the potential of Branding 5.0 to create meaningful connections with audiences. Dr. Jerome Joseph will guide you through the practical steps to integrate new technologies, foster innovative conversations, and design immersive experiences that captivate your audience. By embracing these elements, you can ensure your brand remains relevant, engaging, and impactful. Get ready to explore the cutting-edge of branding and lead your brand into the future with Branding 5.0.",
					outcomes_list: [
						{
							content: "Leverage new technologies to enhance brand visibility and engagement.",
						},
						{
							content: "Foster innovative conversations that resonate with your audience.",
						},
						{
							content: "Design immersive brand experiences that captivate and engage.",
						},
						{
							content: "Utilize the latest trends to stay ahead of the competition.",
						},
						{
							content: "Create a brand that resonates deeply in the modern market.",
						},
					],
					ideal_for: [
						{
							subject: "Brand Managers:",
							content: "Looking to future-proof their branding strategies.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to leverage new technologies and innovative techniques.",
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
		]
	},
	{
		title: "AI & Digital Series",
		subtitle: "Master AI to Future-Proof Your Success",
		icon: "/svg/ri_speak-ai-fill.svg",
		description: "Navigate the cutting edge of AI and digital transformation. Learn how to leverage AI tools to revolutionize branding, marketing, sales, and productivity while staying ahead in an ever-changing digital landscape.",
		audience: "Marketing professionals, sales leaders, and digital strategists looking to stay ahead of the curve.",
		color: "#564FFD",
		btntxt: "Stay Future Ready",
		faqs: [
			{
				title: "AI-Driven Branding: Leveraging AI to Drive Your Brand", 
				content: "In the ever-evolving landscape of branding, integrating AI offers unparalleled opportunities to create smarter, more effective connections with your audience. The AI-Driven Branding program is designed to show you how AI can revolutionize your branding strategies, ensuring that your brand stays ahead in a competitive market.",
				expandedContent: {
					title: "AI-Driven Branding: Leveraging AI to Drive Your Brand",
					synopsis: "In the ever-evolving landscape of branding, integrating AI offers unparalleled opportunities to create smarter, more effective connections with your audience. The <strong class='text-white/80'> AI-Driven Branding </strong> program is designed to show you how AI can revolutionize your branding strategies, ensuring that your brand stays ahead in a competitive market. Inspired by the successful strategies of brands like Spotify, which uses AI to personalize user experiences and deliver tailored recommendations, this keynote provides you with the tools to leverage AI for your brand. Spotify's ability to use AI for analyzing user data and enhancing engagement has set a high standard in the industry. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, personalize brand experiences, and optimize performance using AI analytics. By embracing AI, your brand can achieve greater efficiency, deeper customer connections, and a competitive edge. This program is tailored to help you harness the transformative power of AI and drive your brand toward unprecedented growth and success.",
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
				title: "AI-Driven Personal Branding: Empowering Individual Impact", 
				content: "In today's competitive digital landscape, leveraging AI for personal branding can set you apart and significantly enhance your individual impact. The <strong class='text-white/80'>AI-Driven Personal Branding</strong> program empowers you to use AI tools to amplify your personal brand and create meaningful connections",
				expandedContent: {
					title: "AI-Driven Personal Branding: Empowering Individual Impact",
					synopsis: "In today's competitive digital landscape, leveraging AI for personal branding can set you apart and significantly enhance your individual impact. The <strong class='text-white/80'>AI-Driven Personal Branding</strong> program empowers you to use AI tools to amplify your personal brand and create meaningful connections with your audience. Inspired by thought leaders like Neil Patel, who effectively uses AI to analyze trends, tailor content, and optimize online presence, this keynote provides a roadmap for integrating AI into your personal branding strategy. Neil Patel’s use of data-driven insights to grow his personal brand demonstrates the transformative power of AI. Dr. Jerome Joseph will guide you through the practical steps to utilize AI tools, optimize your digital presence, and create personalized experiences that resonate with your audience. By embracing AI, you can achieve greater efficiency, deeper connections, and a competitive edge in your field. This program is designed to help you harness the power of AI to drive your personal brand and make a lasting impact.",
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
			{
				title: "AI-Driven Marketing: Strategies for Market Domination", 
				content: "In the digital age, integrating AI into your marketing strategy can propel your business to new heights and secure market dominance. The <strong class='text-white/80'>AI-Driven Marketing: Strategies for Market Domination</strong> program equips you with the tools and insights to harness the power of AI for exceptional marketing",
				expandedContent: {
					title: "AI-Driven Marketing: Strategies for Market Domination",
					synopsis: "In the digital age, integrating AI into your marketing strategy can propel your business to new heights and secure market dominance. The <strong class='text-white/80'>AI-Driven Marketing: Strategies for Market Domination</strong> program equips you with the tools and insights to harness the power of AI for exceptional marketing outcomes. Inspired by the success of companies like Amazon, which uses AI to analyze customer data, predict trends, and personalize marketing efforts, this session provides a comprehensive guide to leveraging AI in marketing. Amazon’s strategic use of AI has set a high standard for data-driven marketing excellence. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, optimize marketing campaigns, and enhance customer engagement. By embracing AI, your business can achieve greater efficiency, deeper customer insights, and a competitive edge. This program is tailored to help you dominate the market with cutting-edge AI-driven marketing strategies.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance your marketing strategies.",
						},
						{
							content: "Analyze customer data and predict market trends with AI.",
						},
						{
							content: "Personalize marketing campaigns using AI-driven insights.",
						},
						{
							content: "Optimize marketing efforts for greater efficiency and effectiveness.",
						},
						{
							content: "Achieve market domination through data-driven AI marketing techniques.",
						},
					],
					ideal_for: [
						{
							subject: "Marketing Professionals:",
							content: "Looking to enhance their strategies with AI.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to leverage AI for personalized marketing campaigns.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking competitive advantages through AI-driven marketing.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to utilize AI to dominate their market.",
						},
					]
				}
			},
			{
				title: "AI-Driven Sales: Transforming Sales Strategies with AI", 
				content: "In the competitive world of sales, leveraging AI can significantly transform your approach and drive exceptional results. The <strong class='text-white/80'>AI-Driven Sales</strong> program demonstrates how AI can enhance every stage of the sales process, from customer targeting to engagement and conversion rates.",
				expandedContent: {
					title: "AI-Driven Sales: Transforming Sales Strategies with AI",
					synopsis: "In the competitive world of sales, leveraging AI can significantly transform your approach and drive exceptional results. The <strong class='text-white/80'>AI-Driven Sales</strong> program demonstrates how AI can enhance every stage of the sales process, from customer targeting to engagement and conversion rates. Inspired by the success of Salesforce, which has integrated AI to optimize its sales strategies and improve customer interactions, this session provides a comprehensive guide to utilizing AI in sales. Salesforce’s use of AI-driven insights and automation has set a benchmark for effective sales strategies, allowing for more precise targeting, personalized engagement, and higher conversion rates. Dr. Jerome Joseph will guide you through practical steps to implement AI tools, ensuring your sales team operates at peak efficiency. By embracing AI, you can gain a competitive edge, improve sales performance, and achieve remarkable outcomes. This program is designed to equip you with the knowledge and skills needed to harness AI, transforming your sales approach for better results.",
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
				title: "AI Driven Content Marketing: Create Content That Resonates", 
				content: "In the digital age, creating content that truly resonates with your audience is crucial for successful marketing. The <strong class='text-white/80'>AI-Driven Content Marketing</strong> program shows you how to leverage AI to craft compelling content that engages and converts. Inspired by the innovative",
				expandedContent: {
					title: "AI Driven Content Marketing: Create Content That Resonates",
					synopsis: "In the digital age, creating content that truly resonates with your audience is crucial for successful marketing. The <strong class='text-white/80'>AI-Driven Content Marketing</strong> program shows you how to leverage AI to craft compelling content that engages and converts. Inspired by the innovative strategies of HubSpot, which uses AI to analyze customer behavior and optimize content, this session provides a roadmap for integrating AI into your content marketing efforts. HubSpot's ability to harness AI for creating personalized and impactful content has set a benchmark in the industry. Dr. Jerome Joseph will guide you through practical steps to use AI tools for content creation, targeting, and performance analysis. By embracing AI, you can enhance the relevance and effectiveness of your content, ensuring it resonates with your audience. This program is designed to help you create content that stands out, engages your audience, and drives significant results.",
					outcomes_list: [
						{
							content: "Utilize AI tools for creating personalized and engaging content.",
						},
						{
							content: "Analyze customer behavior to optimize content strategies.",
						},
						{
							content: "Enhance content targeting with AI-driven insights.",
						},
						{
							content: "Measure and improve content performance using AI analytics.",
						},
						{
							content: "Create content that resonates deeply with your audience.",
						},
					],
					ideal_for: [
						{
							subject: "Content Marketers:",
							content: "Looking to enhance their strategies with AI.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Aiming to create more impactful content.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to leverage AI for better content marketing outcomes.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to build a robust online brand presence.",
						},
					]
				}
			},
			{
				title: "Digital Branding: Crafting Your Brand's Digital Future", 
				content: "In the fast-paced digital landscape, crafting a strong digital brand is essential for standing out and engaging effectively with your audience. The <strong class='text-white/80'> Digital Branding: Crafting Your Brand's Digital Future </strong> program provides advanced strategies and insights to elevate your brand's online",
				expandedContent: {
					title: "Digital Branding: Crafting Your Brand's Digital Future",
					synopsis: "In the fast-paced digital landscape, crafting a strong digital brand is essential for standing out and engaging effectively with your audience. The <strong class='text-white/80'> Digital Branding: Crafting Your Brand's Digital Future </strong> program provides advanced strategies and insights to elevate your brand's online presence and create a lasting impact. Inspired by the successful digital branding techniques of companies like Starbucks, which has excelled in creating a cohesive and immersive online experience, this program offers a deep dive into the nuances of digital branding. Starbucks' ability to connect with customers through personalized digital content and innovative campaigns serves as a benchmark for effective digital branding. Dr. Jerome Joseph will guide you through the core principles of digital branding, from creating a strong online identity to leveraging social media and digital platforms. By the end of this session, you'll be equipped with the tools and techniques to enhance your brand's visibility, engage your audience, and drive significant growth in the digital space.",
					outcomes_list: [
						{
							content: "Develop a strong and cohesive digital brand identity.",
						},
						{
							content: "Leverage social media and digital platforms for maximum engagement.",
						},
						{
							content: "Create personalized digital content that resonates with your audience.",
						},
						{
							content: "Implement innovative digital branding strategies and campaigns.",
						},
						{
							content: "Enhance your brand's online presence and drive growth.",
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
							content: "Wanting to build a robust online brand presence.",
						},
					]
				}
			},
			{
				title: "The Future of AI Selling: Combining AI and Human Insight", 
				content: "In the evolving landscape of sales, combining AI with human insight is the key to unlocking new levels of performance and customer engagement. The <strong class='text-white/80'> Future of AI Selling </strong> program explores the synergy between AI technology and human expertise, offering innovative strategies to enhance your sales",
				expandedContent: {
					title: "The Future of AI Selling: Combining AI and Human Insight",
					synopsis: "In the evolving landscape of sales, combining AI with human insight is the key to unlocking new levels of performance and customer engagement. The <strong class='text-white/80'> Future of AI Selling </strong> program explores the synergy between AI technology and human expertise, offering innovative strategies to enhance your sales process. Drawing inspiration from forward-thinking companies like Salesforce, which has seamlessly integrated AI to empower its sales teams, this session provides a roadmap for leveraging AI while maintaining the human touch. Salesforce’s use of AI-driven insights and automation has revolutionized how sales teams operate, allowing for more precise targeting, personalized engagement, and higher conversion rates. Dr. Jerome Joseph will guide you through the practical steps to implement AI tools and combine them with human insights to maximize sales effectiveness. By embracing this hybrid approach, you can enhance decision-making, improve customer relationships, and achieve exceptional sales results. This program is designed to help you navigate the future of sales, where AI and human insight work hand in hand to drive success.",
					outcomes_list: [
						{
							content: "Integrate AI tools with human expertise to enhance sales strategies.",
						},
						{
							content: "Utilize AI-driven insights for precise customer targeting and engagement.",
						},
						{
							content: "Personalize sales interactions using a combination of AI and human insight.",
						},
						{
							content: "Improve decision-making and sales performance with AI analytics.",
						},
						{
							content: "Foster stronger customer relationships through a hybrid sales approach.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Professionals:",
							content: "Looking to leverage AI for better sales outcomes.",
						},
						{
							subject: "Sales Managers:",
							content: "Aiming to optimize their team's performance with AI and human insight.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to integrate AI into their sales strategy for competitive advantage.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Interested in using AI to enhance sales and customer interactions.",
						},
					]
				}
			},
			{
				title: "AI and the Future of Work: Driving Productivity and Innovation", 
				content: "As we navigate the digital age, the integration of AI into the workplace is transforming how we approach productivity and innovation. The <strong class='text-white/80'> AI and the Future of Work </strong> program explores how AI technologies can drive significant improvements in efficiency, creativity, and overall performance.",
				expandedContent: {
					title: "AI and the Future of Work: Driving Productivity and Innovation",
					synopsis: "As we navigate the digital age, the integration of AI into the workplace is transforming how we approach productivity and innovation. The <strong class='text-white/80'> AI and the Future of Work </strong> program explores how AI technologies can drive significant improvements in efficiency, creativity, and overall performance. Inspired by companies like Microsoft, which has been at the forefront of incorporating AI to streamline processes and foster innovation, this keynote provides practical insights into leveraging AI to enhance the future of work. Microsoft's use of AI-powered tools and solutions has set a high standard for improving workplace productivity and innovation. Dr. Jerome Joseph will guide you through the practical steps to implement AI tools, optimize workflows, and foster a culture of continuous improvement. By embracing AI, your organization can achieve greater efficiency, spark innovation, and stay competitive in a rapidly evolving landscape. This program is designed to help you understand and harness the power of AI to transform the future of work.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance workplace productivity.",
						},
						{
							content: "Foster a culture of innovation through AI-driven insights.",
						},
						{
							content: "Optimize workflows and processes with AI technologies.",
						},
						{
							content: "Drive creativity and efficiency using AI-powered solutions.",
						},
						{
							content: "Stay competitive by embracing AI in the workplace.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to integrate AI to enhance productivity and innovation.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to foster a culture of continuous improvement and innovation.",
						},
						{
							subject: "IT Managers:",
							content: "Seeking to implement AI tools to optimize workflows.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Wanting to leverage AI for competitive advantage and growth.",
						},
					]
				}
			},
		]
	},
	{
		title: "Sales Series",
		subtitle: "Sell with Impact, Influence, and Trust",
		icon: "/svg/sales_icon.svg",
		description: "Combine cutting-edge sales strategies with brand alignment to drive revenue and build lasting customer relationships. These sessions focus on consultative selling, social selling, and AI-driven sales success.",
		audience: "Sales teams, business development leaders, and entrepreneurs ready to elevate their sales game.",
		color: "#71A3EE",
		btntxt: "Drive Sales Like Never Before",
		faqs: [
			{
				title: "Sell the Brand: A Consultative Approach to Sales Success", 
				content: "In today's competitive market, adopting a consultative sales approach can significantly enhance your ability to sell your brand effectively. The <strong class='text-white/80'> Sell the Brand: A Consultative Approach to Sales Success </strong> program is designed to help you develop a deep understanding of your",
				expandedContent: {
					title: "Sell the Brand: A Consultative Approach to Sales Success",
					synopsis: "In today's competitive market, adopting a consultative sales approach can significantly enhance your ability to sell your brand effectively. The <strong class='text-white/80'> Sell the Brand: A Consultative Approach to Sales Success </strong> program is designed to help you develop a deep understanding of your clients’ needs and position your brand as the solution. Drawing inspiration from companies like IBM, which has successfully used consultative selling to build strong customer relationships and drive sales, this keynote provides practical strategies to master consultative sales techniques. IBM’s focus on understanding customer challenges and providing tailored solutions has set a benchmark for effective consultative selling. Dr. Jerome Joseph will guide you through the essential steps to adopt a consultative approach, enhance client relationships, and achieve sales success. This program covers key elements of consultative selling, from active listening and needs assessment to personalized solutions and value communication. By the end of this session, you will have the tools to sell your brand with confidence and drive meaningful results.",
					outcomes_list: [
						{
							content: "Master the principles of consultative selling.",
						},
						{
							content: "Develop deep understanding of clients’ needs and challenges.",
						},
						{
							content: "Provide personalized solutions that align with client needs.",
						},
						{
							content: "Enhance client relationships through active listening and empathy.",
						},
						{
							content: "Communicate the value of your brand effectively to drive sales success.",
						},
					],
					ideal_for: [
						{
							subject: "Sales Professionals:",
							content: "Looking to adopt a consultative approach to enhance sales effectiveness.",
						},
						{
							subject: "Sales Managers:",
							content: "Aiming to train their teams in consultative selling techniques.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to build strong customer relationships and drive sales.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Interested in integrating consultative sales strategies into their efforts.",
						},
					]
				}
			},
			{
				title: "LinkedIn Mastery & Prospecting: Leverage Digital Channels for Growth", 
				content: "In today's digital age, mastering LinkedIn and effectively prospecting through digital channels can significantly enhance your professional growth and business development. The LinkedIn Mastery & Prospecting: Leverage Digital Channels for Growth program provides",
				expandedContent: {
					title: "LinkedIn Mastery & Prospecting: Leverage Digital Channels for Growth",
					synopsis: "In today's digital age, mastering LinkedIn and effectively prospecting through digital channels can significantly enhance your professional growth and business development. The <strong class='text-white/80'> LinkedIn Mastery & Prospecting: Leverage Digital Channels for Growth </strong> program provides you with the tools and strategies to maximize LinkedIn's potential, expand your network, and drive business success. Inspired by LinkedIn experts like Viveka von Rosen, who has built a powerful presence and uses LinkedIn to generate leads and build relationships, this keynote offers practical insights to harness the power of LinkedIn for growth. Viveka von Rosen’s expertise in LinkedIn marketing and prospecting showcases the platform's potential for professional development and business opportunities. Dr. Jerome Joseph will guide you through the steps to optimize your LinkedIn profile, build a robust network, and develop effective prospecting strategies. By the end of this session, you will have the skills to leverage LinkedIn and digital channels, driving growth and achieving your business goals.",
					outcomes_list: [
						{
							content: "Optimize your LinkedIn profile for maximum impact.",
						},
						{
							content: "Build a robust and relevant professional network.",
						},
						{
							content: "Develop effective LinkedIn prospecting strategies.",
						},
						{
							content: "Leverage LinkedIn to generate leads and build relationships.",
						},
						{
							content: "Use digital channels to enhance your professional growth and business development.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to enhance their LinkedIn presence and network.",
						},
						{
							subject: "Sales Professionals:",
							content: "Aiming to leverage LinkedIn for prospecting and lead generation.",
						},
						{
							subject: "Business Leaders:",
							content: "Seeking to build strong professional relationships and drive growth.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Interested in using LinkedIn as a powerful marketing tool.",
						},
					]
				}
			},
			{
				title: "Powerful Negotiations: Driving Win-Win Outcomes", 
				content: "In the realm of business, effective negotiation is crucial for achieving successful and mutually beneficial outcomes. The <strong class='text-white/80'> Powerful Negotiations: Driving Win-Win Outcomes </strong> program provides you with the skills and strategies to negotiate with confidence, ensuring",
				expandedContent: {
					title: "Powerful Negotiations: Driving Win-Win Outcomes",
					synopsis: "In the realm of business, effective negotiation is crucial for achieving successful and mutually beneficial outcomes. The <strong class='text-white/80'> Powerful Negotiations: Driving Win-Win Outcomes </strong> program provides you with the skills and strategies to negotiate with confidence, ensuring that both parties leave the table feeling satisfied. Inspired by negotiation experts like Chris Voss, who advocates for empathetic and collaborative negotiation techniques, this keynote offers practical insights to enhance your negotiation abilities. Chris Voss's experience as a former FBI hostage negotiator showcases the power of understanding and leveraging human behavior to drive win-win outcomes. Dr. Jerome Joseph will guide you through the essential components of successful negotiations, from preparation and strategy to communication and closing deals. By mastering these techniques, you can achieve favorable agreements and build strong, long-lasting relationships. This program is designed to help you navigate complex negotiations and drive positive results for all parties involved.",
					outcomes_list: [
						{
							content: "Develop effective negotiation strategies for win-win outcomes.",
						},
						{
							content: "Enhance communication skills to build rapport and understanding.",
						},
						{
							content: "Utilize empathy and active listening to understand the other party's perspective.",
						},
						{
							content: "Prepare and plan strategically for successful negotiations.",
						},
						{
							content: "Close deals with confidence and ensure mutual satisfaction.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to enhance their negotiation skills for better business outcomes.",
						},
						{
							subject: "Sales Professionals:",
							content: "Aiming to close deals that benefit both parties.",
						},
						{
							subject: "HR Professionals:",
							content: "Seeking to negotiate effectively within their organization.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams and foster brand advocacy.",
						},
					]
				}
			},
			{
				title: "Sales Mastery Playbook – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI.", 
				content: "<strong class='text-white/80'>Sales Mastery Playbook™ – The Ultimate System to Build Your Brand, Win Clients & Close Deals in the Age of AI</strong> is a game-changing program designed for the modern sales professional. In today’s fast-changing, AI-driven world, traditional sales methods are no longer enough.",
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
							subject: "Sales Professionals:",
							content: "Seeking to adopt a consultative, customer-centric selling approach to win more deals.",
						},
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
		]
	},
	{
		title: "Culture Transformation Series",
		subtitle: "Build a Brand-Driven Culture That Thrives",
		icon: "/svg/wpf_books.svg",
		description: "Create a culture that embodies your brand values. Empower your employees to become brand champions and align leadership strategies with organizational goals.",
		audience: "HR leaders, senior executives, and organizational culture drivers.",
		color: "#FFFFFF",
		btntxt: "Transform Your Culture",
		faqs: [
			{
				title: "Internal Branding: Growing Your Brand From Within", 
				content: "Building a strong brand starts from within, with your employees as the most important brand ambassadors. The <strong class='text-white/80'> Internal Branding </strong> program emphasizes the importance of cultivating a powerful internal culture that aligns with your brand values. Drawing inspiration from Zappos, a company",
				expandedContent: {
					title: "Internal Branding: Growing Your Brand From Within",
					synopsis: "Building a strong brand starts from within, with your employees as the most important brand ambassadors. The <strong class='text-white/80'> Internal Branding </strong> program emphasizes the importance of cultivating a powerful internal culture that aligns with your brand values. Drawing inspiration from Zappos, a company renowned for its exceptional corporate culture and employee engagement, this keynote provides practical strategies to grow your brand from the inside out. Zappos' focus on creating a positive work environment and fostering a sense of ownership among employees has led to a highly engaged and loyal workforce that truly embodies the brand's values. Dr. Jerome Joseph will guide you through the process of developing an internal branding strategy that motivates and empowers your team, ensuring that every employee is an enthusiastic advocate for your brand. This program covers essential steps to align your internal culture with your brand vision, enhance employee engagement, and create a strong, cohesive brand identity. By the end of this session, you'll have the tools to build a brand that resonates deeply with both employees and customers.",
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
				title: "The Brand Champion Mindset: Inspiring Employees to Live the Brand", 
				content: "Creating a brand that employees genuinely believe in and advocate for is essential for long-term success. The <strong class='text-white/80'> Brand Champion Mindset </strong> program focuses on inspiring your employees to live and breathe your brand, turning them into passionate advocates. Drawing inspiration from Southwest",
				expandedContent: {
					title: "The Brand Champion Mindset: Inspiring Employees to Live the Brand",
					synopsis: "Creating a brand that employees genuinely believe in and advocate for is essential for long-term success. The <strong class='text-white/80'> Brand Champion Mindset </strong> program focuses on inspiring your employees to live and breathe your brand, turning them into passionate advocates. Drawing inspiration from Southwest Airlines, a company known for its outstanding employee engagement and brand loyalty, this keynote provides practical strategies to foster a brand champion mindset within your team. Southwest Airlines’ emphasis on a positive company culture and employee empowerment has resulted in a workforce that genuinely loves and promotes the brand. Dr. Jerome Joseph will guide you through the process of instilling a brand champion mindset, enhancing employee motivation, and creating a strong, unified brand identity. This program covers essential steps to align your team's values with your brand, encourage brand advocacy, and build a cohesive internal culture. By the end of this session, you will have the tools to inspire your employees to live and breathe your brand, ensuring its success and longevity.",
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
				title: "Creating a Service-Driven Culture", 
				content: "A service-driven culture places a strong emphasis on customer satisfaction and empowers employees to deliver exceptional service. The <strong class='text-white/80'> Creating a Service-Driven Culture </strong> program is designed to help organizations cultivate a culture where service excellence is a core value.",
				expandedContent: {
					title: "Creating a Service-Driven Culture",
					synopsis: "A service-driven culture places a strong emphasis on customer satisfaction and empowers employees to deliver exceptional service. The <strong class='text-white/80'> Creating a Service-Driven Culture </strong> program is designed to help organizations cultivate a culture where service excellence is a core value. Drawing inspiration from companies like Ritz-Carlton, which is renowned for its impeccable service standards and employee empowerment, this keynote provides practical strategies to build a service-oriented culture. Ritz-Carlton's commitment to providing personalized, high-quality service has set a benchmark in the hospitality industry. Dr. Jerome Joseph will guide you through the steps to create a service-driven culture that motivates and empowers employees to prioritize customer satisfaction. This program covers essential elements of service excellence, employee engagement, and continuous improvement. By the end of this session, you will have the tools to build a culture that consistently delivers outstanding service and exceeds customer expectations.",
					outcomes_list: [
						{
							content: "Understand the principles of a service-driven culture.",
						},
						{
							content: "Develop strategies to prioritize customer satisfaction.",
						},
						{
							content: "Empower employees to deliver exceptional service.",
						},
						{
							content: "Foster a culture of continuous improvement and excellence.",
						},
						{
							content: "Build strong, lasting relationships with customers through outstanding service.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to build a service-oriented culture.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to enhance employee engagement and service quality.",
						},
						{
							subject: "Customer Service Managers:",
							content: "Seeking to prioritize customer satisfaction and service excellence.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams to deliver outstanding service.",
						},
					]
				}
			},
			{
				title: "Live the Brand: Embodying Brand Values in Every Action", 
				content: "In today's competitive business landscape, it's essential that your brand is consistently represented in every aspect of your organization. The <strong class='text-white/80'> Live the Brand </strong> program focuses on ensuring that your employees and stakeholders embody your brand values in their daily actions and decisions.",
				expandedContent: {
					title: "Live the Brand: Embodying Brand Values in Every Action",
					synopsis: "In today's competitive business landscape, it's essential that your brand is consistently represented in every aspect of your organization. The <strong class='text-white/80'> Live the Brand </strong> program focuses on ensuring that your employees and stakeholders embody your brand values in their daily actions and decisions. Drawing inspiration from companies like Apple, which has successfully ingrained its brand values of innovation and design excellence into every level of the organization, this keynote provides practical strategies to help your team live the brand. Apple's leaders and employees consistently demonstrate the company's commitment to quality and innovation, creating a strong and cohesive brand identity. Dr. Jerome Joseph will guide you through the steps to align your team's actions with your brand values, create a culture of brand advocacy, and ensure that every interaction reflects your brand's essence. By the end of this session, you will have the tools to embed your brand values into the core of your organization, fostering a unified and impactful brand presence.",
					outcomes_list: [
						{
							content: "Align team actions with brand values.",
						},
						{
							content: "Foster a culture of brand advocacy and commitment.",
						},
						{
							content: "Ensure consistent representation of your brand in all interactions.",
						},
						{
							content: "Build a strong and cohesive brand identity.",
						},
						{
							content: "Enhance customer and stakeholder trust through authenticity.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to ensure their team embodies the brand values.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to create a cohesive and consistent brand identity.",
						},
						{
							subject: "HR Professionals:",
							content: "Seeking to align organizational culture with brand values.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to foster a culture of brand advocacy and commitment.",
						},
					]
				}
			},
			{
				title: "Manage-On-Brand: Driving Culture and Strategy Alignment", 
				content: "Aligning your organizational culture with your strategic objectives is crucial for driving sustained success. The <strong class='text-white/80'> Manage-On-Brand </strong> program focuses on creating a cohesive alignment between your brand's culture and strategic goals, ensuring that your team operates in harmony",
				expandedContent: {
					title: "Manage-On-Brand: Driving Culture and Strategy Alignment",
					synopsis: "Aligning your organizational culture with your strategic objectives is crucial for driving sustained success. The <strong class='text-white/80'> Manage-On-Brand </strong> program focuses on creating a cohesive alignment between your brand's culture and strategic goals, ensuring that your team operates in harmony with your brand's vision. Drawing inspiration from companies like Google, which has successfully integrated its innovative culture with its strategic initiatives, this keynote provides practical strategies to achieve seamless alignment. Google's emphasis on fostering a culture of creativity and collaboration has enabled it to consistently innovate and achieve its strategic goals. Dr. Jerome Joseph will guide you through the process of aligning your organizational culture with your strategic objectives, enhancing team motivation, and driving impactful results. This program covers essential steps to integrate culture and strategy, ensuring that every member of your team is working towards a common goal. By the end of this session, you will have the tools to create a strong alignment between your culture and strategy, driving sustained success and growth.",
					outcomes_list: [
						{
							content: "Align organizational culture with strategic objectives.",
						},
						{
							content: "Foster a culture of creativity and collaboration.",
						},
						{
							content: "Enhance team motivation and engagement.",
						},
						{
							content: "Integrate culture and strategy for seamless alignment.",
						},
						{
							content: "Drive sustained success and growth through cohesive alignment.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to align their culture with strategic goals.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to foster a culture of engagement and collaboration.",
						},
						{
							subject: "Brand Managers:",
							content: "Seeking to ensure their brand's vision is reflected in organizational culture.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams and foster brand advocacy.",
						},
					]
				}
			},
		]
	},
	{
		title: "Leadership Transformation Series",
		subtitle: "Lead with Purpose, Vision, and Emotional Intelligence",
		icon: "/svg/lsicon_microphone-filled.svg",
		description: "Empower leaders to drive transformation within their teams. These programs blend emotional intelligence with brand strategy to create leaders who inspire and deliver results.",
		audience: "Senior executives, team leaders, and emerging leaders aiming to enhance their leadership impact.",
		color: "#83BF4F",
		btntxt: "Lead With Purpose",
		faqs: [
			{
				title: "Purpose-Driven Leadership: Creating Branded Leaders", 
				content: "In today's dynamic business environment, leaders who align with a clear and compelling brand purpose can drive meaningful and lasting impact. The <strong class='text-white/80'> Purpose-Driven Leadership </strong> program is designed to empower leaders to embody and champion their brand's mission",
				expandedContent: {
					title: "Purpose-Driven Leadership: Creating Branded Leaders",
					synopsis: "In today's dynamic business environment, leaders who align with a clear and compelling brand purpose can drive meaningful and lasting impact. The <strong class='text-white/80'> Purpose-Driven Leadership </strong> program is designed to empower leaders to embody and champion their brand's mission, creating a cohesive and inspired team. Inspired by brands like Patagonia, which has successfully integrated its environmental mission into its business practices, this keynote provides practical strategies to achieve alignment between leadership and brand purpose. Patagonia's commitment to sustainability and corporate responsibility has set a benchmark for purpose-driven leadership. Dr. Jerome Joseph will guide you through the steps to embed purpose into your leadership practices, fostering a culture that resonates with your brand values and drives impactful results. This program covers essential strategies to lead with authenticity, engage your team, and create a lasting legacy. By the end of this session, you'll be equipped to inspire your team, align leadership with your brand purpose, and achieve lasting success.",
					outcomes_list: [
						{
							content: "Align leadership practices with your brand’s purpose.",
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
				title: "Leading from the Start: A Masterclass for Emerging Leaders", 
				content: "The journey to becoming a great leader begins with a strong foundation of skills, knowledge, and mindset. The <strong class='text-white/80'> Leading from the Start: A Masterclass for Emerging Leaders </strong> program is designed to equip aspiring leaders with the tools and insights necessary to navigate",
				expandedContent: {
					title: "Leading from the Start: A Masterclass for Emerging Leaders",
					synopsis: "The journey to becoming a great leader begins with a strong foundation of skills, knowledge, and mindset. The <strong class='text-white/80'> Leading from the Start: A Masterclass for Emerging Leaders </strong> program is designed to equip aspiring leaders with the tools and insights necessary to navigate the challenges of leadership and achieve success. Drawing inspiration from the leadership development practices of companies like Google, which invests heavily in nurturing young talent, this keynote provides practical strategies to develop leadership capabilities from the outset. Google's commitment to fostering leadership skills in emerging leaders has set a benchmark for effective talent development. Dr. Jerome Joseph will guide you through the essential steps to build a solid leadership foundation, enhance your decision-making abilities, and cultivate a growth mindset. By the end of this masterclass, you will be well-prepared to take on leadership roles with confidence and drive impactful results.",
					outcomes_list: [
						{
							content: "Develop a strong foundation of leadership skills and knowledge.",
						},
						{
							content: "Enhance decision-making abilities and strategic thinking.",
						},
						{
							content: "Cultivate a growth mindset and continuous learning attitude.",
						},
						{
							content: "Build effective communication and team management skills.",
						},
						{
							content: "Navigate leadership challenges and drive impactful results.",
						},
					],
					ideal_for: [
						{
							subject: "Aspiring Leaders:",
							content: "Looking to build a strong foundation for their leadership journey.",
						},
						{
							subject: "Young Professionals:",
							content: "Aiming to develop leadership skills early in their careers.",
						},
						{
							subject: "Team Leaders:",
							content: "Seeking to enhance their leadership capabilities.",
						},
						{
							subject: "HR Professionals:",
							content: "Interested in nurturing and developing emerging leaders within their organization.",
						},
					]
				}
			},
			{
				title: "Brand Leadership: Guiding Teams with Purpose", 
				content: "Effective brand leadership is all about guiding teams with a clear sense of purpose and vision. The <strong class='text-white/80'> Brand Leadership: Guiding Teams with Purpose </strong> program equips leaders with the strategies to inspire and motivate their teams, ensuring alignment with the brand's core values.",
				expandedContent: {
					title: "Brand Leadership: Guiding Teams with Purpose",
					synopsis: "Effective brand leadership is all about guiding teams with a clear sense of purpose and vision. The <strong class='text-white/80'> Brand Leadership: Guiding Teams with Purpose </strong> program equips leaders with the strategies to inspire and motivate their teams, ensuring alignment with the brand's core values. Drawing inspiration from companies like Unilever, which has successfully integrated its sustainability mission into its brand leadership, this keynote provides practical insights to help leaders navigate the complexities of modern branding. Unilever's commitment to sustainable living and its impact-driven approach have set a benchmark for purpose-driven leadership. Dr. Jerome Joseph will guide you through the essential steps to lead with purpose, align your team's efforts with your brand's vision, and create a cohesive and motivated workforce. This program covers key elements of brand leadership, from strategic planning to fostering a culture of innovation and engagement. By the end of this session, you will have the tools to guide your teams effectively and drive meaningful impact.",
					outcomes_list: [
						{
							content: "Lead with purpose and align your team with your brand's vision.",
						},
						{
							content: "Inspire and motivate teams to achieve strategic goals.",
						},
						{
							content: "Foster a culture of innovation and engagement.",
						},
						{
							content: "Develop effective brand leadership strategies.",
						},
						{
							content: "Drive meaningful impact through purpose-driven leadership.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to guide their teams with a clear sense of purpose.",
						},
						{
							subject: "Brand Managers:",
							content: "Aiming to align team efforts with brand values.",
						},
						{
							subject: "HR Professionals:",
							content: "Seeking to foster a culture of engagement and innovation.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to inspire and motivate their teams effectively.",
						},
					]
				}
			},
			{
				title: "Emotional Intelligence for Leaders", 
				content: "In today's dynamic business environment, emotional intelligence (EQ) is a critical skill for effective leadership. The Emotional Intelligence for Leaders program focuses on developing the emotional intelligence necessary to lead with empathy, build strong relationships",
				expandedContent: {
					title: "Emotional Intelligence for Leaders",
					synopsis: "In today's dynamic business environment, emotional intelligence (EQ) is a critical skill for effective leadership. The <strong class='text-white/80'> Emotional Intelligence for Leaders </strong> program focuses on developing the emotional intelligence necessary to lead with empathy, build strong relationships, and make thoughtful decisions. Inspired by leaders like Satya Nadella, CEO of Microsoft, who emphasizes the importance of empathy and emotional intelligence in leadership, this keynote provides practical strategies to enhance your EQ. Satya Nadella's approach to fostering a culture of empathy and inclusivity has transformed Microsoft's work environment and driven remarkable success. Dr. Jerome Joseph will guide you through the essential components of emotional intelligence, including self-awareness, self-regulation, motivation, empathy, and social skills. By enhancing your EQ, you can improve communication, strengthen team dynamics, and lead with greater effectiveness. This program is designed to help you harness the power of emotional intelligence to achieve impactful leadership and create a positive work environment.",
					outcomes_list: [
						{
							content: "Develop self-awareness and self-regulation for better decision-making.",
						},
						{
							content: "Enhance motivation and drive within yourself and your team.",
						},
						{
							content: "Cultivate empathy to understand and connect with others.",
						},
						{
							content: "Improve social skills for effective communication and relationship-building.",
						},
						{
							content: "Foster a positive work environment through emotionally intelligent leadership.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to enhance their leadership effectiveness with emotional intelligence.",
						},
						{
							subject: "HR Professionals:",
							content: "Aiming to foster a culture of empathy and inclusivity.",
						},
						{
							subject: "Team Leaders:",
							content: "Seeking to improve team dynamics and communication.",
						},
						{
							subject: "Emerging Leaders:",
							content: "Wanting to develop essential emotional intelligence skills early in their careers.",
						},
					]
				}
			},
		]
	},
	{
		title: "Personal Branding Series",
		subtitle: "Your Brand, Your Influence - Amplified for Success",
		icon: "/svg/person_icon.svg",
		description: "Elevate your personal brand to achieve influence and authority in the digital age. These masterclasses are designed to help professionals stand out, build trust, and lead with confidence.",
		audience: "Entrepreneurs, executives, and professionals seeking personal and career growth.",
		color: "#F75E5E",
		btntxt: "Stand Out In A Crowd",
		faqs: [
			{
				title: "TURN Me ON: Growing Your Personal Brand", 
				content: "Building a compelling personal brand is essential for standing out in today's competitive landscape. The <strong class='text-white/80'> TURN Me ON: Growing Your Personal Brand </strong> program is designed to help you turn on the spotlight and showcase your unique strengths, talents, and values. Inspired",
				expandedContent: {
					title: "TURN Me ON: Growing Your Personal Brand",
					synopsis: "Building a compelling personal brand is essential for standing out in today's competitive landscape. The <strong class='text-white/80'> TURN Me ON: Growing Your Personal Brand </strong> program is designed to help you turn on the spotlight and showcase your unique strengths, talents, and values. Inspired by the personal branding success of individuals like Gary Vaynerchuk, who has built a powerful personal brand through authenticity, hustle, and innovative content, this keynote provides practical strategies to grow and enhance your personal brand. Gary Vaynerchuk’s ability to connect with audiences through genuine storytelling and relentless passion serves as a powerful example of effective personal branding. Dr. Jerome Joseph will guide you through the steps to define your personal brand, create engaging content, and leverage digital platforms to amplify your presence. By the end of this session, you will have the tools to turn on your personal brand, making a lasting impression and achieving success.",
					outcomes_list: [
						{
							content: "Define and articulate your unique personal brand.",
						},
						{
							content: "Create engaging and authentic content that showcases your strengths.",
						},
						{
							content: "Leverage digital platforms to amplify your personal brand.",
						},
						{
							content: "Build a strong online presence and connect with your audience.",
						},
						{
							content: "Achieve sustained success through strategic personal branding efforts.",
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
				title: "The Influence Accelerator: Boost Your Personal Brand to Drive Recognition", 
				content: "In a world where personal branding is crucial for success, accelerating your influence can set you apart and drive recognition. The Influence Accelerator program is designed to help you boost your personal brand, enhance your visibility, and establish yourself as a thought",
				expandedContent: {
					title: "The Influence Accelerator: Boost Your Personal Brand to Drive Recognition",
					synopsis: "In a world where personal branding is crucial for success, accelerating your influence can set you apart and drive recognition. The <strong class='text-white/80'> Influence Accelerator </strong> program is designed to help you boost your personal brand, enhance your visibility, and establish yourself as a thought leader in your field. Inspired by influential figures like Tim Ferriss, who has built a powerful personal brand through insightful content, strategic networking, and a unique value proposition, this keynote provides practical strategies to elevate your personal brand. Tim Ferriss' ability to connect with audiences through his books, podcasts, and speaking engagements serves as a prime example of effective personal branding. Dr. Jerome Joseph will guide you through the steps to define your unique value, create impactful content, and leverage platforms to amplify your influence. By the end of this session, you will have the tools to accelerate your personal brand, gain recognition, and achieve sustained success.",
					outcomes_list: [
						{
							content: "Define and communicate your unique value proposition.",
						},
						{
							content: "Create impactful and engaging content that resonates with your audience.",
						},
						{
							content: "Leverage digital and social platforms to amplify your influence.",
						},
						{
							content: "Build a strong network and connect with key industry figures.",
						},
						{
							content: "Establish yourself as a thought leader and drive recognition.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to enhance their personal brand and visibility.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to establish themselves as industry leaders.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to boost their influence and drive recognition.",
						},
						{
							subject: "Marketing Professionals:",
							content: "Wanting to create a lasting impact through effective brand communication.",
						},
					]
				}
			},
			{
				title: "The Executive Presence Playbook: Strategies to Command Respect", 
				content: "In the high-stakes world of leadership, executive presence is key to commanding respect and leading with confidence. The Executive Presence Playbook program equips leaders with the skills and strategies needed to cultivate a commanding presence that inspires",
				expandedContent: {
					title: "The Executive Presence Playbook: Strategies to Command Respect",
					synopsis: "In the high-stakes world of leadership, executive presence is key to commanding respect and leading with confidence. The <strong class='text-white/80'> Executive Presence Playbook </strong> program equips leaders with the skills and strategies needed to cultivate a commanding presence that inspires and influences others. Inspired by leaders like Sheryl Sandberg, whose executive presence has made a significant impact in the business world, this keynote provides practical insights to help you enhance your presence and leadership effectiveness. Sheryl Sandberg's ability to project confidence, clarity, and empathy has set a benchmark for executive presence. Dr. Jerome Joseph will guide you through the essential components of executive presence, including communication, body language, and emotional intelligence. By mastering these elements, you can project authority, build trust, and drive impactful results. This program is designed to help you develop a strong executive presence that commands respect and positions you for leadership success.",
					outcomes_list: [
						{
							content: "Develop effective communication skills to project confidence and authority.",
						},
						{
							content: "Master body language and non-verbal cues to enhance your presence.",
						},
						{
							content: "Cultivate emotional intelligence to connect and influence others.",
						},
						{
							content: "Build a strong personal brand that reflects your leadership qualities.",
						},
						{
							content: "Drive impactful results by commanding respect and inspiring trust.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Looking to enhance their executive presence.",
						},
						{
							subject: "Aspiring Executives:",
							content: "Aiming to develop the skills needed for leadership success.",
						},
						{
							subject: "HR Professionals:",
							content: "Seeking to cultivate executive presence within their organization.",
						},
						{
							subject: "Team Leaders:",
							content: "Wanting to empower their teams and foster brand advocacy.",
						},
					]
				}
			},
			{
				title: "AI-Driven Personal Branding: Leveraging AI to Stand Out", 
				content: "In the competitive landscape of personal branding, leveraging AI can give you the edge you need to truly stand out. The <strong class='text-white/80'> AI-Driven Personal Branding: Leveraging AI to Stand Out </strong> program is designed to help you harness the power of AI to amplify your personal brand",
				expandedContent: {
					title: "AI-Driven Personal Branding: Leveraging AI to Stand Out",
					synopsis: "In the competitive landscape of personal branding, leveraging AI can give you the edge you need to truly stand out. The <strong class='text-white/80'> AI-Driven Personal Branding: Leveraging AI to Stand Out </strong> program is designed to help you harness the power of AI to amplify your personal brand, enhance your visibility, and create meaningful connections. Drawing inspiration from personal branding experts like Neil Patel, who effectively uses AI to analyze trends, tailor content, and optimize his online presence, this keynote provides practical strategies to integrate AI into your personal branding efforts. Neil Patel's use of data-driven insights to grow his personal brand showcases the transformative potential of AI. Dr. Jerome Joseph will guide you through the steps to utilize AI tools, personalize your content, and optimize your digital presence. By the end of this session, you will have the skills to leverage AI, making your personal brand more impactful and influential.",
					outcomes_list: [
						{
							content: "Implement AI tools to enhance your personal brand strategies.",
						},
						{
							content: "Personalize your content and experiences with AI-driven insights.",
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
		title: "Customer Experience Series",
		subtitle: "Create Extraordinary Customer Journeys",
		icon: "/svg/fluent-person-filled.svg",
		description: "Learn how to deliver exceptional customer experiences that foster loyalty and advocacy. These programs offer practical tools and strategies to turn ordinary interactions into extraordinary moments.",
		audience: "Customer service teams, brand managers, and marketing professionals.",
		color: "#FF6C3B",
		btntxt: "Delivery Extraordinary Experiences",
		faqs: [
			{
				title: "Branded Customer Experience: Staging Memorable Interactions", 
				content: "Creating exceptional customer experiences is crucial for building lasting loyalty and making your brand unforgettable. In the Branded Customer Experience program, you'll uncover the secrets to designing and delivering extraordinary branded interactions that captivate",
				expandedContent: {
					title: "Branded Customer Experience: Staging Memorable Interactions",
					synopsis: "Creating exceptional customer experiences is crucial for building lasting loyalty and making your brand unforgettable. In the <strong class='text-white/80'> Branded Customer Experience </strong> program, you'll uncover the secrets to designing and delivering extraordinary branded interactions that captivate your audience. Taking a cue from Disney, a brand renowned for its immersive and memorable experiences, this program demonstrates how to leave a lasting impact on your customers. By implementing innovative techniques, you will elevate every customer interaction, transforming ordinary moments into extraordinary ones that resonate deeply with your audience. Dr. Jerome Joseph will guide you through the process of crafting these remarkable experiences, ensuring that your brand not only satisfies but delights and engages customers at every touchpoint. Learn to build loyalty, foster advocacy, and create a brand experience that stands out in a competitive market. This keynote is designed to provide you with practical strategies and insights to make your brand experiences truly exceptional.",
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
							content: "Focused on elevating their brand’s impact and fostering advocacy.",
						},
					]
				}
			},
			{
				title: "Brand Loyalty: Turning Customers into Raving Fans", 
				content: "In today's competitive market, turning satisfied customers into passionate advocates is the key to sustained brand success. The <strong class='text-white/80'> Brand Loyalty </strong> program teaches you how to create devoted fans who eagerly promote your brand. Drawing inspiration from Starbucks, a brand",
				expandedContent: {
					title: "Brand Loyalty: Turning Customers into Raving Fans",
					synopsis: "In today's competitive market, turning satisfied customers into passionate advocates is the key to sustained brand success. The <strong class='text-white/80'> Brand Loyalty </strong> program teaches you how to create devoted fans who eagerly promote your brand. Drawing inspiration from Starbucks, a brand renowned for its exceptional customer loyalty programs, this session delves into the strategies that transform casual customers into enthusiastic brand ambassadors. By fostering strong customer relationships and developing effective loyalty programs, you can ensure that your customers keep coming back and spreading the word about your brand. Dr. Jerome Joseph will guide you through the process of building a loyal customer base, providing you with the tools to create lasting connections and drive advocacy. Discover the techniques that make brands like Starbucks stand out, and learn how to implement them in your own strategy. This program is designed to help you cultivate a dedicated community of brand advocates, leading to increased customer retention and organic growth. Elevate your brand loyalty efforts and turn your customers into raving fans.",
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
			{
				title: "The Touchpoint Advantage: Mapping, Managing, and Maximising the Customer & Brand Experience", 
				content: "In a world where customers are more empowered and discerning than ever, every interaction with your brand counts. <strong class='text-white/80'>The Touchpoint Advantage</strong> is a high-impact program designed to help organisations map, manage, and maximise every customer and brand experience to drive loyalty, satisfaction, and long-term growth.",
				expandedContent: {
					title: "The Touchpoint Advantage: Mapping, Managing, and Maximising the Customer & Brand Experience",
					synopsis: "In a world where customers are more empowered and discerning than ever, every interaction with your brand counts. <strong class='text-white/80'>The Touchpoint Advantage</strong> is a high-impact program designed to help organisations map, manage, and maximise every customer and brand experience to drive loyalty, satisfaction, and long-term growth.<br/><br/>Every customer journey is made up of hundreds of micro-interactions—touchpoints that either strengthen or weaken your brand perception. Businesses that fail to understand, design, and manage these touchpoints leave customer loyalty to chance.<br/><br/>This program equips leaders and teams with a powerful, step-by-step approach to identifying every key touchpoint across the customer journey—from awareness to purchase, onboarding to retention, and beyond. You’ll learn how to transform ordinary moments into extraordinary experiences that delight customers, differentiate your brand, and drive business results.<br/><br/>Through hands-on exercises, real-world case studies, and proven frameworks, participants will master customer journey mapping, experience gap analysis, and touchpoint optimisation strategies. More than just a process, this is about embedding a customer-first mindset into your organisation’s DNA.<br/><br/>Whether you are a business leader, a customer experience professional, or part of a sales or service team, this program empowers you with the tools and strategies to turn every interaction into an opportunity to build trust, loyalty, and advocacy.<br/><br/>In today’s competitive world, experience is the brand. And touchpoints are where it all happens.",
					outcomes_list: [
						{
							content: "Understand the science and psychology behind customer touchpoints and journey mapping.",
						},
						{
							content: "Identify, map, and evaluate every customer touchpoint across the full customer lifecycle.",
						},
						{
							content: "Detect experience gaps that impact satisfaction, loyalty, and revenue.",
						},
						{
							content: "Design and optimise high-impact touchpoints that elevate brand perception.",
						},
						{
							content: "Create a customer-first strategy that aligns teams, drives consistency, and builds long-term loyalty.",
						},
					],
					ideal_for: [
						{
							subject: "Business Leaders:",
							content: "Seeking to drive customer-centric transformation and brand growth.",
						},
						{
							subject: "Customer Experience (CX) Professionals:",
							content: "Focused on designing seamless, impactful customer journeys.",
						},
						{
							subject: "Marketing, Sales & Service Teams:",
							content: "Aiming to improve brand consistency, customer satisfaction, and loyalty through every interaction.",
						},
						{
							subject: "Operations & Process Leaders:",
							content: "Wanting to embed customer experience thinking into processes and systems.",
						},
					]
				}
			},
			// {
			// 	title: "Sales Playbook: Game-Changing Strategies for Sales Professionals", 
			// 	content: "In the competitive world of sales, having a playbook of innovative strategies can significantly enhance your success. The <strong class='text-white/80'> Sales Playbook: Game-Changing Strategies for Sales Professionals </strong> program is designed to equip you with cutting-edge techniques and insights",
			// 	expandedContent: {
			// 		title: "Sales Playbook: Game-Changing Strategies for Sales Professionals",
			// 		synopsis: "In the competitive world of sales, having a playbook of innovative strategies can significantly enhance your success. The <strong class='text-white/80'> Sales Playbook: Game-Changing Strategies for Sales Professionals </strong> program is designed to equip you with cutting-edge techniques and insights to excel in sales. Inspired by top-performing sales organizations like Salesforce, which has revolutionized sales processes and customer engagement, this keynote offers practical strategies to boost your sales performance. Salesforce's focus on data-driven insights, customer-centric approaches, and innovative sales tactics sets a high standard for sales excellence. Dr. Jerome Joseph will guide you through the essential components of a successful sales playbook, including prospecting, relationship-building, closing deals, and leveraging technology. By mastering these strategies, you can drive sales growth, exceed targets, and achieve remarkable results.",
			// 		outcomes_list: [
			// 			{
			// 				content: "Master innovative prospecting techniques to identify and engage potential clients.",
			// 			},
			// 			{
			// 				content: "Develop strong relationship-building skills to foster long-term customer loyalty.",
			// 			},
			// 			{
			// 				content: "Implement effective closing strategies to seal deals confidently.",
			// 			},
			// 			{
			// 				content: "Leverage technology and data-driven insights to enhance sales performance.",
			// 			},
			// 			{
			// 				content: "Continuously adapt and innovate to stay ahead in the competitive sales landscape.",
			// 			},
			// 		],
			// 		ideal_for: [
			// 			{
			// 				subject: "Sales Professionals:",
			// 				content: "Looking to enhance their sales techniques and performance.",
			// 			},
			// 			{
			// 				subject: "Sales Managers:",
			// 				content: "Aiming to equip their teams with game-changing strategies.",
			// 			},
			// 			{
			// 				subject: "Business Leaders:",
			// 				content: "Seeking to drive sales growth and exceed targets.",
			// 			},
			// 			{
			// 				subject: "Marketing Professionals:",
			// 				content: "Interested in integrating advanced sales strategies into their efforts.",
			// 			},
			// 		]
			// 	}
			// },
		]
	},
	{
		title: "Motivation & Development Series",
		subtitle: "Unlock Your True Potential",
		icon: "/svg/mdi_fire.svg",
		description: "Elevate your personal and professional growth with strategies to unleash your full potential. From self-awareness to actionable plans, these sessions are designed to help you achieve success and fulfilment in every aspect of your life.",
		audience: "Individuals seeking personal and professional development to maximize their potential and impact.",
		color: "#FF7C93",
		btntxt: "Unlock Your True Potential",
		faqs: [
			{
				title: "Your Brand Legacy: Creating a Brand That You Are Remembered For", 
				content: "In an era where brands come and go, establishing a legacy that endures is a mark of true success. The <strong class='text-white/80'>Your Brand Legacy</strong> program empowers you to create a lasting brand by defining and communicating your unique value. Inspired by the enduring legacy of brands like Nike, which has",
				expandedContent: {
					title: "Your Brand Legacy: Creating a Brand That You Are Remembered For",
					synopsis: "In an era where brands come and go, establishing a legacy that endures is a mark of true success. The <strong class='text-white/80'>Your Brand Legacy</strong> program empowers you to create a lasting brand by defining and communicating your unique value. Inspired by the enduring legacy of brands like Nike, which has consistently communicated its values and vision to build a global following, this keynote provides you with the tools to ensure your brand is remembered for years to come. Nike's focus on innovation, performance, and inspiration has left an indelible mark on the world, setting a high standard for brand legacy. Dr. Jerome Joseph will guide you through the process of building a brand that truly reflects your values and vision, helping you craft a legacy that stands the test of time. This program covers the essential steps to define your brand’s unique value, communicate it effectively, and build a lasting impact. By the end of this session, you will have the strategies needed to ensure your brand remains influential and cherished.",
					outcomes_list: [
						{
							content: "Define and articulate your brand’s unique value and vision.",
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
							content: "Foster a legacy that reflects your brand’s values and achievements.",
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
				content: "In an increasingly competitive landscape, your personal brand is a key asset that can set you apart and drive your career forward. The Unbreakable Branding program empowers you to leverage the power of your personal brand, using strategies that highlight your unique strengths and qualities.",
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
			{
				title: "Raise Your Game: Unlocking Personal Potential for Success", 
				content: "Achieving success begins with unlocking your true potential and harnessing your unique strengths. The <strong class='text-white/80'>Raise Your Game</strong> program is designed to help you tap into your personal potential, providing you with the tools and insights to achieve remarkable success in your career and personal life.",
				expandedContent: {
					title: "Raise Your Game: Unlocking Personal Potential for Success",
					synopsis: "Achieving success begins with unlocking your true potential and harnessing your unique strengths. The <strong class='text-white/80'>Raise Your Game</strong> program is designed to help you tap into your personal potential, providing you with the tools and insights to achieve remarkable success in your career and personal life. Inspired by the principles of growth mindset advocated by thought leaders like Tony Robbins, who has transformed countless lives through his strategies for personal development and empowerment, this keynote offers practical techniques to elevate your game. Tony Robbins' approach to unlocking human potential and fostering a winning mindset serves as a powerful example of the impact personal development can have on success. Dr. Jerome Joseph will guide you through the essential steps to identify your strengths, overcome limiting beliefs, and develop a growth-oriented mindset. By the end of this session, you will be equipped to raise your game, achieve your goals, and unlock your full potential for lasting success.",
					outcomes_list: [
						{
							content: "Identify and leverage your unique strengths.",
						},
						{
							content: "Overcome limiting beliefs and develop a growth mindset.",
						},
						{
							content: "Implement practical techniques for personal development.",
						},
						{
							content: "Set and achieve meaningful goals.",
						},
						{
							content: "Foster resilience and adaptability for long-term success.",
						},
					],
					ideal_for: [
						{
							subject: "Professionals:",
							content: "Looking to elevate their career and personal growth.",
						},
						{
							subject: "Entrepreneurs:",
							content: "Aiming to unlock their potential for business success.",
						},
						{
							subject: "Leaders:",
							content: "Seeking to inspire and empower their teams.",
						},
						{
							subject: "Individuals:",
							content: "Wanting to achieve personal fulfillment and success.",
						},
					]
				}
			},
		]
	},
];
