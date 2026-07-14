import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
import { IconMapPinFilled } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import ScrollTrigger from "gsap/ScrollTrigger";
// gsap.registerPlugin(ScrollTrigger);

const RedDot = () => {
  return (
    <>
      <span className="inline-block align-middle mx-2 me-1">
        <div
          className="relative w-2 h-2 bg-red-200 rounded-full cursor-pointer"
          style={{
            boxShadow: "0 0 5px 4px rgba(247, 94, 94, 0.9)", // Blurred red glow
            backdropFilter: "blur(0)", // Ensures the text remains sharp
          }}
        >
          &nbsp;
        </div>
      </span>
    </>
  );
};

const BlueDot = () => {
  return (
    <>
      <span className="inline-block align-middle mx-2 me-1">
        <div
          className="relative w-2 h-2 bg-blue-200 rounded-full cursor-pointer"
          style={{
            boxShadow: "0 0 5px 4px rgba(166, 178, 235, 0.9)", // Blurred red glow
            backdropFilter: "blur(0)", // Ensures the text remains sharp
          }}
        >
          &nbsp;
        </div>
      </span>
    </>
  );
};

const RedAnimateDot = ({className, location}) => {
  const dotRef = useRef(null);

  // useEffect(() => {
  //   const dot = dotRef.current;
    
  //   gsap.set(dot, { scale: 0, opacity: 0 });
    
  //   gsap.to(dot, {
  //     scale: 1,
  //     opacity: 1,
  //     duration: 0.6,
  //     delay: delay,
  //     ease: "elastic.out(1, 0.5)",
  //     scrollTrigger: {
  //       trigger: dot,
  //       start: "top center+=200",
  //       toggleActions: "play none none reverse"
  //     }
  //   });
  // }, [delay]);

  return (
    <>
      <span className={`z-10 hover:z-50 ${className}`}>
        <span className="relative group inline" ref={dotRef}>
          <div
            className="w-3 h-3 bg-red-200 rounded-full cursor-pointer transition-all duration-300 ease-in-out 
            group-hover:w-auto group-hover:h-auto group-hover:py-2 group-hover:px-4 group-hover:ps-2 
            group-hover:bg-gradient-to-r group-hover:from-red-500/90 group-hover:to-red-400/90 
            group-hover:backdrop-blur-sm group-hover:shadow-lg text-xs overflow-hidden"
            style={{
              boxShadow: "0 0 8px 6px rgba(247, 94, 94, 0.6)",
            }}
          >
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out flex items-center gap-1 text-white font-medium">
              <IconMapPinFilled className="inline text-sm h-4 leading-4 animate-bounce" />
              {location}
            </span>
          </div>
        </span>{" "}
      </span>
    </>
  );
};

const BlueAnimateDot = ({ className, location }) => {
  const dotRef = useRef(null);

  // useEffect(() => {
  //   const dot = dotRef.current;
    
  //   gsap.set(dot, { scale: 0, opacity: 0 });
    
  //   gsap.to(dot, {
  //     scale: 1,
  //     opacity: 1,
  //     duration: 0.6,
  //     delay: delay,
  //     ease: "elastic.out(1, 0.5)",
  //     scrollTrigger: {
  //       trigger: dot,
  //       start: "top center+=200",
  //       toggleActions: "play none none reverse"
  //     }
  //   });
  // }, [delay]);

  return (
    <>
      <span className={`z-10 hover:z-50 ${className}`}>
        <span className="relative group inline" ref={dotRef}>
          <div
            className="w-3 h-3 bg-blue-200 rounded-full cursor-pointer transition-all duration-300 ease-in-out 
            group-hover:w-auto group-hover:h-auto group-hover:py-2 group-hover:px-4 group-hover:ps-2 
            group-hover:bg-gradient-to-r group-hover:from-blue-500/90 group-hover:to-blue-400/90 
            group-hover:backdrop-blur-sm group-hover:shadow-lg text-xs overflow-hidden"
            style={{
              boxShadow: "0 0 8px 6px rgba(166, 178, 235, 0.6)",
            }}
          >
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out flex items-center gap-1 text-white font-medium">
              <IconMapPinFilled className="inline text-sm h-4 leading-4 animate-bounce" />
              {location}
            </span>
          </div>
        </span>{" "}
      </span>
    </>
  );
};

