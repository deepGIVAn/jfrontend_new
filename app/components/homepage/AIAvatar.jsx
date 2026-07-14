import Button from "../Button";
// import SectionTitle from "../SectionTitle";
// import AnimatedTitle from "../AnimatedTitle";
// import gsap from "gsap";
import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger"
// import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { AVATAR_URL } from "../../env";
// gsap.registerPlugin(ScrollTrigger);

const AIAvatar = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger")
    ]).then(([gsap, ScrollTrigger]) => {
      gsap.default.registerPlugin(ScrollTrigger.default);

      const { default: gsapInstance } = gsap;

      // Combined video and phone mockup animation
      const clipAnimation = gsapInstance.timeline({
        scrollTrigger: {
          trigger: "#clip",
          start: "top top",
          end: "+=80%",
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });
  
      // Initial state
      clipAnimation.set([".video-container", ".phone-mockup"], {
        width: "100vw",
        height: "85vh",
        borderRadius: "20px",
        position: "fixed",
        top: "50%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        scale: 1.3,
        transformOrigin: "center center",
      });
  
      // Set initial opacity for phone mockup and ensure text is visible at start
      clipAnimation.set(".phone-mockup", { 
        opacity: 0,
        width: "100vw",
        height: "92vh",
        scale: 1.4,
        position: "fixed",
        top: "50%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        transformOrigin: "center center",
  
       });
      clipAnimation.set(".animated-text", { opacity: 1, y: 0 });
  
      // Main animation sequence
      clipAnimation
        .to(".video-container", {
          width: "556px",
          height: "255px",
          borderRadius: "15px",
          scale: 1.7,
          duration: 1,
          ease: "ease-in",
        })
        .to(".phone-mockup", {
          width: "590px",
          height: "280px",
          scale: 1.7,
          opacity: 1,
          duration: 1,
          ease: "ease-in",
        }, "<")
        .to(".animated-text", {
          opacity: 0,
          y: -80,
          duration: 0.4,
          ease: "ease-in",
        }, "<");
  
      // Button animation
      gsapInstance.from(".explore-button", {
        scrollTrigger: {
          trigger: ".explore-button",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        y: 50,
        opacity: 0,
      });
    })

  }, { scope: containerRef });

  const handleBotNavigate = () => {
    window.location.href = AVATAR_URL;
  };

  return (
    <div className="bg-dark-100 text-white relative pb-[20px]" ref={containerRef}>
      <div>
        <div className="h-screen w-screen overflow-hidden mt-[80px]" id="clip">
          <div 
            className="video-container"
            style={{
              zIndex: 1,
              overflow: "hidden",
              transform: "translateZ(0)",
              backfaceVisibility: "hidden",
              perspective: 1000,
            }}
          >
            {/* <div className="relative w-full h-full overflow-hidden">
              <video
                src="/videos/ahi.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error('Error loading video:', e);
                  // Handle fallback content if needed
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <div className="container">
                  <div className="px-4 md:px-8 lg:px-[194px]">
                    <div className="animated-text">
                      <SectionTitle
                        text="MEET Dr. Jerome'S AI AVATAR"
                        className="uppercase text-white sf-inter-heading text-center text-5xl font-bold pb-2"
                      />
                    </div>
                    <div className="animated-text">
                      <AnimatedTitle
                        title="BRANDING BRILLIANCE AT YOUR FINGERTIPS"
                        containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>

          <div 
            className="phone-mockup"
            style={{
              zIndex: 2,
              overflow: "hidden",
              pointerEvents: "none",
              transform: "translateZ(0)",
              backfaceVisibility: "hidden",
              perspective: 1000,
            }}
          >
            <img 
              src="/images/phone_mockupa.png"
              alt="Dr. Jerome Joseph AI Avatar Interface on Smartphone" 
              title="Dr. Jerome Joseph AI Avatar Interface on Smartphone" 
              className="w-full h-full object-contain"
              // loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center explore-button">
        <Button text="Talk to Dr. Jerome Joseph AI TWIN" size="large" onClick={handleBotNavigate} />
      </div>
    </div>
  );
};

export default AIAvatar;