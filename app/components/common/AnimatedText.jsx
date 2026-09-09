import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const Word = ({children, progress, range}) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative mr-2">
      <motion.span style={{opacity: opacity}}>{children}</motion.span>
    </span>
  );
};

const AnimatedText = ({ text, className }) => {
  const container = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "start 0.10"]
  });

  useEffect(() => {
    setHydrated(true);
  }, []);

  const words = text.split(" ");

  return (
    <div ref={container}>
      <p className={hydrated ? "sr-only" : `text-white ${className}`}>{text}</p>
      {hydrated && (
        <div aria-hidden="true" className={`flex flex-wrap text-white ${className}`}>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, end]}
              >
                {word}
              </Word>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AnimatedText;
