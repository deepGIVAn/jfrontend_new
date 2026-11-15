import { useEffect, useRef, useState } from "react"
import { useBotService } from "../../services/botService";

export default function SpeechVoice({SetingChats, audioBoard}) {
		const [voiceMessage, setVoiceMessage] = useState("");
		const { voiceChat } = useBotService();
		const [isListening, setIsListening] = useState(false);
		const recognitionRef = useRef(null);
		const timeoutRef = useRef(null);
		const [awaitingResponse, setAwaitingResponse] = useState(false);
		const [audioUrl, setAudioUrl] = useState(null);

		const handleMicClick = () => {
				if (!recognitionRef.current) return;
				
				if (isListening) {
						recognitionRef.current.stop();
				} else {
						recognitionRef.current.start();
				}
		};

    useEffect(() => {
			if (!audioUrl) return;
	
			const audio = new Audio(audioUrl);
	
			const handleEnd = () => {
				console.log('Audio playback finished');
				setAudioUrl(null);
				setAwaitingResponse(false);
				setVoiceMessage("");
				// You can trigger additional actions here (e.g., play next track)
			};
	
			const handleError = (e) => {
				console.error('Audio error:', e);
			};
	
			audio.addEventListener('ended', handleEnd);
			audio.addEventListener('error', handleError);
	
			audio.play()
				.then(() => console.log('Audio started playing'))
				.catch(error => console.error('Playback failed:', error));
	
			// Cleanup function (removes event listeners)
			return () => {
				audio.pause(); // Stop playback if component unmounts
				audio.removeEventListener('ended', handleEnd);
				audio.removeEventListener('error', handleError);
			};
		}, [audioUrl]);


		const sendVoiceMessage = (message) => {
				setVoiceMessage(message);
				const run = async () => {
					setAwaitingResponse(true);
					const response = await voiceChat({content: message});
					if(response?.status == 200) {
						setAudioUrl(response?.data?.data?.audioUrl);
						await SetingChats();
					} else {
						setAudioUrl(null);
						setAwaitingResponse(false);
						setVoiceMessage("");
					}
				}
				run();
		}

		// Initialize speech recognition
		useEffect(() => {
				const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
				
				if (!SpeechRecognition) {
						console.error("Web Speech API is not supported in this browser");
						return;
				}

				const recognition = new SpeechRecognition();
				recognition.continuous = false;
				recognition.interimResults = false;
				recognition.lang = 'en-US';
				
				recognition.onstart = () => {
						setIsListening(true);
				};
				
				recognition.onresult = (event) => {
						const transcript = Array.from(event.results)
								.map(result => result[0].transcript)
								.join('');
						
						if (transcript) {
								console.log("Transcript:", transcript);
								// Clear any existing timeout
								if (timeoutRef.current) {
										clearTimeout(timeoutRef.current);
								}
								// Set new timeout
								timeoutRef.current = setTimeout(() => {
										sendVoiceMessage(transcript);
								}, 1000);
						}
				};
				
				recognition.onerror = (event) => {
						console.error('Recognition error:', event.error);
						setIsListening(false);
				};
				
				recognition.onend = () => {
						setIsListening(false);
				};

				recognitionRef.current = recognition;

				return () => {
						if (recognitionRef.current) {
								recognitionRef.current.stop();
						}
						if (timeoutRef.current) {
								clearTimeout(timeoutRef.current);
						}
				};
		}, []);
		
		useEffect(() => {
			setIsListening(false);
			setVoiceMessage("");
			if (audioBoard) {
				handleMicClick();
			}
		},[audioBoard])

		return (
				<div className="">
						<div className="bg-[#1C1C1F] rounded-2xl shadow-2xl flex flex-col justify-center items-center pb-4">
								<img loading="lazy" decoding="async" src="/svg/bot_audio_icon.svg" alt="CARA AI Voice Interaction Icon" title="CARA AI Voice Interaction Icon" className="w-28" />
								<p className="text-[0.66rem] mb-6 px-2 text-center">
										{voiceMessage || 'Hello, is there anything that I can help with?'}
								</p>
								<button 
										onClick={handleMicClick}
										className={`rounded-full border-2 h-[48.1px] w-[48.1px] min-h-[48.1px] min-w-[48.1px] disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center ${
												isListening 
														? 'animate-pulse ring-2 ring-slate-200 bg-[#ffffff] border-[#ffffff]' 
														: 'bg-[#1C1C1F] border-[#27272B]'
										}`}
										disabled={awaitingResponse}
										// disabled={!recognitionRef.current}
								>
										{isListening ? 
												<img loading="lazy" decoding="async" src="/svg/microphone-black.svg" alt="CARA AI listening for voice input" title="CARA AI listening for voice input" /> :
												<img loading="lazy" decoding="async" src="/svg/microphone.svg" alt="Click to talk to CARA AI" title="Click to talk to CARA AI" />
										}
								</button>
						</div>
				</div>
		)
}