const Globalpresence = () => {
  const mapRef = useRef(null);
  
  useEffect(() => {
    if (typeof window !== "undefined") {
      (async () => {
        const gsap = await import("gsap");
        const ScrollTrigger = await import("gsap/ScrollTrigger");
        
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          // Initial map state - fully visible
          gsap.set(mapRef.current, {
            opacity: 1,
            y: 0
          });
    
          // Optional: Add a simple fade-in animation when component mounts
          gsap.from(mapRef.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.out"
          });
        });

        return () => ctx.revert();
      })();
    }
  }, []);

  return (
    <div className="bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[1rem] relative z-10">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
          <SectionTitle
            text="Global presence"
            className="uppercase text-white sf-inter-heading text-center text-5xl font-bold pb-2"
          />
          <AnimatedTitle
            title="Transforming 1.2 million+ audiences worldwide"
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-2xl !mb-4"
          />
          <div className="text-lg text-white/60 font-medium text-center mb-10">
            Dr. Jerome Joseph has spoken in <br />
            <RedDot /> 40 countries live in-person <BlueDot /> 60 countries
            virtually
          </div>
        </div>
        <div className="my-[80px]">
          <div className="relative w-full" ref={mapRef}>
            <img
              src="/svg/Vector.avif"
              alt="Dr. Jerome Joseph Global Speaking Presence - 40 Countries Live, 60 Virtually"
              title="Dr. Jerome Joseph Global Speaking Presence - 40 Countries Live, 60 Virtually"
              className="w-full"
            />

            <RedAnimateDot
              className="absolute left-[24%] top-[34%] translate-y-[-50%]"
              location="New York"
              delay={0.1}
            />
            <RedAnimateDot
              className="absolute left-[19%] top-[30%] translate-y-[-50%]"
              location="Cleveland"
              delay={0.2}
            />
            <RedAnimateDot
              className="absolute left-[24%] top-[82%] translate-y-[-50%]"
              location="Sau Paolo"
              delay={0.3}
            />
            <RedAnimateDot
              className="absolute left-[21%] top-[88%] translate-y-[-50%]"
              location="Argentina"
              delay={0.4}
            />
            <RedAnimateDot
              className="absolute left-[50%] top-[80%] translate-y-[-50%]"
              location="South Africa"
              delay={0.5}
            />
            <RedAnimateDot
              className="absolute left-[45.6%] top-[30%] translate-y-[-50%]"
              location="Germany"
              delay={0.6}
            />
            <RedAnimateDot
              className="absolute left-[68%] top-[20%] translate-y-[-50%]"
              location="Russia"
              delay={0.7}
            />
            <RedAnimateDot
              className="absolute left-[59%] top-[34%] translate-y-[-50%]"
              location="Kazakhstan"
              delay={0.8}
            />
            <RedAnimateDot
              className="absolute left-[52.5%] top-[40.5%] translate-y-[-50%]"
              location="Turkey"
              delay={0.9}
            />
            <RedAnimateDot
              className="absolute left-[55%] top-[48%] translate-y-[-50%]"
              location="Saudi Arabia"
              delay={1}
            />
            <RedAnimateDot
              className="absolute left-[81.5%] top-[42.5%] translate-y-[-50%]"
              location="Japan"
              delay={1.1}
            />
            <RedAnimateDot
              className="absolute left-[65%] top-[48%] translate-y-[-50%]"
              location="India"
              delay={1.2}
            />
            <RedAnimateDot
              className="absolute left-[73%] top-[62%] translate-y-[-50%]"
              location="Singapore"
              delay={1.3}
            />
            <RedAnimateDot
              className="absolute left-[72%] top-[53%] translate-y-[-50%]"
              location="Thailand"
              delay={1.4}
            />
            <RedAnimateDot
              className="absolute left-[77%] top-[61%] translate-y-[-50%]"
              location="Brunei"
              delay={1.5}
            />
            <RedAnimateDot
              className="absolute left-[76%] top-[63%] translate-y-[-50%]"
              location="Indonesia"
              delay={1.6}
            />
            <RedAnimateDot
              className="absolute left-[86%] top-[80%] translate-y-[-50%]"
              location="Australia"
              delay={1.7}
            />
            <RedAnimateDot
              className="absolute left-[56.5%] top-[50.5%] translate-y-[-50%]"
              location="Bahrain"
              delay={1.8}
            />
            <RedAnimateDot
              className="absolute left-[72%] top-[40%] translate-y-[-50%]"
              location="China"
              delay={1.9}
            />
            <RedAnimateDot
              className="absolute left-[75%] top-[50%] translate-y-[-50%]"
              location="Hong Kong"
              delay={2}
            />
            <RedAnimateDot
              className="absolute left-[77.6%] top-[52%] translate-y-[-50%]"
              location="Taiwan"
              delay={2.1}
            />
            <RedAnimateDot
              className="absolute left-[58%] top-[43.5%] translate-y-[-50%]"
              location="Iran"
              delay={2.2}
            />
            <RedAnimateDot
              className="absolute left-[42.5%] top-[29%] translate-y-[-50%]"
              location="United Kingdom"
              delay={2.3}
            />
            <RedAnimateDot
              className="absolute left-[64%] top-[58%] translate-y-[-50%]"
              location="Maldives"
              delay={2.4}
            />
            <RedAnimateDot
              className="absolute left-[74%] top-[55%] translate-y-[-50%]"
              location="Vietnam"
              delay={2.5}
            />

            <RedAnimateDot
              className="absolute left-[10.5%] top-[42.5%] translate-y-[-50%]"
              location="Las Vegas"
              delay={2.6}
            />

            <BlueAnimateDot
              className="absolute left-[51%] top-[32%] translate-y-[-50%]"
              location="Ukraine"
              delay={0.4}
            />
            <BlueAnimateDot
              className="absolute left-[48%] top-[30%] translate-y-[-50%]"
              location="Poland"
              delay={0.5}
            />
            <BlueAnimateDot
              className="absolute left-[41.5%] top-[27%] translate-y-[-50%]"
              location="Scotland"
              delay={0.6}
            />
            <BlueAnimateDot
              className="absolute left-[69%] top-[50%] translate-y-[-50%]"
              location="Bangladesh"
              delay={0.7}
            />
            <BlueAnimateDot
              className="absolute left-[46.5%] top-[59.5%] translate-y-[-50%]"
              location="Cameron"
              delay={0.8}
            />
            <BlueAnimateDot
              className="absolute left-[20%] top-[61%] translate-y-[-50%]"
              location="Colombia"
              delay={0.9}
            />
            <BlueAnimateDot
              className="absolute left-[46%] top-[27%] translate-y-[-50%]"
              location="Denmark"
              delay={1}
            />

            <BlueAnimateDot
              className="absolute left-[38.5%] top-[20%] translate-y-[-50%]"
              location="Iceland"
              delay={1.1}
            />
            <BlueAnimateDot
              className="absolute left-[47.5%] top-[34.8%] translate-y-[-50%]"
              location="Hungary"
              delay={1.2}
            />

            <BlueAnimateDot
              className="absolute left-[58%] top-[51%] translate-y-[-50%]"
              location="Qatar"
              delay={1.3}
            />
            <BlueAnimateDot
              className="absolute left-[66.8%] top-[43.2%] translate-y-[-50%]"
              location="Nepal"
              delay={1.4}
            />
            <BlueAnimateDot
              className="absolute left-[16.5%] top-[44%] translate-y-[-50%]"
              location="Houston"
              delay={1.5}
            />
            
            
          </div>
        </div>
      </div>
      <img src="/images/global_right.avif" alt="Dr. Jerome Joseph - Global Keynote Speaker Singapore and Asia" title="Dr. Jerome Joseph - Global Keynote Speaker Singapore and Asia" className="absolute right-0 -top-1 z-0" />
      <div className="absolute left-[-80rem] top-[-60rem] w-full z-0">
        <div className="relative w-[2457.377px] h-[1377.571px] rotate-[16.489deg] flex-shrink-0 opacity-10">
        </div>
      </div>
    </div>
  );
};

export default Globalpresence;
