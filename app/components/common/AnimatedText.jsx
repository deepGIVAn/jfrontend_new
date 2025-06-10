import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Word = ({children, progress, range}) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mr-2">
      <span className="absolute opacity-30">{children}</span>
      <motion.span style={{opacity: opacity}}>{children}</motion.span>
    </span>
  );
};

const AnimatedText = ({ text, className }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "start 0.10"]
  });

  const words = text.split(" ");

  return (
    <p ref={container} className={`flex flex-wrap text-white ${className}`}>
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
    </p>
  );
};

export default AnimatedText; 