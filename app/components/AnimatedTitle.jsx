import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import clsx from "clsx";
import { headingShadowSecondStyle } from "../lib/utils";

const AnimatedTitle = ({ title, containerClass }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center start"]
  });

  // Transform scroll progress to text shadow values
  const textShadowValue = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      `0px -5px 33px rgba(255, 255, 255, 0.4)`,
      `0px -5px 18px rgba(255, 90, 0, 0.2)`,
      `0px 5px 18px rgba(0, 87, 255, 0.25)`
    ]
  );

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(5px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div ref={containerRef} className={clsx("animated-title", containerClass)}>
      {/* Crawlable plain-text version for search engines and screen readers */}
      <h2 className="sr-only">
        {title.replace(/<br\s*\/?>/gi, " ")}
      </h2>

      {/* Visually animated version hidden from crawlers/screen readers */}
      <div aria-hidden="true">
        {title.split("<br />").map((line, index) => (
          <motion.h2
            key={`animated_${index}`}
            style={{ ...headingShadowSecondStyle, textShadow: textShadowValue }}
            className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-[7px]"
          >
            {line.split(" ").map((word, idx) => (
              <motion.span
                key={`${word}_${idx}`}
                variants={wordVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={idx}
                transition={{
                  delay: idx * 0.08,
                }}
                className="heading-class"
                dangerouslySetInnerHTML={{ __html: word }}
              />
            ))}
          </motion.h2>
        ))}
      </div>
    </motion.div>
  );
};

export default AnimatedTitle;
