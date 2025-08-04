import { motion } from "framer-motion";

const SectionTitleH4 = ({ text, className }) => {
  return (
    <motion.h4
      initial={{ opacity: 0, y: 50, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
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
    </motion.h4>
  );
};

export default SectionTitleH4;
