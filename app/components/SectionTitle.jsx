import { motion } from "framer-motion";

const SectionTitle = ({ text, className, id }) => {
  return (
    <motion.h2
      id={id}
      initial={false}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`${className} heading-class`}
      style={{
        textShadow: `
          0px -3.8px 33px rgba(255, 255, 255, 0.2),
          0px -0.8px 18px rgba(255, 90, 0, 0.05),
          0px 0.8px 18px rgba(0, 87, 255, 0.05)
        `,
      }}
    >
      {text}
    </motion.h2>
  );
};

export default SectionTitle;
