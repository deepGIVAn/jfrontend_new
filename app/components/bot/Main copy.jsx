// import React from 'react'
import { motion } from "framer-motion";
import { IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useBotService } from "../../services/botService";

const Main = () => {
	const { intialiseChat, chat } = useBotService();

	const [notihidden, setNotiHidden] = useState(true);
	const [rotated, setRotated] = useState(true);

	const [chatHidden, setChatHidden] = useState(true);
	const [chatvisible, setChatVisible] = useState(false);

	const [showSecondScreen, setShowSecondScreen] = useState(false);
	const [showthirdScreen, setShowthirdScreen] = useState(false);
	
	const [message, setMessage] = useState("");

	useEffect(()=>{
		if (rotated) {
			setTimeout(()=>{
				setNotiHidden(true);
			},400)
		}
	},[rotated])

	useEffect(()=>{
		setTimeout(()=>{
			setNotiHidden(false);
			setRotated(false);
			console.log("rotated");
		}, 4000)
	},[])

	// const chatting = async() =>{
	// 	const response = await chat({message:"hi", lang:"english"});
	// 	console.log(response, "response from chat");
	// }
	
	// useEffect(()=>{
	//   if (chatvisible) {
	//     setTimeout(()=>{
	//       setChatHidden(false);
	//       setNotiHidden(true);
	//     },1)
	//     setTimeout(()=> {
	//       setShowSecondScreen(true);
	//     }, 1000)
	//   } else {
	//     setTimeout(()=>{
	//       setShowSecondScreen(false);
	//     }, 400)
	//   }
	// },[chatvisible])
	
	const ChatWindow = (params) => {
		setChatVisible(params)
		if (params) {
			setTimeout(()=>{
				setChatHidden(false);
				setNotiHidden(true);
			},1)
			setTimeout(()=> {
				setShowSecondScreen(true);
			}, 800)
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
	
	const handleThirdScreen = () => {
		setShowthirdScreen(true)
	}

	const [lang, setLang] = useState("english");
	const [name, setName] = useState("");
	const [stepThree, setStepThree] = useState(true);
	
	useEffect(()=>{
		if(lang != "" && name != ""){
			setStepThree(false);
		} else {
			setStepThree(true)
		}
	},[lang, name])

	return (
		<div className='text-white flex items-end flex-col'>
			{/* chat window */}
			<motion.div
				className={`${chatHidden ? "hidden": "block"}`}
			>
				{/* close btn */}
				<motion.div
					className="leading-none mb-1 ms-auto cursor-pointer w-fit"
					initial={{ opacity: 1, scale: 1 }}
					animate={!chatvisible ? { rotate:  180, opacity: 0, scale: 0} : {rotate: 0, opacity: 1, scale: 1 }}
					transition={{ duration: 0.4, ease: "easeInOut" }}
					onClick={() => ChatWindow(false)}
				>
					<IconX />
				</motion.div>
				<motion.div
					className="relative"
					initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
					animate={!chatvisible ? { opacity: 0, scale: 0, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
					transition={{ duration: 0.4, ease: "easeInOut" }}
				>
					<div className='absolute top-0 right-0 w-full h-full z-[1]'
						style={{
							background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)',
							filter: 'blur(22.5px)'
						}}
					>
					</div>
					<motion.div
						initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
						animate={!chatvisible ? { opacity: 0, scale: 0, width: "auto", height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
						transition={{ duration: 0.4, ease: "easeInOut" }}
						className="overflow-hidden bg-dark-100 relative z-[2] rounded-3xl !aspect-[393/615] h-[450px] min-h-[450px] 2xl:!h-[500px] 2xl:!min-h-[450px]"
					>
						<div className="overflow-hidden h-full w-full relative">
							{/* first screen */}
							<div className="p-4 absolute top-0 left-0 w-full h-full flex justify-center items-center">
								<img src="/svg/chat_splash_screen.svg" alt="" className="animate-fade" />
							</div>

							{/* Second Screen - Slides Left */}
								{showSecondScreen && (
									<motion.div
										initial={{ x: "100%", opacity:0 }}
										animate={{ x: 0, opacity:1 }}
										exit={{ x: "100%", opacity:0 }}
										transition={{ type: "easeInOut", duration: 0.5 }}
										className="p-4 absolute top-0 left-0 w-full h-full inset-0 bg-dark-100"
									>
										<div className="relative h-full z-0">
											<img src="/svg/chat.svg" alt="" className='w-8 mb-4' />

											<div className="h-full pb-14 relative z-0">
												<div className="h-full relative z-0 overflow-scroll no-scrollbar" data-lenis-prevent>
													<div className="text-2xl font-medium mt-0 2xl:mt-[10%]">
														<span className="chat-gradient-text">
															Ask whatever{" "}
															<span className="!white-text-clip">you</span>
														</span>
															{" "}
															want to help with.
													</div>
													<div className="py-4 pb-12 2xl:py-8 2xl:pb-12 text-sm">
														<div className="mb-1.5 text-xs"><label htmlFor="name" className="">Name</label></div>
														<input type="text" placeholder="Input your name" id="name" value={name} onChange={(e) => setName(() => e.target.value)} className="mb-4 w-full text-xs outline-none bg-[#1C1C1F] border border-[#27272B] px-2 py-2.5 rounded-lg" />
														<div className="mb-1.5 text-xs"><label htmlFor="name" className="">Email</label></div>
														<input type="text" placeholder="Input your email" id="email" value={name} onChange={(e) => setName(() => e.target.value)} className="w-full text-xs outline-none bg-[#1C1C1F] border border-[#27272B] px-2 py-2.5 rounded-lg" />
														<div className="mb-2 mt-6">Language</div>
														<div className="grid grid-cols-2 gap-2 text-xs">
															{Languages.map((item, index) => (
																<div key={`lang_${index}`}>
																	<div className={`relative z-1 ${lang == item.lang ? "p-[1.5px] rounded-2xl" : "p-[1px] rounded-[15.5px]"}`} style={{
																			background: `${lang == item.lang ? "linear-gradient(225deg, #EBF8FC 0%, #7FB8EF 30%, #5142F1 58%, #1D1D29 100%)" : "#ffffff40" }`,
																	}}>
																		<button className="relative w-full z-10 bg-dark-100 rounded-[14.5px] py-4 px-2 flex justify-center items-center flex-col gap-1 cursor-pointer" onClick={()=>(setLang(item.lang))}>
																			<img src={`${item.flag}`}  alt="" className="w-5" />
																			<div>{item.name}</div>
																		</button>
																	</div>
																</div>
															))}
														</div>
													</div>
												</div>
											</div>
											<button className="w-full absolute bottom-0 text-sm text-black font-semibold bg-white rounded-full py-3 px-4 disabled:bg-[#595959] disabled:text-black/60 z-10" disabled={stepThree} onClick={()=>handleThirdScreen()}>Continue</button>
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
										className="p-4 absolute top-0 left-0 w-full h-full inset-0 bg-dark-100"
									>
										<div className="relative h-full z-[1] flex justify-between flex-col">
											<img src="/svg/chat.svg" alt="" className='w-8' />
											
											<div>
												<div className="h-full pb-12 relative z-0">
													<div className="h-full relative z-0 overflow-scroll no-scrollbar" data-lenis-prevent>
														<div className="text-2xl font-medium mt-0 2xl:mt-[10%]">
															<span className="chat-gradient-text">
																Ask whatever{" "}
																<span className="!white-text-clip">you</span>
															</span>
																{" "}
																want to help with.
														</div>
														<div className="py-3 2xl:py-4 text-sm">
															<div className="grid grid-cols-2 gap-3">
																{Qtemplates.map((item, index)=>(
																	<div key={`qtemplates_${index}`} className="bg-[#1C1C1F] border border-[#27272B] rounded-2xl py-2 2xl:py-5 px-3 2xl:px-4">
																		<img src={`${item.icon}`} alt="" className="w-6 mb-2 2xl:mb-3" />
																		<span className="text-[0.7rem]">{item.question}</span>
																	</div>
																))}
															</div>
														</div>
													</div>
												</div>
												<div className="w-full absolute bottom-0 text-sm flex gap-2">
														<input type="text" className="w-full p-3 px-3.5 rounded-full outline-none bg-[#1C1C1F] border border-[#27272B] " placeholder="Type your message here" value={message} onChange={(e) => setMessage(() => e.target.value)} />
														<button className="rounded-full bg-[#1C1C1F] border border-[#27272B] h-[45.1px] w-[45.1px] min-h-[45.1px] min-w-[45.1px] flex justify-center items-center">
														<img src="/svg/microphone.svg" alt="" className="" />
														</button>
												</div>
											</div>
										</div>
									</motion.div>
								)}

						</div>
					</motion.div>
				</motion.div>
			</motion.div>
			
			
				{/* info notification */}
				<motion.div className={`${notihidden ? "hidden": "block"} mb-2`}
					initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
					animate={rotated ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
					transition={{
						duration: 0.4,
						ease: "easeInOut", // Elastic-like effect
					}}
				>
					{/* close btn */}
					<motion.div
						className="leading-none mb-1 ms-auto cursor-pointer w-fit"
						initial={{ opacity: 1, scale: 1 }}
						animate={rotated ? { rotate:  180, opacity: 0, scale: 0} : {rotate: 0, opacity: 1, scale: 1 }}
						transition={{ duration: 0.4, ease: "easeInOut" }}
						onClick={() => setRotated(!rotated)}
					>
						<IconX />
					</motion.div>
					<motion.div
						className="relative ms-4"
						initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
						animate={rotated ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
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
							animate={rotated ? { opacity: 0, scale: 1, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
							transition={{
								duration: 0.4,
								ease: "easeInOut", // Elastic-like effect
							}}
							>
							<div className="max-w-md text-sm bg-dark-100 rounded-[15px] rounded-br-none p-4 flex gap-3 items-start">
								<img src="/svg/chat.svg" alt="" className='w-6' />
								<div>
									Hello Marcus, good evening! If you want to know anything about Dr. Jerome Joseph&apos;s expertise, ask me.
								</div>
							</div>
						</motion.div>
					</motion.div>
				</motion.div>
				
					{/* bot button */}
					<motion.div className='relative cursor-pointer z-[5]'
						initial={{ opacity: 1, scale: 1, width: "auto", height: "auto" }}
						animate={chatvisible ? { opacity: 0, scale: 0, width: 0, height: 0 } : { opacity: 1, scale: 1, width: "auto", height: "auto" }}
						transition={{
							duration: 0.4,
							ease: "easeInOut",
						}}
						onClick={()=>ChatWindow(true)}
					>
							<div className="w-[97px] h-[47px] flex-shrink-0 blur-[10px] absolute z-1"
									style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)'}}
							>
							</div>
							<div className="w-[97px] h-[47px] flex-shrink-0 flex justify-center items-center
								rounded-lg border border-white/50 overflow-hidden
								shadow-md backdrop-blur-[39px]"
									style={{
											background: 'linear-gradient(229deg, rgba(121, 174, 231, 0.70) 7.02%, rgba(73, 96, 167, 0.70) 25%, rgba(16, 16, 18, 0.70) 61.26%)',
											filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))'
									}}
								>
								<div className="flex w-[89px] h-[39px] px-[10px] py-[7px] justify-center items-center gap-[6px]
								flex-shrink-0 rounded-[5px] custom-gradient"
									style={{background: 'linear-gradient(215deg, #3B4F75 12.73%, #1B253E 40.36%, #101012 64.91%)'}}
								>
									<img src="/svg/chat.svg" alt="" className='w-6' />
								<div className='bg-gradient-to-b from-[#ECF9FD] from-[12.87%] to-[#516DB1] to-[86.63%] bg-clip-text text-transparent text-md font-bold'>
									Chat
								</div>
							</div>
							</div>
					</motion.div>
				
		</div>
	)
}

export default Main;

const Languages = [
	{
		name: "English (EN)",
		flag: "/images/us.png",
		status : true,
		lang: "english",
	},
	{
		name: "Indonesia (ID)",
		flag: "/images/id.png",
		status : true,
		lang: "indonesia",
	},
	{
		name: "Chinese",
		flag: "/images/china.png",
		status : true,
		lang: "chinese",
	},
	{
		name: "Japanese",
		flag: "/images/japan.png",
		status : true,
		lang: "japanese",
	},
	{
		name: "Français (FR)",
		flag: "/images/france.png",
		status : true,
		lang: "france",
	},
	{
		name: "Español (ES)",
		flag: "/images/espain.png",
		status : true,
		lang: "espain",
	},
]

const Qtemplates = [
	{
		icon: "/svg/wifi-square.svg",
		question: "What are Keynotes?",
	},
	{
		icon: "/svg/airplane.svg",
		question: "Help me with my personal branding.",
	},
	{
		icon: "/svg/direct-up.svg",
		question: "How can I improve my growth?",
	},
	{
		icon: "/svg/emoji-sad.svg",
		question: "How to get more clients?",
	},
]