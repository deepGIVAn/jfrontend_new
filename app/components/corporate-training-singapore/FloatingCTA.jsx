import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useLenis } from "../LenisProvider";

const FloatingCTA = () => {
    const [isVisible, setIsVisible] = useState(false);
    const lenis = useLenis();

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling slightly
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Initial check
        handleScroll();
        
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToEnquiry = () => {
        const element = document.getElementById("enquiry-form");
        if (element && lenis.current) {
            // Using a slightly faster scroll than the 5.5s in HeroSection for better UX from a CTA
            lenis.current.scrollTo(element, { offset: -50, duration: 3.5 });
        } else if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-4 md:bottom-6 xl:bottom-14 left-[16px] md:left-52! z-[100] w-auto max-w-[12rem] md:max-w-[calc(100%-8rem)] md:max-w-none"
                    style={{ right: "auto", transform: "none" }}
                >
                    <motion.div 
                        className='relative cursor-pointer group'
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={scrollToEnquiry}
                    >
                        {/* Shadow/Glow Background */}
                        <div className="w-full h-full absolute z-[-1] blur-[15px] opacity-60 rounded-xl"
                                style={{background: 'linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)'}}
                        >
                        </div>
                        
                        {/* Outer Border Layer (Glassmorphism) */}
                        <div className="flex justify-center items-center p-[4px] md:p-[5px]
                            rounded-[10px] border border-white/50 overflow-hidden
                            shadow-md backdrop-blur-[39px]"
                                style={{
                                        background: 'linear-gradient(229deg, rgba(121, 174, 231, 0.70) 7.02%, rgba(73, 96, 167, 0.70) 25%, rgba(16, 16, 18, 0.70) 61.26%)',
                                        filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))'
                                }}
                            >
                            {/* Inner Button Content Area */}
                            <div className="flex px-4 md:px-6 py-2 md:py-2 justify-center items-center gap-2 md:gap-2
                            rounded-[8px] custom-gradient w-full"
                                style={{background: 'linear-gradient(215deg, #3B4F75 12.73%, #1B253E 40.36%, #101012 64.91%)'}}
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="20" 
                                    height="20" 
                                    viewBox="0 0 24 24" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2.5" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round"
                                    className="text-[#7FB8EF] hidden md:block"
                                >
                                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
                                </svg>
                                <div 
                                    className='text-sm md:text-[16px] font-bold sf-inter-heading uppercase tracking-wide text-center leading-normal'
                                    style={{
                                        background: "linear-gradient(180deg, #ECF9FD 12.87%, #516DB1 86.63%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "#ECF9FD"
                                    }}
                                >
                                    Transform Your Growth Journey
                                </div>
                            </div>
                        </div>

                        {/* Subtle pulse effect on hover */}
                        <div className="absolute inset-0 rounded-xl bg-blue-500/10 animate-pulse -z-10 group-hover:block hidden"></div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FloatingCTA;
