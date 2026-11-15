// import React from 'react'

import SectionTitle from "../SectionTitle"
import { useEffect, useRef } from 'react';


const Challenges = () => {
  const observerRefs = useRef([]);
  const imageRefs = useRef([]);

  const challenges = [
    {
      title: "Challenge of Brand Growth",
      description: "Solution: Dr. Jerome provides strategic insights and actionable frameworks that drive scalable growth and market impact.",
      image: "/images/about/challenge_of_brand_growth.avif",
      number: "01"
    },
    {
      title: "Challenge of Culture Transformation",
      description: "Solution: Through internal branding and leadership programs, he fosters a culture where employees embody brand values, enhancing both loyalty and performance.",
      image: "/images/about/challenge_of_culture_transformation.avif",
      number: "02"
    },
    {
      title: "Challenge of Sales & Market Positioning",
      description: "Solution:  Dr. Jerome's sales and personal branding programs equip teams to differentiate and build credibility, enhancing brand influence and trust.",
      image: "/images/about/challenge_of_sales_and_market_positioning.avif",
      number: "03"
    },
    {
      title: "Challenge of Brand Visibility",
      description: "Solution: He crafts customized strategies to boost digital and offline presence, creating a cohesive brand image that stands out.",
      image: "/images/about/challenge_of_brand_visibility.avif",
      number: "04"
    },
    {
      title: "Challenge of Embracing the Future with AI",
      description: "Solution: Dr. Jerome's AI-driven sessions guide brands in adopting AI for personalized marketing, sales optimization, and forward-thinking brand management.",
      image: "/images/about/challenge_of_embracing_the_future_with_ai.avif",
      number: "05"
    },
  ];

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-35% 0px',
      threshold: 0.1,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        const currentIndex = Array.from(observerRefs.current).indexOf(entry.target);
        
        if (entry.isIntersecting) {
          // Update all sections based on their position relative to current
          observerRefs.current.forEach((section, idx) => {
            if (section) {
              const distance = idx - currentIndex;
              
              if (distance === 0) {
                // Current section
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
              } else if (distance === 1) {
                // Next section
                section.style.opacity = '0.25';
                section.style.transform = 'translateY(30px)';
              } else if (distance === -1) {
                // Previous section
                section.style.opacity = '0.15';
                section.style.transform = 'translateY(-10px)';
              } else {
                // Other sections
                section.style.opacity = '0.1';
                section.style.transform = distance > 0 ? 'translateY(50px)' : 'translateY(-20px)';
              }
            }
          });

          // Update images
          imageRefs.current.forEach((img, idx) => {
            if (img) {
              if (idx === currentIndex) {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
              } else {
                img.style.opacity = '0';
                img.style.transform = 'scale(1.1)';
              }
            }
          });
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    // Initialize refs arrays
    observerRefs.current = document.querySelectorAll('.challenge-section');
    imageRefs.current = document.querySelectorAll('.challenge-image');

    // Set initial states and observe sections
    observerRefs.current.forEach((section, index) => {
      if (section) {
        observer.observe(section);
        
        // Set initial states
        if (index === 0) {
          section.style.opacity = '1';
          section.style.transform = 'translateY(0)';
        } else {
          section.style.opacity = '0.25';
          section.style.transform = 'translateY(30px)';
        }
        
        // Add transition properties
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[60px]">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto mb-0 md:mb-32 px-4 xl:px-0">
          <SectionTitle
            text="Challenges Dr. Jerome Joseph solves"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-6"
          />
          <div className="text-sm md:text-lg text-white/70 font-medium text-center">
            Dr. Jerome Joseph delivers transformative solutions for brand growth, culture, sales, visibility, and AI integration—empowering brands to lead with impact, trust, and future-ready strategies.          
          </div>
        </div>

        <div className="relative flex px-4 md:px-4 xl:px-0">
          {/* Left Column - Sticky Image */}
          <div className="sticky top-[20vh] w-[60%] h-[420px] 2xl:h-[520px] max-h-[78vh] aspect-video object-cover pr-16 hidden md:block">
            <div className="relative w-full h-full rounded-3xl overflow-hidden">
              {challenges.map((challenge, index) => (
                  <img loading="lazy" decoding="async"
                    key={index}
                    src={challenge.image}
                    alt={`${challenge.title} - AI Speaker Trainer Programs Singapore`}
                    title={challenge.title}
                    className="challenge-image absolute inset-0 w-full h-full object-contain"
                    style={{ 
                      opacity: index === 0 ? 1 : 0,
                      transform: index === 0 ? 'scale(1)' : 'scale(1.1)',
                      transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
              ))}
            </div>
          </div>


          {/* Right Column - Table Structure */}
          <div className="md:w-[40%] w-[100%]">
            {challenges.map((challenge, index) => (
              <div 
                key={index}
                className="challenge-section group border-b border-white/10 last:border-b-0"
              >
                <div className="flex flex-col justify-center align-center py-8 md:py-16 pl-0 md:pl-6">
                  {/* Number Column */}
                  <div className="">
                    <span className="text-md md:text-lg font-medium text-white/30">
                      {challenge.number}
                    </span>
                  </div>

                  {/* Title Column */}
                  <div className="">
                    <h3 className="text-2xl md:text-3xl font-bold leading-tight group-hover:text-primary-500 transition-colors">
                      {challenge.title}
                    </h3>
                  </div>

                  {/* Description Column */}
                  <div className="">
                    <p className="text-md md:text-lg text-white/70 leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>

                
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Challenges