// import React from 'react'
import { motion } from "framer-motion";
import { IconCheck, IconX } from "@tabler/icons-react";
import { useState, useEffect, useRef, useMemo, lazy, Suspense } from "react";
// import { useBotService } from "../../services/botService";
import { isValidEmail, isValidName } from "../../lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../store/slices/userSlice";
import ReactMarkdown from "react-markdown";
// import { API_URL } from "../../env.js";
import SpeechVoice from "./SpeechVoice";
import { Link, useSearchParams, useLocation } from "react-router";
import { Routespath } from "../../lib/routes.js";
import Button from "../Button.jsx";
import usePlayWav from "../common/Playwav.jsx";
import PopupOverlay from "../common/PopupOverlay.jsx";
import { useContactService } from "../../services/contactService.js";
// import { toast } from "sonner";
// import { useLenis } from "../LenisProvider.jsx";
import { useScrollActions, useLenisScrollVisibility } from '../../hooks/useLenisScrollVisibility';
import { CHATAPI_URL } from "../../env.js";

// Create lazy loaded components
const SyntaxHighlighter = lazy(() => 
  import('react-syntax-highlighter').then(module => ({
    default: module.Prism
  }))
);

const Main = () => {
	const [searchParams] = useSearchParams();
	const location = useLocation();

	const [popupData, setPopupData] = useState(false);
	const [isPopupOpen, setIsPopupOpen] = useState(false);

	const openPopup = (data) => {
		if (!data) return;
		setPopupData(data);
		setIsPopupOpen(true);
	}
	
	const closePopup = () => {
		setPopupData(false)
		setIsPopupOpen(false);
	}

	useEffect(()=>{
		const shouldOpen =
			searchParams.get("chat") == "open" ||
			(typeof sessionStorage !== "undefined" && sessionStorage.getItem("cara-open") === "1");
		if (shouldOpen) {
			if (typeof sessionStorage !== "undefined") {
				sessionStorage.removeItem("cara-open");
			}
			chatWindowAction(true)
		}
		// if (!setChatWindowVisible) {
		// }
	},[])

	const dispatch = useDispatch();
	const play0511 = usePlayWav();
	// const { initializeChat, addUser, getChats } = useBotService();
	const user = useSelector((state) => state.user) || null;
	const inputRef = useRef(null);
	const { createContact: createChatLead } = useContactService();

	const [chatWindowVisible, setChatWindowVisible] = useState(false);
	const chatWindowVisibleRef = useRef(false);
	const [notifyHidden, setNotifyHidden] = useState(true);
	const [notifyClosed, setNotifyClosed] = useState(true);

	const [syntaxStyle, setSyntaxStyle] = useState(null);

	useEffect(() => {
		import('react-syntax-highlighter/dist/esm/styles/prism').then(styles => {
			setSyntaxStyle(styles.tomorrow);
		});
	}, []);

	const [showSecondScreen, setShowSecondScreen] = useState(false);
	const [showthirdScreen, setShowthirdScreen] = useState(false);
	const [audioBoard, setAudioBoard] = useState(false);

	const [message, setMessage] = useState("");
	const [history, setHistory] = useState([]);
	const scrollableRef = useRef(null);
	const [assistResponse, setAssistResponse] = useState(false);
	const [response, setResponse] = useState("");
	const triggerRef = useRef(false);
	// const [triggerFound, setTriggerFound] = useState(false);
	const [notificationMessage, setNotificationMessage] = useState(null);

	// Reset triggerFound when navigating to a new page
	useEffect(() => {
		triggerRef.current = false;
	}, [location.pathname]);

	const sendMessage = async (custom_message=null) => {
		play0511();
		let user_message = message;
		if (custom_message) {
			user_message = custom_message;
		}
		setMessage("");
		setHistory((prev)=>(
			[...prev, {'role':'user', 'content':user_message}]
		))
		setAssistResponse(true)
		
		try {
			const res = await fetch(`${CHATAPI_URL}/ask-bot`, {
				method: 'POST',
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ content: user_message, sessionId: user?.sessionId, userId: user?.userId }),
			})
			const data = await res.json();
			if (data?.message) {
				setAssistResponse(false);
				setHistory((prev) => (
					[...prev, {'role':'assistant', 'content':data?.message}]
				))
			}
			// var fullText = "";
			// const controller = new AbortController();
			// const res = await fetch(`${CHATAPI_URL}/ask-bot`, {
			// 	method: 'POST',
			// 	headers: {
			// 		"Content-Type": "application/json",
			// 	},
			// 	body: JSON.stringify({ content: user_message, sessionId: user?.sessionId, userId: user?.userId }),
			// 	signal: controller.signal,
			// })
			// const reader = res.body.getReader();
			// const decoder = new TextDecoder();
			// while (true) {
			// 	const { done, value } = await reader.read();
			// 	if (done) break;
				
			// 	const chunk = decoder.decode(value);
			// 	fullText += chunk;
			// 	setResponse((prev) => prev + chunk);
			// 	if (scrollableRef.current) {
			// 		inputRef.current.focus();
			// 		scrollableRef.current.scrollTop = scrollableRef.current.scrollHeight;
			// 	}
			// }
			// if (res?.status == 200) {
			// 	setAssistResponse(false);
			// 	setHistory((prev) => (
			// 		[...prev, {'role':'assistant', 'content':fullText}]
			// 	))
			// }
		} catch (error) {
			console.log(error);
		} finally {
			setResponse("");
			setAssistResponse(false);
		}
	}

	useEffect(() => {
		if (scrollableRef.current) {
			inputRef.current.focus();
			scrollableRef.current.scrollTop = scrollableRef.current.scrollHeight;
		}
	}, [history]);

	const SetingChats = async () => {
		if (user) {
			if (user?.name) setName(user?.name);
			if (user?.email) setEmail(user?.email);
		}
		const res = await fetch(`${CHATAPI_URL}/chats?sessionId=${user?.sessionId}&userId=${user?.userId}`, {
				method: 'GET',
				headers: {
					"Content-Type": "application/json",
				},
		});
		const response = await res.json();
		if(response?.chats) {
			if (response?.chats.length > 0) {
				setHistory(()=>response?.chats.map((item)=>({role:item?.role, content:item?.message})));
			}
			setTimeout(()=> {
				setShowthirdScreen(true)
			}, 600)
			setTimeout(()=>{
				if (scrollableRef.current) {
					inputRef.current.focus();
					scrollableRef.current.scrollTop = scrollableRef.current.scrollHeight;
				}
			}, 1000)
		}
	}

	const chatWindowAction = async (params) => {
		setChatWindowVisible(params);
		chatWindowVisibleRef.current = params;
		if (params) {
			setTimeout(()=>{
				setNotifyHidden(true);
			},1)
			if (user?.sessionId && user?.userId) {
				await SetingChats();
			} else {
				setTimeout(()=> {
					setShowSecondScreen(true);
				}, 800)
			}
			// setTimeout(()=>{
			// 	setShowthirdScreen(true)
			// }, 4000)
		} else {
			setTimeout(()=>{
				setShowthirdScreen(false);
				setShowSecondScreen(false);
			}, 400)
		}
	}

	// Example 1: Single element visibility detection with custom actions
	// const { isVisible: isChatSectionVisible, scrollToElement } = useLenisScrollVisibility(
	// 	'chat-section', // Replace with your actual element ID
	// 	{ offset: -110, duration: 4.5 }, // Scroll options
	// 	{ threshold: 0.3 } // Observer options - trigger when 30% visible
	// );

	// Example 2: Multiple elements with different actions
	const scrollActionConfig = useMemo(() => ({
		'keynotes_series': (elementId) => {
			if (triggerRef.current) return;
			triggerRef.current = true;
			setTimeout(() => {
				showNotification("Hey! I see you're exploring Keynotes. If you'd like, I can help you find the perfect one for your audience. Just click CARA below to get started! 😊")
			},4000)
			// console.log('Keynotes series is visible');
		},
		'explore_masterclass': (elementId) => {
			if (triggerRef.current) return;
			triggerRef.current = true;
			setTimeout(() => {
				showNotification("Hey! Looks like you're interested in Masterclasses. I can help you choose the perfect one to transform your audience. Just click CARA below to get started! 🚀")
			},4000)
			// console.log('Masterclasses section is visible');
		},
		'personal-brand-coaching-section': (elementId) => {
			if (triggerRef.current) return;
			triggerRef.current = true;
			setTimeout(() => {
				showNotification("Hey! I noticed you're checking out Personal Brand Coaching. I can help you discover the best way to elevate your personal brand. Just click CARA below to get started! ✨")
			},4000)
			// console.log('Features section is visible');
			// Trigger animations, load content, etc.
		},
		'strategic-advisory-section': (elementId) => {
			if (triggerRef.current) return;
			triggerRef.current = true;
			setTimeout(() => {
				showNotification("Hey! I see you're exploring Strategic Advisory services. I can guide you to the right solution for your business challenges. Just click CARA below to get started! 💡")
			},4000)
			// console.log('Contact section is visible');
			// Maybe auto-focus contact form, start typing animation, etc.
		}
	}), []);

	const { visibilityMap } = useScrollActions(scrollActionConfig, {
		threshold: 0.2, // Trigger when 20% of element is visible
		rootMargin: '0px 0px -100px 0px' // Trigger 100px before element fully enters viewport
	});

	// Example 3: React to specific visibility changes
	// useEffect(() => {
	// 	if (isChatSectionVisible) {
	// 		// Perform action when chat section becomes visible
	// 		console.log('Chat section is now visible - triggering special action');
	// 		// You could trigger animations, load data, etc.
	// 	}
	// }, [isChatSectionVisible]);


	const showNotification = (message) => {
		if (!message) return;
		if (!chatWindowVisibleRef.current) {
			setNotifyHidden(false);
			setNotifyClosed(false);
			setNotificationMessage(message);
		}
	}

	const closeNotification = () => {
		chatWindowVisibleRef.current = false;
		setNotifyClosed(true);
		setTimeout(()=>{
			setNotifyHidden(true);
		},400)
	}

	// useEffect(()=>{
	// 	setTimeout(()=>{
	// 		showNotification();
	// 	}, 4000)
	// },[])

	// const [lang, setLang] = useState("english");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [stepThree, setStepThree] = useState(true);

	useEffect(()=>{
		if(isValidName(name) && isValidEmail(email)){
			setStepThree(false);
		} else {
			setStepThree(true)
		}
	},[name, email])

	const handleThirdScreen = async () => {
		setStepThree(true);

		const res = await fetch(`${CHATAPI_URL}/user/add-user`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				"name": name,
				"email": email,
				"language": "english",
			})
		});
		const response = await res.json();
		console.log(response);
		if (response?.success == true) {
			// Capture the chat sign-up as a lead in the enquiries list (admin panel).
			// Not awaited so a slow backend never delays the chat.
			createChatLead({
				fullName: name,
				email: email,
				type: 'cara_chat',
				message: 'Started a chat with CARA (AI assistant) on jeromejoseph.com.',
			});
			dispatch(setUser({
				name: response?.data?.name,
				email: response?.data?.email,
				language: response?.data?.language,
				userId: response?.data?.id,
				keynoteFormsubmitted: false,
				masterclassFormsubmitted: false,
				advisoryFormsubmitted: false,
				coachingFormsubmitted: false,
			}))
			// initilizing chat
			const res2 = await fetch(`${CHATAPI_URL}/initialize-session`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					userId: response?.data?.id
				})
			});
			const response2 = await res2.json();
			console.log(response2);
			if (response2?.success == true) {
				dispatch(setUser({
					sessionId: response2?.data?.id,
					keynoteFormsubmitted: false,
					masterclassFormsubmitted: false,
					advisoryFormsubmitted: false,
					coachingFormsubmitted: false,
				}))
				setShowthirdScreen(true)
			}
		}
		setStepThree(false);
	}

	const initializeNewChat = async () => {
		if (user?.userId) {
			let userId = user?.userId;
			dispatch(setUser({
				sessionId: "",
				keynoteFormsubmitted: false,
				masterclassFormsubmitted: false,
				advisoryFormsubmitted: false,
				coachingFormsubmitted: false,
			}))
			const res2 = await fetch(`${CHATAPI_URL}/initialize-session`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					userId: userId
				})
			});
			const response2 = await res2.json();
			// const resppnse2 = await initializeChat({
			// 	userId: userId
			// });
			if (user) {
				if (user?.name) setName(user?.name);
				if (user?.email) setEmail(user?.email);
			}
			// const respponse3 = await getUser();
			// if (respponse3?.status == 200) {
			// 	setName(respponse3?.data?.data?.name);
			// 	setEmail(respponse3?.data?.data?.email);
			// }
			if (response2?.success == true) {
				dispatch(setUser({
					sessionId: response2?.data?.id,
					keynoteFormsubmitted: false,
					masterclassFormsubmitted: false,
					advisoryFormsubmitted: false,
					coachingFormsubmitted: false,
				}))
				setHistory([]);
				setShowthirdScreen(true);
			}
		}
	}

	return (
		<>
			<div className={`fixed ${chatWindowVisible ? 'bottom-0 md:bottom-6 xl:bottom-14 top-0 md:top-auto right-0 md:right-4 xl:right-16': 'right-4 md:right-4 xl:right-16 bottom-6 md:bottom-6 xl:bottom-14'}  z-[90]`}>
				<div className="text-white flex items-end flex-col">
					{/* chat window */}
					<motion.div
						className={`${!chatWindowVisible ? "hidden": "block"} w-screen h-screen md:h-fit md:w-fit`}
					>
						{/* close btn */}
						<motion.div
							className="leading-none mb-1 ms-auto cursor-pointer w-fit hidden md:block"
							initial={{ opacity: 1, scale: 1 }}
							animate={!chatWindowVisible ? { rotate:  180, opacity: 0, scale: 0} : {rotate: 0, opacity: 1, scale: 1 }}
							transition={{ duration: 0.4, ease: "easeInOut" }}
							onClick={() => chatWindowAction(false)}
						>
							<IconX />
						</motion.div>
						<motion.div
							className="relative w-screen md:w-auto h-full"
							initial={{ opacity: 1, scale: 1, width: "100%", height: "100%" }}
							animate={!chatWindowVisible ? { opacity: 0, scale: 0, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "100%", height: "100%" }}
							transition={{ duration: 0.4, ease: "easeInOut" }}
						>
							<div className='absolute top-0 right-0 w-full h-full z-[1] hidden md:block'
								style={{
									background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)',
									filter: 'blur(22.5px)'
								}}
							>
							</div>
							<motion.div
								initial={{ opacity: 1, scale: 1, width: "100%", height: "100%" }}
								animate={!chatWindowVisible ? { opacity: 0, scale: 0, width: "100%", height: 0 } : { opacity: 1, scale: 1, width: "100%", height: "100%" }}
								transition={{ duration: 0.4, ease: "easeInOut" }}
								className="md:overflow-hidden bg-dark-100 relative z-[2] md:rounded-3xl h-[90vh] max-w-screen min-w-screen md:min-w-0 md:max-w-none md:!aspect-[424/615] md:h-[460px] md:min-h-[460px] xl:h-[560px] xl:min-h-[560px] 2xl:!h-[650px] 2xl:!min-h-[650px]"
							>
								<div className="h-full w-full relative">
									{/* first screen */}
									<div className="p-4 absolute top-0 left-0 h-full w-screen md:w-full md:h-full flex justify-center items-center">
										<img loading="lazy" decoding="async" src="/svg/chat_splash_screen.svg" alt="CARA AI - Dr. Jerome Joseph Brand Assistant Splash" title="CARA AI - Dr. Jerome Joseph Brand Assistant Splash" className="animate-fade" />
									</div>
									{/* Second Screen - Slides Left */}
										{showSecondScreen && (
											<motion.div
												initial={{ x: "100%", opacity:0 }}
												animate={{ x: 0, opacity:1 }}
												exit={{ x: "100%", opacity:0 }}
												transition={{ type: "easeInOut", duration: 0.5 }}
												className="p-4 absolute top-0 left-0 w-screen md:w-full h-full md:h-full inset-0 bg-dark-100"
											>
												<div className="relative h-[90vh] md:h-full z-0">
													<div className="flex justify-between flex-row items-center mb-4">
														<div className="flex items-center gap-3"><img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI Icon - Strategic Advisory" title="CARA AI Icon - Strategic Advisory" className='w-8 flex-shrink-0' /><span className="chat-gradient-text font-semibold">{" "}CARA</span></div>
														<button className="rounded-full bg-white text-black p-2 block md:hidden" onClick={() => chatWindowAction(false)} >
															<IconX className="leading-none text-sm h-5 w-5" />
														</button>
													</div>
													<div className="h-full pb-28 md:pb-14 relative z-0">
														<div className="h-full relative z-0 overflow-scroll no-scrollbar" data-lenis-prevent>
															<div className="text-2xl font-medium mt-0 2xl:mt-[10%]">
																Please enter your name
																and email
																{/* <span className="chat-gradient-text">
																	Ask whatever{" "}
																	<span className="!white-text-clip">you</span>
																</span> */}
																	{/* {" "}
																	want to help with. */}
															</div>
															<div className="py-4 pb-12 2xl:py-8 2xl:pb-12 text-sm">
																<div className="mb-1.5 text-xs"><label htmlFor="name" className="">Name</label></div>
																<input type="text" placeholder="Input your name" id="name" value={name} onChange={(e) => setName(() => e.target.value)} className="mb-4 w-full text-xs outline-none bg-[#1C1C1F] border border-[#27272B] px-2 py-2.5 rounded-lg" />
																<div className="mb-1.5 text-xs"><label htmlFor="name" className="">Email</label></div>
																<input type="text" placeholder="Input your email" id="email" value={email} onChange={(e) => setEmail(() => e.target.value)} className="w-full text-xs outline-none bg-[#1C1C1F] border border-[#27272B] px-2 py-2.5 rounded-lg" />
															</div>
															<div>
																Your name helps CARA guide you better. Your email? Just in case branding brilliance needs a follow-up. 😄
															</div>
														</div>
													</div>
													<button className="w-full absolute bottom-0 text-sm text-black font-semibold bg-white rounded-full py-3 px-4 disabled:bg-[#595959] disabled:text-black/60 z-10 disabled:cursor-not-allowed" disabled={stepThree} onClick={()=>handleThirdScreen()}>Continue</button>
												</div>
												<div className="md:hidden min-h-[10vh]">
												</div>
											</motion.div>
										)}
										{/* Third Screen - Slides Left */}
										{showthirdScreen && (
											<motion.div
												initial={{ x: "100%", opacity:0 }}
												animate={{ x: 0, opacity:1 }}
												exit={{ x: "100%", opacity:0 }}
												transition={{ type: "easeInOut", duration: 0.5 }}
												className="p-4 absolute top-0 left-0 w-screen h-full md:w-full md:h-full inset-0 bg-dark-100"
											>
												<div className="relative h-[90vh] md:h-full z-[1]">
													<div className="flex justify-between flex-row items-center mb-4">
														<div className="flex items-center gap-3"><img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI Icon - Strategic Advisory" title="CARA AI Icon - Strategic Advisory" className='w-8 flex-shrink-0' /><span className="chat-gradient-text font-semibold">{" "}CARA</span></div>
														<div className="flex gap-3 md:gap-0">
															<Button onClick={()=>initializeNewChat()} text="New Chat" size="small" customclassName="!py-2 !px-4" />
															{/* <button  onClick={()=>initializeNewChat()} className="rounded-full text-xs text-black font-semibold bg-white py-2 px-4">
																New Chat
															</button> */}
															<button className="rounded-full bg-white text-black p-2 block md:hidden" onClick={() => chatWindowAction(false)} >
																<IconX className="leading-none text-sm h-5 w-5" />
															</button>
														</div>
													</div>
			
													<div className="h-full">
														<div className="h-full pb-32 md:pb-24 relative z-0">
															<div ref={scrollableRef} className="overflow-scroll h-full relative z-0 no-scrollbar" data-lenis-prevent>
																{history.length == 0  &&
																	<>
																	{/* chat scrolling area her */}
																	<div className="text-xs font-medium my-8 md:my-0">
			Hi {name.split(" ")[0]}👋 I&apos;m <span className="chat-gradient-text font-semibold">{" "}CARA</span>, your Growth Partner at Dr. Jerome Joseph’s brand services—here to help with keynotes, masterclasses, coaching, or strategy to boost your impact.
																		{/* <span className="chat-gradient-text">
																			Ask whatever{" "}
																			<span className="!white-text-clip">you</span>
																		</span>
																			{" "}
																			want to help with. */}
																	</div>
																	<div className="py-3 2xl:py-4 text-sm">
																		<div className="grid grid-cols-1 gap-3">
																			{Qtemplates.map((item, index)=>(
																				<button key={`qtemplates_${index}`} onClick={()=>sendMessage(item.question)} className="relative group p-[0.5px]">
																					<div className="absolute left-0 top-0 w-full h-full z-1 rounded-xl opacity-90 !bg-white hidden group-hover:block"
																						style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 68.46%)'}}
																					>
																					</div>
																					<div className="!bg-white text-black border border-[#27272B] rounded-xl py-3 2xl:py-3 px-3 2xl:px-3 text-start flex flex-row items-center gap-2  relative z-10">
																						<img loading="lazy" decoding="async" src={`${item.icon}`} alt={`CARA AI Assistant - ${item.question}`} title={`CARA AI Assistant - ${item.question}`} className="w-6 group-hover:scale-105" />
																						<span className="text-[0.7rem] group-hover:scale-[1.008]">{item.question}</span>
																					</div>
																				</button>
																			))}
																		</div>
																	</div>
																	</>
																}
			
																{history.length > 0 &&
																	<div className="flex flex-col gap-3 text-[13px] pb-2">
																		{history.map((item, index) => {
																			if (item.role == "user") {
																				return (
																					<div key={`chat_${index}`} className={`bg-[#1C1C1F] border border-[#27272B] py-2 px-3 rounded-2xl rounded-tr-md self-end max-w-[80%]`}>
																						{item.content}
																					</div>
																				)
																			} else {
																				return (
																					<div key={`chat_${index}`} className="flex gap-1 flex-row items-start chat-response-container" >
																						<img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI Response" title="CARA AI Response" className="w-6" />
																						<div className="p-[1px] rounded-[15.5px] rounded-tl-[5.5px]  max-w-[86%]" style={{
																							background:'linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)'
																						}}>
																							<div className={`bg-[#1C1C1F] border border-[#27272B] py-2 px-3 rounded-2xl rounded-tl-md  self-start w-full h-full tracking-wide`} >
																								<BotResponse content={item.content} play0511={play0511} openPopup={openPopup} name={name} email={email} syntaxStyle={syntaxStyle} />
																							</div>
																						</div>
																					</div>
																				)
																			}
																		})}
																		{assistResponse && response.length == 0 &&
																			<>
																				<div className="flex gap-1 flex-row items-start">
																					<img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI is typing" title="CARA AI is typing" className="w-6 me-1" />
																					<div className="flex items-center justify-center h-6 space-x-1.5">
																						<div className="dot dot-1 w-1.5 h-3 rounded-full"
																							style={{
																								background:'linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)'
																							}}
																						></div>
																						<div className="dot dot-2 w-1.5 h-3 bg-blue-500 rounded-full"
																							style={{
																								background:'linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)'
																							}}
																						></div>
																						<div className="dot w-1.5 h-3 bg-blue-500 rounded-full"
																							style={{
																								background:'linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)'
																							}}
																						></div>
																					</div>
																				</div>
																			</>
																		}
																		{assistResponse && response.length != 0 &&
																			<>
																				<div className="flex gap-1 flex-row items-start chat-response-container" >
																					<img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI Response" title="CARA AI Response" className="w-6" />
																					<div className="p-[1px] rounded-[15.5px] rounded-tl-[5.5px]  max-w-[86%]" style={{
																						background:'linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)'
																					}}>
																						<div className={`bg-[#1C1C1F] border border-[#27272B] py-2 px-3 rounded-2xl rounded-tl-md  self-start w-full h-full tracking-wide`}>
																							<div className="markdown-content">
																							<ReactMarkdown>
																								{response}
																							</ReactMarkdown>
																							</div>
																						</div>
																					</div>
																				</div>
																			</>
																		}
																	</div>
																}
			
															</div>
														</div>
														<div className="w-full absolute bottom-0 text-sm flex gap-2">
																<input type="text" className="w-full p-3 px-3.5 rounded-full outline-none !bg-white !text-black border border-[#27272B] disabled:opacity-60 disabled:cursor-not-allowed" placeholder="Type your message here" value={message} onChange={(e) => setMessage(() => e.target.value)}
																	ref={inputRef}
																	onKeyDown={(e) => {
																		if (e.key === 'Enter') {
																			sendMessage();
																		}
																	}}
																	disabled={assistResponse}
																/>
																<button className={`rounded-full !bg-white border border-white h-[45.1px] w-[45.1px] min-h-[45.1px] min-w-[45.1px] disabled:opacity-60 disabled:cursor-not-allowed ${message == '' ? 'flex' :'hidden'} justify-center items-center`} onClick={()=>setAudioBoard((prev)=>!prev)} disabled={assistResponse} >
																	<img loading="lazy" decoding="async" src="/svg/microphone-black.svg" alt="Voice-to-Text with CARA AI" title="Voice-to-Text with CARA AI" className="" />
																</button>
																<button onClick={()=>sendMessage()} className={`rounded-full bg-[#ffffff] border border-[#ffffff] h-[45.1px] w-[45.1px] disabled:opacity-60 disabled:cursor-not-allowed min-h-[45.1px] min-w-[45.1px] ${message != '' ? 'flex' :'hidden'} flex justify-center items-center`} disabled={assistResponse}>
																	<img loading="lazy" decoding="async" src="/svg/send-3.svg" alt="Send message to CARA AI" title="Send message to CARA AI" className="" />
																</button>
														</div>
													</div>
													<motion.div
														className="absolute bottom-0 w-full h-full bg-black/50"
														initial={{ opacity: 0, zIndex:0, width: "100%", height: 0 }}
														animate={audioBoard ? { opacity: 1, zIndex:2, width: "100%", height: "100%" } : { opacity: 0, zIndex:0, width: "100%", height: 0 }}
														transition={{ duration: 0.4, type: "spring", damping: 25, stiffness: 300}}
														onClick={()=>setAudioBoard((prev)=>!prev)}
													></motion.div>
													<motion.div
														className="absolute bottom-0 w-full z-[5]"
														initial={{ y: "100%", opacity:0 }}
														transition={{ duration: 0.4, type: "spring", damping: 25, stiffness: 300}}
														animate={{ y: audioBoard ? "0%" : "100%", opacity: audioBoard ? 1 : 0 }}
													>
														<SpeechVoice SetingChats={SetingChats} audioBoard={audioBoard} />
													</motion.div>
												</div>
												<div className="md:hidden min-h-[10vh]">
												</div>
											</motion.div>
										)}
								</div>
							</motion.div>
						</motion.div>
					</motion.div>
					{/* info notification */}
					<motion.div className={`${notifyHidden ? "hidden": "block"} mb-2`}
						initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
						animate={notifyClosed ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
						transition={{
							duration: 0.4,
							ease: "easeInOut", // Elastic-like effect
						}}
					>
						{/* close btn */}
						<motion.div
							className="leading-none mb-1 ms-auto cursor-pointer w-fit"
							initial={{ opacity: 1, scale: 1 }}
							animate={notifyClosed ? { rotate:  180, opacity: 0, scale: 0} : {rotate: 0, opacity: 1, scale: 1 }}
							transition={{ duration: 0.4, ease: "easeInOut" }}
							// onClick={() => setNotifyClosed(!notifyClosed)}
							onClick={() => closeNotification()}
						>
							<IconX />
						</motion.div>
						<motion.div
							className="relative ms-4"
							initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
							animate={notifyClosed ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
							transition={{
								duration: 0.4,
								ease: "easeInOut", // Elastic-like effect
							}}
						>
							<div className='absolute top-0 right-0 w-full h-full z-[1]'
								style={{
									background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)',
									filter: 'blur(22.5px)'
								}}
							>
							</div>
							<motion.div className="relative z-[2] p-[1px] rounded-2xl rounded-br-none overflow-hidden"
								style={{
									background: 'linear-gradient(225deg, #EBF8FC, #7FB8EF, #5142F1, #1D1D29)'
								}}
								initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
								animate={notifyClosed ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
								transition={{
									duration: 0.4,
									ease: "easeInOut", // Elastic-like effect
								}}
								>
								<div className="max-w-[29rem] text-sm bg-dark-100 rounded-[15px] rounded-br-none p-4 flex gap-3 items-start">
									<img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI Notification" title="CARA AI Notification" className='w-6' />
									<div>
										{notificationMessage}
									</div>
								</div>
							</motion.div>
						</motion.div>
					</motion.div>
			
			
					{/* bot button */}
					<motion.div className='relative cursor-pointer z-[5] select-none flex-shrink-0'
						initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
						animate={chatWindowVisible ? { opacity: 0, scale: 0, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
						transition={{
							duration: 0.4,
							ease: "easeInOut",
						}}
						onClick={()=>chatWindowAction(true)}
					>
							<div className="w-full h-full flex-shrink-0 blur-[10px] absolute z-1 rounded-lg"
									style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)'}}
							>
							</div>
							<div className="md:min-w-[136px] 2xl:min-w-[160px] h-[47px] 2xl:h-[58.75px] px-1 flex-shrink-0 flex justify-center items-center
								rounded-lg border border-white/50 overflow-hidden relative z-2
								shadow-md backdrop-blur-[39px]"
									style={{
											background: 'linear-gradient(229deg, rgba(121, 174, 231, 0.70) 7.02%, rgba(73, 96, 167, 0.70) 25%, rgba(16, 16, 18, 0.70) 61.26%)',
											filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))'
									}}
								>
								<div className="flex w-full h-[39px] 2xl:h-[48.75px] px-2 py-[7px] justify-center items-center gap-[6px]
								flex-shrink-0 rounded-[5px] custom-gradient"
									style={{background: 'linear-gradient(215deg, #3B4F75 12.73%, #1B253E 40.36%, #101012 64.91%)'}}
								>
									<img loading="lazy" decoding="async" src="/svg/chat.svg" alt="CARA AI - Talk to Dr. Jerome Joseph AI Assistant" title="CARA AI - Talk to Dr. Jerome Joseph AI Assistant" className='w-6 2xl:w-7 h-auto flex-shrink-0 object-contain' />
								<div 
									className='max-md:hidden text-sm md:text-base 2xl:text-xl font-bold whitespace-nowrap leading-none'
									style={{
										background: "linear-gradient(180deg, #ECF9FD 12.87%, #516DB1 86.63%)",
										WebkitBackgroundClip: "text",
										WebkitTextFillColor: "transparent",
										color: "#ECF9FD"
									}}
								>
									CARA AI
								</div>
							</div>
							</div>
					</motion.div>
				</div>
			</div>
			<PopupOverlay isOpen={isPopupOpen} onClose={() => closePopup()}>
				<img loading="lazy" decoding="async" src={popupData.path} alt="Dr. Jerome Joseph Brand Resource Preview" title="Dr. Jerome Joseph Brand Resource Preview" className='max-w-7xl h-auto' />
			</PopupOverlay>
		</>
	)
}

