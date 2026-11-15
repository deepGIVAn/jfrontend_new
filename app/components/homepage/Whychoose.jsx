import Button from "../Button";
import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion";
import useDeviceType from "../../lib/device";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const Features = [
  {
    title: "Global Expertise",
    description: "30 years working with over 1,000 brands in 41 countries, from a Singapore base.",
    icon: <img loading="lazy" decoding="async" src="/svg/vaadin_globe.svg" alt="Dr. Jerome Joseph - Global Corporate Branding Trainer Singapore" title="Dr. Jerome Joseph - Global Corporate Branding Trainer Singapore" width={72} height={72} className="w-18 aspect-square" />,
  },
  {
    title: "Thought Leadership",
    description:
      "Author of 14 best-selling books shaping the future of branding.",
    icon: <img loading="lazy" decoding="async" src="/svg/books.svg" alt="Dr. Jerome Joseph - Best Selling Author on Branding and Leadership" title="Dr. Jerome Joseph - Best Selling Author on Branding and Leadership" width={88} height={88} className="w-22 h-22 aspect-square" />,
  },
  {
    title: "Dynamic Speaker",
    description:
      "Captivating audiences with compelling stories and actionable insights.",
    icon: <img loading="lazy" decoding="async" src="/svg/lsicon_microphone-filled.svg" alt="Dr. Jerome Joseph - Expert Conference Keynote Speaker Singapore" title="Dr. Jerome Joseph - Expert Conference Keynote Speaker Singapore" width={72} height={72} className="w-18 aspect-square" />,
  },
  {
    title: "AI Innovator",
    description:
      "Pioneering AI-driven solutions in branding, sales, and marketing.",
    icon: <img loading="lazy" decoding="async" src="/svg/ri_speak-ai-fill.svg" alt="Dr. Jerome Joseph - AI Innovation and Digital Branding Speaker" title="Dr. Jerome Joseph - AI Innovation and Digital Branding Speaker" width={72} height={72} className="w-18 aspect-square" />,
  },
  {
    title: "Real Transformation",
    description: "Over 1.2 million lives impacted through his programs.",
    icon: (
      <img loading="lazy" decoding="async"
        src="/svg/fluent_people-team-32-filled.svg"
        alt="Dr. Jerome Joseph - Motivational and Inspirational Corporate Speaker"
        title="Dr. Jerome Joseph - Motivational and Inspirational Corporate Speaker"
      width={72} height={72} className="w-18 aspect-square" />
    ),
  },
  {
    title: "Hall of Fame Speaker",
    description: "Delivering high-impact, unforgettable presentations.",
    icon: (
      <img loading="lazy" decoding="async"
        src="/svg/material-symbols_award-star-rounded.svg"
        alt="Dr. Jerome Joseph - Hall of Fame Famous Keynote Speaker Singapore"
        title="Dr. Jerome Joseph - Hall of Fame Famous Keynote Speaker Singapore"
      width={72} height={72} className="w-18 aspect-square" />
    ),
  },
  {
    title: "CEO-Level Insights",
    description:
      "Former CEO of a publicly-listed agency, bridging strategy with execution.",
    icon: (
      <img loading="lazy" decoding="async"
        src="/svg/fluent_arrow-growth-20-filled.svg"
        alt="Dr. Jerome Joseph - Top Corporate Branding Trainer in Singapore"
        title="Dr. Jerome Joseph - Top Corporate Branding Trainer in Singapore"
      width={72} height={72} className="w-18 aspect-square" />
    ),
  },
  {
    title: "Academic Excellence",
    description:
      "Doctoral thesis revolutionising brand, leadership and culture.",
    icon: (
      <img loading="lazy" decoding="async"
        src="/svg/streamline_graduation-cap-solid.svg"
        alt="Dr. Jerome Joseph - Global Leadership Speaker Singapore and Malaysia"
        title="Dr. Jerome Joseph - Global Leadership Speaker Singapore and Malaysia"
      width={72} height={72} className="w-18 aspect-square" />
    ),
  },
];

