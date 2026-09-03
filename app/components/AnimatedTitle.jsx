import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { headingShadowSecondStyle } from "../lib/utils";

const AnimatedTitle = ({ title, containerClass }) => {
  const containerRef = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center start"]
  });

  useEffect(() => {
    setHydrated(true);
  }, []);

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
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cleanTitle = title.replace(/<br\s*\/?>/gi, " ");

  return (
    <motion.div ref={containerRef} className={clsx("animated-title", containerClass)}>
      <h2 className={hydrated ? "sr-only" : "heading-class"}>
        {cleanTitle}
      </h2>

      {hydrated && (
        <div aria-hidden="true">
          {title.split("<br />").map((line, index) => (
            <motion.div
              key={`animated_${index}`}
              style={{ ...headingShadowSecondStyle, textShadow: textShadowValue }}
              className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-[7px] heading-class"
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
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AnimatedTitle;