export default Main;

const Qtemplates = [
	{
		icon: "/svg/isicon_microphone.svg",
		question: "Help me with a keynote for my event.",
	},
	{
		icon: "/svg/fluent_document.svg",
		question: "Organise a masterclass for my team.",
	},
	{
		icon: "/svg/fluent_color_people.svg",
		question: "Grow my personal brand.",
	},
	{
		icon: "/svg/fluent_handshake.svg",
		question: "Explore strategic advisory for our organisation.",
	},
	{
		icon: "/svg/stash_question.svg",
		question: "Not sure — guide me.",
	},
]

const BotResponse = ({ content, play0511, openPopup, name, email, syntaxStyle }) => {
	const buttonTypes = {
	mainButtons: [
		{ key: '{about_jerome}', text: 'About Jerome', path: `${Routespath.about}?chat=open` },
		{ key: '{contact_us}', text: 'Contact Us', path: `${Routespath.contact}?chat=open` },
		{ key: '{keynotes_list}', text: 'Keynotes', path: `${Routespath.keynotes}?chat=open` },
		{ key: '{masterclass_list}', text: 'Masterclasses', path: `${Routespath.masterclasses}?chat=open` },
		{ key: '{meeting_planners}', text: 'Meeting Planners', path: `${Routespath.meeting}?chat=open` },
		{ key: '{strategic_advisory}', text: 'Strategic Advisory', path: `${Routespath.strategicadvisory}?chat=open` },
		{ key: '{personal_brand_coaching}', text: 'Personal Branding Coaching', path: `${Routespath.personalbrandcoaching}?chat=open` },
		{ key: '{faq}', text: 'faqs', path: `${Routespath.meeting}?target=faqs&chat=open` },
		{ key: '{resources}', text: 'Downloadable Resources', path: `${Routespath.meeting}?target=downloadable_resources&chat=open`},
	],
	keynoteButtons: [
		{ key: '{keynote_brand_transformation}', text: 'Brand Transformation - Keynote', path: `${Routespath.keynotes}?keynote=keynote-brand-transformation&chat=open` },
		{ key: '{keynote_personal_branding}', text: 'Personal Branding - Keynote', path: `${Routespath.keynotes}?keynote=keynote-personal-branding&chat=open` },
		{ key: '{keynote_culture_leadership}', text: 'Culture Leadership - Keynote', path: `${Routespath.keynotes}?keynote=keynote-culture-leadership&chat=open` },
		{ key: '{keynote_customer_exp}', text: 'Customer Experience - Keynote', path: `${Routespath.keynotes}?keynote=keynote-customer-exp&chat=open` },
		{ key: '{keynote_sales_growth}', text: 'Sales Growth - Keynote', path: `${Routespath.keynotes}?keynote=keynote-sales-growth&chat=open` },
		{ key: '{keynote_ai_digital}', text: 'AI & Digital - Keynote', path: `${Routespath.keynotes}?keynote=keynote-ai-digital&chat=open` },
		{ key: '{keynote_motivation_series}', text: 'Motivation Series - Keynote', path: `${Routespath.keynotes}?keynote=keynote-motivation-series&chat=open`},
		{ key: '{keynote_storytelling}', text: 'Keynote Storytelling', path: `${Routespath.keynotes}?keynote=keynote-brand-transformation&chat=open`},
		{ key: '{keynote_brand_loyalty}', text: 'Keynote Brand Loyalty', path: `${Routespath.keynotes}?keynote=keynote-customer-exp&chat=open`},
		{ key: '{keynote_future_of_selling}', text: 'Keynote Future of Selling', path: `${Routespath.keynotes}?keynote=keynote-sales-growth&chat=open`},
		{ key: '{keynote_emotional_intelligence}', text: 'Keynote Emotional Intelligence', path: `${Routespath.keynotes}?keynote=keynote-brand-transformation&chat=open`},
		{ key: '{keynote_design_thinking}', text: 'Keynote Design Thinking', path: `${Routespath.keynotes}?keynote=keynote-ai-digital&chat=open`},
	],
	masterclassButtons: [
		{ key: '{masterclass_brand_transformation}', text: 'Brand Transformation - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-brand-transformation&chat=open` },
		{ key: '{masterclass_motivation}', text: 'Motivation - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-motivation&chat=open` },
		{ key: '{masterclass_ai_digital}', text: 'AI & Digital - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-ai-digital&chat=open` },
		{ key: '{masterclass_culture_transfer}', text: 'Culture Transfer - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-culture-transfer&chat=open` },
		{ key: '{masterclass_leadership}', text: 'Leadership - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-leadership&chat=open` },
		{ key: '{masterclass_personal_branding}', text: 'Personal Branding - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-personal-branding&chat=open` },
		{ key: '{masterclass_sales}', text: 'Sales - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-sales&chat=open` },
		{ key: '{masterclass_customer_experience}', text: 'Customer Experience - Masterclass', path: `${Routespath.masterclasses}?masterclass=masterclass-customer-experience&chat=open` },
		{ key: '{masterclass_storytelling}', text: 'Masterclass Storytelling', path: `${Routespath.masterclasses}?masterclass=masterclass-brand-transformation&chat=open` },
		{ key: '{masterclass_design_thinking}', text: 'Masterclass Design Thinking', path: `${Routespath.masterclasses}?masterclass=masterclass-brand-transformation&chat=open` },
		{ key: '{masterclass_digital_branding}', text: 'Masterclass Digital Branding', path: `${Routespath.masterclasses}?masterclass=masterclass-brand-transformation&chat=open` },
		{ key: '{masterclass_negotiation}', text: 'Masterclass Negotiation', path: `${Routespath.masterclasses}?masterclass=masterclass-sales&chat=open` },
		{ key: '{masterclass_linkedin}', text: 'Masterclass LinkedIn', path: `${Routespath.masterclasses}?masterclass=masterclass-sales&chat=open` },
		{ key: '{masterclass_executive_presence}', text: 'Masterclass Executive Presence', path: `${Routespath.masterclasses}?masterclass=masterclass-personal-branding&chat=open` },
		{ key: '{masterclass_service_culture}', text: 'Masterclass Service Culture', path: `${Routespath.masterclasses}?masterclass=masterclass-customer-experience&chat=open` },
		{ key: '{masterclass_manage_on_brand}', text: 'Masterclass Manage on Brand', path: `${Routespath.masterclasses}?masterclass=masterclass-customer-experience&chat=open` },
		{ key: '{masterclass_ai_future_work}', text: 'Masterclass AI Future Work', path: `${Routespath.masterclasses}?masterclass=masterclass-ai-digital&chat=open` },
	],
	downloadResources: [
		{ key: '{pdf_speaker_introduction}', text: 'Speaker introduction - PDF', path: `/assets/Speaker_Introduction.pdf` },
		{ key: '{pdf_strategic_advisory_brochure}', text: 'Strategic Advisory Brochure - pdf', path: `/assets/strategic_advisory_brochure.pdf` },
		{ key: '{pdf_keynote_brochure}', text: 'Keynote Brochure - pdf', path: `/assets/keynote_brochure.pdf` },
		{ key: '{pdf_masterclass_brochure}', text: 'Masterclass Brochure - pdf', path: `/assets/masterclass_brochure.pdf` },
		{ key: '{pdf_marketing_brochure}', text: 'Marketing Brochure - pdf', path: `/assets/jerome_joseph_8p_brochure.pdf` },
		{ key: '{pdf_personal_brand_coaching_brochure}', text: 'Personal Brand Coaching Brochure - pdf', path: `/assets/personal_brand_coaching_brochure.pdf` },
		{ key: '{pricing_packages}', text: 'See Fee Structure', path: `/assets/Corporate_Trainer_Fee.png` , type: 'image' },
	],
	forms:[
		{ key: '{keynotes_form}' },
		{ key: '{masterclass_form}' },
		{ key: '{coaching_form}' },
		{ key: '{advisory_form}' },
		{ key: '{all_form}' },
	]
	};

	const cleanContent = () => {
	let cleaned = content;
	
	Object.values(buttonTypes).flat().forEach(({ key }) => {
		cleaned = cleaned.replace(key, '');
	});
	
	// Remove empty patterns
	const emptyPatterns = ['Use key:', '""', "''", "()", "( )", "(  )", "{}", "{ }", "{  }"];
	emptyPatterns.forEach(pattern => {
		cleaned = cleaned.replace(pattern, '');
	});
	
	return cleaned;
	};

	const activeButtons = {};
	Object.entries(buttonTypes).forEach(([type, buttons]) => {
	activeButtons[type] = buttons.filter(({ key }) => content.includes(key));
	});

	const [formData, setFormData] = useState({
		name: name,
		email: email,
		audience_size: '',
		profile: '',
		event_type: '',
		location: '',
		event_date: '',
		duration: '',
		message: '',
		complexity: '',
		touchpoints: '',
		engagement_type: '',
		coaching_goal: '',
		preferred_format: '',
		helpType: '',
		phoneNumber: '',
	});
	
	const [errors, setErrors] = useState({
		name: '',
		email: '',
		audience_size: '',
		profile: '',
		event_type: '',
		location: '',
		event_date: '',
		duration: '',
		message: '',
		complexity: '',
		touchpoints: '',
		engagement_type: '',
		coaching_goal: '',
		preferred_format: '',
		helpType: '',
		phoneNumber: '',
	});

	const dispatch = useDispatch();
	const user = useSelector((state) => state.user) || null;

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState("");
	const [showKeynoteSuccess, setShowKeynoteSuccess] = useState(user?.keynoteFormsubmitted || false);
	const [showMasterclassSuccess, setShowMasterclassSuccess] = useState(user?.masterclassFormsubmitted || false);
	const [showAdvisorySuccess, setShowAdvisorySuccess] = useState(user?.advisoryFormsubmitted || false);
	const [showCoachingSuccess, setShowCoachingSuccess] = useState(user?.coachingFormsubmitted || false);
	const [showAllFormSuccess, setShowAllFormSuccess] = useState(user?.allFormsubmitted || false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value
		});
		
		// Clear error when user types
		if (errors[name]) {
			setErrors({
				...errors,
				[name]: ''
			});
		}
	};
	
	const validateEmail = (email) => {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	};

	const { createContact } = useContactService();
	
	// const validateForm = () => {
	// 	let isValid = true;
	// 	const newErrors = { ...errors };
		
	// 	// Validate name
	// 	if (!formData.name.trim()) {
	// 		newErrors.name = "Name is required";
	// 		isValid = false;
	// 	} else {
	// 		newErrors.name = "";
	// 	}
		
	// 	// Validate email
	// 	if (!formData.email.trim()) {
	// 		newErrors.email = "Email is required";
	// 		isValid = false;
	// 	} else if (!validateEmail(formData.email)) {
	// 		newErrors.email = "Please enter a valid email address";
	// 		isValid = false;
	// 	} else {
	// 		newErrors.email = "";
	// 	}
		
	// 	// Validate message
	// 	if (!formData.message.trim()) {
	// 		newErrors.message = "Message is required";
	// 		isValid = false;
	// 	} else {
	// 		newErrors.message = "";
	// 	}
		
	// 	setErrors(newErrors);
	// 	return isValid;
	// };
	
	const validateKeynoteForm = () => {
		let isValid = true;
		const newErrors = { ...errors };
		
		if (!formData.audience_size.trim()) {
			newErrors.audience_size = "Audience size is required";
			isValid = false;
		} else {
			newErrors.audience_size = "";
		}

		if (!formData.profile.trim()) {
			newErrors.profile = "Profile is required";
			isValid = false;
		} else {
			newErrors.profile = "";
		}

		if (!formData.event_type.trim()) {
			newErrors.event_type = "Event type is required";
			isValid = false;
		} else {
			newErrors.event_type = "";
		}

		if (!formData.location.trim()) {
			newErrors.location = "Location is required";
			isValid = false;
		} else {
			newErrors.location = "";
		}

		if (!formData.event_date.trim()) {
			newErrors.event_date = "Event date is required";
			isValid = false;
		} else {
			newErrors.event_date = "";
		}

		if (!formData.duration.trim()) {
			newErrors.duration = "Duration is required";
			isValid = false;
		} else {
			newErrors.duration = "";
		}

		setErrors(newErrors);
		return isValid;
	};
	
	const validateAdvisoryForm = () => {
		let isValid = true;
		const newErrors = { ...errors };
		
		if (!formData.complexity.trim()) {
			newErrors.complexity = "Complexity is required";
			isValid = false;
		} else {
			newErrors.complexity = "";
		}
		
		if (!formData.touchpoints.trim()) {
			newErrors.touchpoints = "Touchpoints is required";
			isValid = false;
		} else {
			newErrors.touchpoints = "";
		}
		
		if (!formData.engagement_type.trim()) {
			newErrors.engagement_type = "Engagement type is required";
			isValid = false;
		} else {
			newErrors.engagement_type = "";
		}
		
		setErrors(newErrors);
		return isValid;
	}

	const validateCoachingForm = () => {
		let isValid = true;
		const newErrors = { ...errors };
		
		// Validate name
		if (!formData.name.trim()) {
			newErrors.name = "Name is required";
			isValid = false;
		} else {
			newErrors.name = "";
		}
		
		// Validate email
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
			isValid = false;
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Please enter a valid email address";
			isValid = false;
		} else {
			newErrors.email = "";
		}
		
		// Validate coaching goal
		if (!formData.coaching_goal.trim()) {
			newErrors.coaching_goal = "Coaching goal is required";
			isValid = false;
		} else {
			newErrors.coaching_goal = "";
		}
		
		if (!formData.preferred_format.trim()) {
			newErrors.preferred_format = "Preferred format is required";
			isValid = false;
		} else {
			newErrors.preferred_format = "";
		}
		
		setErrors(newErrors);
		return isValid;
	}

	const validateAllForm = () => {
		let isValid = true;
		const newErrors = { ...errors };
		
		// Validate name
		if (!formData.name.trim()) {
			newErrors.name = "Name is required";
			isValid = false;
		} else {
			newErrors.name = "";
		}
		
		// Validate email
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
			isValid = false;
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Please enter a valid email address";
			isValid = false;
		} else {
			newErrors.email = "";
		}
		
		// Validate helpType
		if (!formData.helpType.trim()) {
			newErrors.helpType = "Service is required";
			isValid = false;
		} else {
			newErrors.helpType = "";
		}
		
		setErrors(newErrors);
		return isValid;
	}

	const sendDatatoContact = async (form_type) => {
		let formData2 = {
			fullName: formData.name,
			email: formData.email,
			audience_size: formData.audience_size,
			type: form_type,
			profile: formData.profile,
			event_type: formData.event_type || formData.preferred_format || formData.engagement_type,
			event_location: formData.location || formData.touchpoints,
			event_date: formData.event_date,
			event_duration: formData.duration,
			event_description: formData.message || formData.complexity || formData.coaching_goal,
			message: formData.message,
			phoneNumber: formData.phoneNumber,
			helpType: formData.helpType,
		}
		const res = await createContact(formData2);
		return Boolean(res?.data?.success);
	}

	const handleSubmitKeynote = async (e) => {
		e.preventDefault();
		
		if (validateKeynoteForm()) {
			setIsSubmitting(true);
			setSubmitError("");
			const saved = await sendDatatoContact('keynotes_form')
			setIsSubmitting(false);
			if (!saved) {
				setSubmitError("Sorry, we couldn't send your enquiry. Please try again or email jerome@jeromejoseph.com.");
				return;
			}
			setShowKeynoteSuccess(true);
			dispatch(setUser({
				keynoteFormsubmitted: true,
			}))
		}
	}

	const handleSubmitMasterclass = async (e) => {
		e.preventDefault();

		if (validateKeynoteForm()) {
			setIsSubmitting(true);
			setSubmitError("");
			const saved = await sendDatatoContact('masterclass_form')
			setIsSubmitting(false);
			if (!saved) {
				setSubmitError("Sorry, we couldn't send your enquiry. Please try again or email jerome@jeromejoseph.com.");
				return;
			}
			setShowMasterclassSuccess(true);
			dispatch(setUser({
				masterclassFormsubmitted: true,
			}))
		}
	}

	const handleSubmitAdvisory = async (e) => {
		e.preventDefault();

		if (validateAdvisoryForm()) {
			setIsSubmitting(true);
			setSubmitError("");
			const saved = await sendDatatoContact('advisory_form')
			setIsSubmitting(false);
			if (!saved) {
				setSubmitError("Sorry, we couldn't send your enquiry. Please try again or email jerome@jeromejoseph.com.");
				return;
			}
			setShowAdvisorySuccess(true);
			dispatch(setUser({
				advisoryFormsubmitted: true,
			}))
		}
	}

	const handleSubmitCoaching = async (e) => {
		e.preventDefault();

		if (validateCoachingForm()) {
			setIsSubmitting(true);
			setSubmitError("");
			const saved = await sendDatatoContact('coaching_form')
			setIsSubmitting(false);
			if (!saved) {
				setSubmitError("Sorry, we couldn't send your enquiry. Please try again or email jerome@jeromejoseph.com.");
				return;
			}
			setShowCoachingSuccess(true);
			dispatch(setUser({
				coachingFormsubmitted: true,
			}))
		}
	}
	
	const handleSubmitAllForm = async (e) => {
		e.preventDefault();
		if (validateAllForm()) {
			setIsSubmitting(true);
			setSubmitError("");
			const saved = await sendDatatoContact('all_forms')
			setIsSubmitting(false);
			if (!saved) {
				setSubmitError("Sorry, we couldn't send your enquiry. Please try again or email jerome@jeromejoseph.com.");
				return;
			}
			setShowAllFormSuccess(true);
			dispatch(setUser({
				// allFormsubmitted: true,
			}))
		}
	}

	return (
	<>
		<div className="markdown-content">
		<ReactMarkdown>
			{cleanContent()}
		</ReactMarkdown>
		</div>
		<div className="flex gap-2 flex-wrap mt-2">
		{activeButtons.forms.map((button) => {
			if (button.key.includes('keynotes_form')) {
				return (
					<div key={button.key} className="bg-[#1C1C1F] border border-[#3434cd] rounded-2xl p-4 text-white relative overflow-hidden w-full space-y-3">
						{showKeynoteSuccess && (
							<div className="inset-0 bg-[#1C1C1F] flex flex-col items-center justify-center py-4 px-4 z-10">
								<div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
									<IconCheck size={32} className="text-green-500" />
								</div>
								<h3 className="text-xl font-semibold mb-2">Thank You!</h3>
								<p className="text-white/70 text-center mb-6">Your message has been sent successfully.</p>
							</div>
						)}
						{!showKeynoteSuccess && (
							<>
							<div className="space-y-1">
								<label htmlFor="audience_size" className="text-sm text-white/70 block mb-1">Audience Size</label>
								<input 
									type="text" 
									id="audience_size" 
									name="audience_size"
									value={formData.audience_size}
									onChange={handleChange}
									placeholder="Audience size" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.audience_size && <p className="text-red-500 text-xs mt-1">{errors.audience_size}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="profile" className="text-sm text-white/70 block mb-1">Profile</label>
								<input 
									type="text" 
									id="profile" 
									name="profile"
									value={formData.profile}
									onChange={handleChange}
									placeholder="Profile" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.profile && <p className="text-red-500 text-xs mt-1">{errors.profile}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="event_type" className="text-sm text-white/70 block mb-1">Event Type</label>
								<div className="flex items-center gap-4">
									{['Virtual', 'Hybrid', 'Live'].map((option) => (
										<label key={option} className="flex items-center space-x-2 cursor-pointer">
											<input
												type="radio"
												name="event_type"
												id={`event_type_${option.toLowerCase()}`}
												value={option.toLowerCase()}
												checked={formData.event_type === option.toLowerCase()}
												onChange={handleChange}
												className="form-radio h-4 w-4 text-[#71A3EE] bg-[#1C1C1F] border-[#27272B] focus:ring-[#71A3EE]"
											/>
											<span className="text-sm text-white/80">{option}</span>
										</label>
									))}
								</div>
								{errors.event_type && <p className="text-red-500 text-xs mt-1">{errors.event_type}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="location" className="text-sm text-white/70 block mb-1">Location</label>
								<input 
									type="text" 
									id="location" 
									name="location"
									value={formData.location}
									onChange={handleChange}
									placeholder="Location" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="event_date" className="text-sm text-white/70 block mb-1">Date</label>
								<input
									type="date"
									id="event_date"
									name="event_date"
									value={formData.event_date}
									onChange={handleChange}
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] text-white transition-colors !appearance-none"
								/>
								{errors.event_date && <p className="text-red-500 text-xs mt-1">{errors.event_date}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="duration" className="text-sm text-white/70 block mb-1">Duration</label>
								<input
									type="text"
									id="duration"
									name="duration"
									value={formData.duration}
									onChange={handleChange}
									placeholder="e.g., 1 hour, Half-day"
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] text-white transition-colors"
								/>
								{errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
							</div>
							{submitError && <p className="text-red-500 text-xs mt-1">{submitError}</p>}
							<Button 
								size="small" 
								onClick={handleSubmitKeynote}
								customclassName="!py-2 !px-4 !w-full"
								disabled={isSubmitting}
							>
								{isSubmitting ? (
									<div className="flex items-center gap-2 justify-center">
										<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										Submitting...
									</div>
								) : "Submit"}
							</Button>
							</>
						)}
					</div>
				)
			}
			
			if (button.key.includes('masterclass_form') ) {
				return (
					<div key={button.key} className="bg-[#1C1C1F] border border-[#3434cd] rounded-2xl p-4 text-white relative overflow-hidden w-full space-y-3">
						{showMasterclassSuccess && (
							<div className="inset-0 bg-[#1C1C1F] flex flex-col items-center justify-center py-4 px-4 z-10">
								<div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
									<IconCheck size={32} className="text-green-500" />
								</div>
								<h3 className="text-xl font-semibold mb-2">Thank You!</h3>
								<p className="text-white/70 text-center mb-6">Your message has been sent successfully.</p>
							</div>
						)}
						{!showMasterclassSuccess && (
							<>
							<div className="space-y-1">
								<label htmlFor="audience_size" className="text-sm text-white/70 block mb-1">Audience Size</label>
								<input 
									type="text" 
									id="audience_size" 
									name="audience_size"
									value={formData.audience_size}
									onChange={handleChange}
									placeholder="Audience size" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.audience_size && <p className="text-red-500 text-xs mt-1">{errors.audience_size}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="profile" className="text-sm text-white/70 block mb-1">Profile</label>
								<input 
									type="text" 
									id="profile" 
									name="profile"
									value={formData.profile}
									onChange={handleChange}
									placeholder="Profile" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.profile && <p className="text-red-500 text-xs mt-1">{errors.profile}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="event_type" className="text-sm text-white/70 block mb-1">Event Type</label>
								<div className="flex items-center gap-4">
									{['Virtual', 'Hybrid', 'Live'].map((option) => (

										<label key={option} className="flex items-center space-x-2 cursor-pointer">
											<input
												type="radio"
												name="event_type"
												id={`event_type_${option.toLowerCase()}`}
												value={option.toLowerCase()}
												checked={formData.event_type === option.toLowerCase()}
												onChange={handleChange}
												className="form-radio h-4 w-4 text-[#71A3EE] bg-[#1C1C1F] border-[#27272B] focus:ring-[#71A3EE]"
											/>
											<span className="text-sm text-white/80">{option}</span>
										</label>
									))}
								</div>
								{errors.event_type && <p className="text-red-500 text-xs mt-1">{errors.event_type}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="location" className="text-sm text-white/70 block mb-1">Location</label>
								<input 
									type="text" 
									id="location" 
									name="location"
									value={formData.location}
									onChange={handleChange}
									placeholder="Location" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="event_date" className="text-sm text-white/70 block mb-1">Date</label>
								<input
									type="date"
									id="event_date"
									name="event_date"
									value={formData.event_date}
									onChange={handleChange}
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] text-white transition-colors !appearance-none"
								/>
								{errors.event_date && <p className="text-red-500 text-xs mt-1">{errors.event_date}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="duration" className="text-sm text-white/70 block mb-1">Duration</label>
								<input
									type="text"
									id="duration"
									name="duration"
									value={formData.duration}
									onChange={handleChange}
									placeholder="e.g., 1 hour, Half-day"
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] text-white transition-colors"
								/>
								{errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
							</div>
							{submitError && <p className="text-red-500 text-xs mt-1">{submitError}</p>}
							<Button 
								size="small" 
								onClick={handleSubmitMasterclass}
								customclassName="!py-2 !px-4 !w-full"
								disabled={isSubmitting}
							>
								{isSubmitting ? (
									<div className="flex items-center gap-2 justify-center">
										<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										Submitting...
									</div>
								) : "Submit"}
							</Button>
							</>
						)}
					</div>
				)
			}
			
			if (button.key.includes('coaching_form')) {
				return (
					<div key={button.key} className="bg-[#1C1C1F] border border-[#3434cd] rounded-2xl p-4 text-white relative overflow-hidden w-full space-y-3">
						{showCoachingSuccess && (
							<div className="inset-0 bg-[#1C1C1F] flex flex-col items-center justify-center py-4 px-4 z-10">
								<div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
									<IconCheck size={32} className="text-green-500" />
								</div>
								<h3 className="text-xl font-semibold mb-2">Thank You!</h3>
								<p className="text-white/70 text-center mb-6">Your message has been sent successfully.</p>
							</div>
						)}
						{!showCoachingSuccess && (
							<>
								{/* Coaching Goal */}
								<div className="space-y-1">
									<label htmlFor="coaching_goal" className="text-sm text-white/70 block mb-1">
										What you’d like to achieve from the coaching
									</label>
									<textarea
										id="coaching_goal"
										name="coaching_goal"
										rows="3"
										value={formData.coaching_goal}
										onChange={handleChange}
										placeholder="Your coaching goals or areas of focus..."
										className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
									></textarea>
									{errors.coaching_goal && <p className="text-red-500 text-xs mt-1">{errors.coaching_goal}</p>}
								</div>
							
								{/* Preferred Format (Radio Buttons) */}
								<div className="space-y-1">
									<label htmlFor="preferred_format" className="text-sm text-white/70 block mb-1">
										Preferred Format
									</label>
									<div className="flex items-center gap-4">
										{['Virtual', 'In-Person'].map((option) => (
											<label key={option} className="flex items-center space-x-2 cursor-pointer">
												<input
													type="radio"
													name="preferred_format"
													value={option.toLowerCase()}
													checked={formData.preferred_format === option.toLowerCase()}
													onChange={handleChange}
													className="form-radio h-4 w-4 text-[#71A3EE] bg-[#1C1C1F] border-[#27272B] focus:ring-[#71A3EE]"
												/>
												<span className="text-sm text-white/80">{option}</span>
											</label>
										))}
									</div>
									{errors.preferred_format && <p className="text-red-500 text-xs mt-1">{errors.preferred_format}</p>}
								</div>
							
								{/* Name */}
								<div className="space-y-1">
									<label htmlFor="name" className="text-sm text-white/70 block mb-1">Your Name</label>
									<input
										type="text"
										id="name"
										name="name"
										value={formData.name}
										onChange={handleChange}
										placeholder="Full Name"
										className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
									/>
									{errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
								</div>
							
								{/* Email */}
								<div className="space-y-1">
									<label htmlFor="email" className="text-sm text-white/70 block mb-1">Your Email</label>
									<input
										type="email"
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="you@example.com"
										className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
									/>
									{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
								</div>
								{submitError && <p className="text-red-500 text-xs mt-1">{submitError}</p>}
								<Button 
									size="small" 
									onClick={handleSubmitCoaching}
									customclassName="!py-2 !px-4 !w-full"
									disabled={isSubmitting}
								>
									{isSubmitting ? (
										<div className="flex items-center gap-2 justify-center">
											<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Submitting...
										</div>
									) : "Submit"}
								</Button>
							</>
						)}
					</div>
				)
			}
			
			if (button.key.includes('advisory_form')) {
				return (
					<div key={button.key} className="bg-[#1C1C1F] border border-[#3434cd] rounded-2xl p-4 text-white relative overflow-hidden w-full space-y-3">
						{showAdvisorySuccess && (
							<div className="inset-0 bg-[#1C1C1F] flex flex-col items-center justify-center py-4 px-4 z-10">
								<div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
									<IconCheck size={32} className="text-green-500" />
								</div>
								<h3 className="text-xl font-semibold mb-2">Thank You!</h3>
								<p className="text-white/70 text-center mb-6">Your message has been sent successfully.</p>
							</div>
						)}
						{!showAdvisorySuccess && (
							<>
								<div className="space-y-1">
									<label htmlFor="complexity" className="text-sm text-white/70 block mb-1">
										Complexity and Depth of Engagement
									</label>
									<textarea
										id="complexity"
										name="complexity"
										rows="3"
										value={formData.complexity}
										onChange={handleChange}
										placeholder="Describe the level of engagement required..."
										className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
									></textarea>
									{errors.complexity && <p className="text-red-500 text-xs mt-1">{errors.complexity}</p>}
								</div>
							
								{/* Duration and Frequency of Touchpoints */}
								<div className="space-y-1">
									<label htmlFor="touchpoints" className="text-sm text-white/70 block mb-1">
										Duration and Frequency of Touchpoints
									</label>
									<input
										type="text"
										id="touchpoints"
										name="touchpoints"
										value={formData.touchpoints}
										onChange={handleChange}
										placeholder="e.g. Weekly 1-hour sessions for 6 months"
										className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
									/>
									{errors.touchpoints && <p className="text-red-500 text-xs mt-1">{errors.touchpoints}</p>}
								</div>
							
								{/* Type of Advisory Engagement */}
								<div className="space-y-1">
									<label htmlFor="engagement_type" className="text-sm text-white/70 block mb-1">
										Type of Engagement
									</label>
									<div className="flex gap-2 flex-col">
										{['Strategic Consulting', 'Facilitation', 'Long-Term Planning'].map((option) => (
											<label key={option} className="flex items-center space-x-2 cursor-pointer">
												<input
													type="radio"
													name="engagement_type"
													value={option.toLowerCase().replace(/ /g, '-')}
													checked={formData.engagement_type === option.toLowerCase().replace(/ /g, '-')}
													onChange={handleChange}
													className="form-radio h-4 w-4 text-[#71A3EE] bg-[#1C1C1F] border-[#27272B] focus:ring-[#71A3EE]"
												/>
												<span className="text-sm text-white/80">{option}</span>
											</label>
										))}
									</div>
									{errors.engagement_type && <p className="text-red-500 text-xs mt-1">{errors.engagement_type}</p>}
								</div>
								{submitError && <p className="text-red-500 text-xs mt-1">{submitError}</p>}
								<Button 
									size="small" 
									onClick={handleSubmitAdvisory}
									customclassName="!py-2 !px-4 !w-full"
									disabled={isSubmitting}
								>
									{isSubmitting ? (
										<div className="flex items-center gap-2 justify-center">
											<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Submitting...
										</div>
									) : "Submit"}
								</Button>
							</>
						)}
					</div>
				)
			}
			
			if (button.key.includes('all_form')) {
				return (
					<div key={button.key} className="bg-[#1C1C1F] border border-[#3434cd] rounded-2xl p-4 text-white relative overflow-hidden w-full space-y-3">
						{showAllFormSuccess && (
							<div className="inset-0 bg-[#1C1C1F] flex flex-col items-center justify-center py-4 px-4 z-10">
								<div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
									<IconCheck size={32} className="text-green-500" />
								</div>
								<h3 className="text-xl font-semibold mb-2">Thank You!</h3>
								<p className="text-white/70 text-center mb-6">Your message has been sent successfully.</p>
							</div>
						)}
						{!showAllFormSuccess && (
							<>
							<div className="space-y-1">
								<label htmlFor="name" className="text-sm text-white/70 block mb-1">Your Name</label>
								<input 
									type="text" 
									id="name" 
									name="name"
									value={formData.name}
									onChange={handleChange}
									placeholder="Name" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="email" className="text-sm text-white/70 block mb-1">Your Email</label>
								<input 
									type="text" 
									id="email" 
									name="email"
									value={formData.email}
									onChange={handleChange}
									placeholder="Email" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
							</div>
							<div className="space-y-1">
								<label htmlFor="phoneNumber" className="text-sm text-white/70 block mb-1">Your Contact (Optional)</label>
								<input 
									type="text" 
									id="phoneNumber" 
									name="phoneNumber"
									value={formData.phoneNumber}
									onChange={handleChange}
									placeholder="Contact No" 
									className="w-full text-sm outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors" 
								/>
								{errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
							</div>
							
							<div className="space-y-1">
								<label htmlFor="helpType" className="text-sm text-white/70 block mb-1">
									Service:
								</label>
								<div className="flex gap-2 flex-col">
									{['Keynotes', 'Masterclasses', 'Coaching', 'Strategic Advisory'].map((option) => (
										<label key={option} className="flex items-center space-x-2 cursor-pointer">
											<input
												type="radio"
												name="helpType"
												value={option.toLowerCase().replace(/ /g, '-')}
												checked={formData.helpType === option.toLowerCase().replace(/ /g, '-')}
												onChange={handleChange}
												className="form-radio h-4 w-4 text-[#71A3EE] bg-[#1C1C1F] border-[#27272B] focus:ring-[#71A3EE]"
											/>
											<span className="text-sm text-white/80">{option}</span>
										</label>
									))}
								</div>
								{errors.helpType && <p className="text-red-500 text-xs mt-1">{errors.helpType}</p>}
							</div>
							
							<div className="space-y-1">
								<label htmlFor="coaching_goal" className="text-sm text-white/70 block mb-1">
									Details (Optional)
								</label>
								<textarea
									id="coaching_goal"
									name="coaching_goal"
									rows="3"
									value={formData.coaching_goal}
									onChange={handleChange}
									placeholder="Your coaching goals or areas of focus..."
									className="w-full text-sm text-white outline-none bg-[#1C1C1F] border-[#27272B] border px-3 py-2.5 rounded-lg hover:border-[#71A3EE] transition-colors"
								></textarea>
								{errors.coaching_goal && <p className="text-red-500 text-xs mt-1">{errors.coaching_goal}</p>}
							</div>
							{submitError && <p className="text-red-500 text-xs mt-1">{submitError}</p>}
							<Button 
								size="small" 
								onClick={handleSubmitAllForm}
								customclassName="!py-2 !px-4 !w-full"
								disabled={isSubmitting}
							>
								{isSubmitting ? (
									<div className="flex items-center gap-2 justify-center">
										<svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										Submitting...
									</div>
								) : "Submit"}
							</Button>
							</>
						)}
					</div>
				)
			}
			
			// console.log(button.key);
			
			return <></>
		})}
		
		{activeButtons.mainButtons.map((button) => (
			<Link key={button.key} to={button.path} prefetch="intent" onClick={() => play0511()}>
			<Button 
				text={button.text} 
				size="small" 
				customclassName="!py-1 !px-3 !text-xs !font-medium !uppercase" 
			/>
			</Link>
		))}
		{activeButtons.keynoteButtons.map((button) => (
			<Link key={button.key} to={button.path} prefetch="intent" onClick={() => play0511()}>
			<Button 
				text={button.text} 
				size="small" 
				customclassName="!py-1 !px-3 !text-xs !font-medium !uppercase" 
			/>
			</Link>
		))}
		{activeButtons.masterclassButtons.map((button) => (
			<Link key={button.key} to={button.path} prefetch="intent" onClick={() => play0511()}>
			<Button 
				text={button.text} 
				size="small" 
				customclassName="!py-1 !px-3 !text-xs !font-medium !uppercase" 
			/>
			</Link>
		))}
		{activeButtons.downloadResources.map((button) => {
			if (button.path === '') return null;
			
			if (button.type === 'image') {
				return <Button key={button.key} text={button.text} onClick={() => openPopup(button)} size="small" customclassName="!py-1 !px-3 !text-xs !font-medium !uppercase"  />;
			}
			
			return (
			<a key={button.key} href={button.path} download target="_blank" rel="noreferrer" onClick={() => play0511()}>
				<Button 
					text={button.text} 
					size="small" 
					customclassName="!py-1 !px-3 !text-xs !font-medium !uppercase" 
				/>
			</a>
			)
		})}
		</div>
	</>
	);
};