const Whychoose = ({discoverMore = true}) => {
  const { isMobile } =  useDeviceType();

  return (
    <motion.div 
      initial={false}
      transition={{ duration: 0.8 }}
      className="bg-dark-100 text-white relative"
    >
      <div className={`max-w-6xl 2xl:max-w-[1440px] m-auto ${discoverMore ? 'py-[60px] md:py-[80px]' : 'py-[40px]'} relative z-10`}>
        <div className="max-w-2xl m-auto px-4 xl:px-0">
          <SectionTitle
            text="WHY CHOOSE Dr. Jerome ?"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
          />
          <AnimatedTitle
            title="PROVEN RESULTS. GLOBAL IMPACT"
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
          />
          <div className="text-sm md:text-lg text-white/80 font-medium text-center mb-4">
            From electrifying keynotes to strategic boardroom insights, discover why leading brands in Singapore and across 41 countries trust Dr Jerome Joseph.
            {/* From electrifying keynotes to strategic boardroom insights, discover
            why leading global brands trust Dr. Jerome Joseph.{" "} */}
          </div>
        </div>
        <div className="mb-4 max-w-6xl 2xl:max-w-[1440px]">
          {!isMobile ? 
            <FeaturesSection />:
            <FeaturesSectionMobile />
          }
        </div>
        {discoverMore &&
          <div className="flex justify-center">
            <Link to={`${Routespath.about}`} prefetch="intent">
              <Button text="Discover more" size="large" />
            </Link>
          </div>
        }
      </div>
      <img loading="lazy" decoding="async" src="/images/star_1.png" alt="" className="absolute z-0 right-0 top-[40%]" />
      <img loading="lazy" decoding="async" src="/images/star_2.png" alt="" className="absolute z-0 left-0 top-[10%]" />
    </motion.div>
  );
};

export default Whychoose;

const FeaturesSection = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-0 py-6 max-w-7xl 2xl:max-w-[1600px] mx-auto">
      {Features.map((feature, index) => (
        <motion.div
          key={`index_${index}`}
          initial={false}
          transition={{ 
            duration: 0.5,
            delay: index * 0.1,
            ease: "easeOut"
          }}
          whileHover={{ 
            scale: 1.02,
            transition: { duration: 0.2 }
          }}
          className={`py-9 border-1 border-white/10 relative group ${
            index % 4 !== 0 && "lg:border-l"
          } ${
            index >= 4 && "lg:border-t"
          }`}
        >
          <motion.div 
            className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-40">
              <motion.div 
                className="bg-white/60 h-20 w-20 -z-1 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.6, 0.4]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="bg-white/60 h-16 w-16 -z-1 rounded-full ms-auto blur-xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </div>
          </motion.div>
          <motion.div 
            className="flex justify-center align-middle mb-8"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-18">{feature.icon}</div>
          </motion.div>
          <motion.div 
            className="text-center text-xl font-bold mb-5 relative z-10 px-8"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <span className="inline-block text-white">{feature.title}</span>
          </motion.div>
          <motion.p 
            className="text-center text-sm text-white/80 max-w-xs relative z-10 px-10 md:px-6  xl:px-10"
            initial={{ opacity: 0.6 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {feature.description}
          </motion.p>
        </motion.div>
      ))}
    </div>
  );
};

const FeaturesSectionMobile = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-0 py-6 max-w-7xl 2xl:max-w-[1600px] mx-auto">
      {Features.map((feature, index) => (
        <div
          key={index}
          className={`py-9 border-1 border-white/20 relative group ${
            index % 4 !== 0 && "lg:border-l",
            index % 2 !== 0  && "border-l"
            // index < 4 ? "lg:border-b" : "lg:border-t"
          } 
           ${
             index >= 4 && "lg:border-t",
             index >=2 && "border-t"
             //  index % 4 === 0
             //    ? "lg:border-e"
             //    : index % 4 === 3
             //    ? "lg:border-s"
             //    : "lg:border-x"
           }
          `}
        >
          <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-40">
              <div className="bg-white/60 h-20 w-20 -z-1 rounded-full blur-2xl" />
              <div className="bg-white/60 h-16 w-16 -z-1 rounded-full ms-auto blur-xl" />
            </div>
          </div>
          <div className="flex justify-center align-middle mb-4">
            <div className="w-12">{feature.icon}</div>
          </div>
          <div className="text-center text-lg font-bold mb-4 relative z-10 px-8">
            <span className="inline-block text-white">{feature.title}</span>
          </div>
          <p className="text-center text-sm text-white/80 max-w-xs relative z-10 px-6">
            {feature.description}
          </p>
        </div>
      ))}{" "}
    </div>
  );
};
