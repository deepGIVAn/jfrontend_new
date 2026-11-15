import { motion } from "framer-motion";
import Button from "./Button";
import { useState } from "react";

const WavingBot = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(true);

  const hideNotification = () => {
    setIsVisible(false);
    // After animation completes, show the restore button
    setTimeout(() => {
      setIsVisible("minimized");
    }, 800);
  };

  // const showNotification = () => {
  //   setIsVisible(true);
  // };

  if (isVisible === "minimized") {
    return (
      <>
      </>
      // <motion.div
      //   className="fixed top-36 left-0 z-50 bg-white rounded-r-[30px] shadow-lg p-2"
      //   initial={{ x: "-100%", opacity: 0 }}
      //   animate={{ x: 0, opacity: 1 }}
      //   transition={{ 
      //     duration: 0.8, 
      //     type: "spring", 
      //     damping: 12
      //   }}
      //   onClick={showNotification}
      //   style={{ cursor: "pointer" }}
      // >
      //   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      //     <path d="M5 12h14"></path>
      //     <path d="M12 5l7 7-7 7"></path>
      //   </svg>
      // </motion.div>
    );
  }

  return (
    <motion.div
      className="fixed top-[46vh] md:top-36 left-0 z-50 flex flex-col items-start border-[0.5px] bg-dark-100/40 border-white/10 backdrop-blur-[44px] rounded-r-xl shadow-lg p-4 gap-2 border-l-0"
      style={{ minWidth: 260 }}
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: isVisible ? 0 : "-100%", opacity: isVisible ? 1 : 0 }}
      transition={{ 
        duration: 0.8, 
        type: "spring", 
        damping: 12,
        delay: isVisible === true ? 4 : 0
      }}
    >
      <div className="flex items-center justify-between w-full mb-2">
        <div className="font-semibold text-white">Talk to Dr. Jerome Joseph AI Twin</div>
        <button 
          onClick={hideNotification}
          aria-label="Dismiss AI Twin notification"
          className="bg-white rounded-full p-1 hover:bg-gray-200 transition-colors absolute top-0 right-0 translate-x-1/3 -translate-y-1/3"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div className="flex items-center gap-2 justify-center">
        <Button text="Chat" size="small" onClick={onNavigate} customclassName="!py-3 !px-5" />
        <img loading="lazy" decoding="async" src="/images/dp-80.avif" alt="Dr. Jerome Joseph AI Twin - Professional Brand Consultant" title="Dr. Jerome Joseph AI Twin - Professional Brand Consultant" width={80} height={80} className="w-10 h-10 rounded-full border border-white object-cover" />
      </div>
      <style>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(20deg); }
          20% { transform: rotate(-10deg); }
          30% { transform: rotate(20deg); }
          40% { transform: rotate(-5deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        .animate-wave {
          animation: wave 2s infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default WavingBot;
