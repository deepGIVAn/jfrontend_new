import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle";

const DynamicSections = ({ page }) => {
  if (!page?.sections || page.sections.length === 0) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <div className="bg-dark-100 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-6xl 2xl:max-w-[1440px] mx-auto px-4 xl:px-0 py-16 md:py-32 space-y-24 md:space-y-48">
        {page.sections.map((section, index) => {
          const isImageLeft = index % 2 === 0;
          
          return (
            <motion.div
              key={index}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${
                !isImageLeft ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Image Column */}
              <motion.div 
                variants={itemVariants}
                className="w-full md:w-1/2 relative group"
              >
                {/* Glow back-effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl z-10">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    src={section.imageUrl || "/images/placeholder.jpg"}
                    alt={section.imageAlt || section.title}
                    title={section.imageAlt || section.title}
                    className="w-full aspect-[4/5] md:aspect-[4/3] object-cover"
                  />
                  {/* Subtle Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-100/40 via-transparent to-transparent opacity-60"></div>
                </div>

                {/* Decorative border element */}
                <div className={`absolute -bottom-6 ${isImageLeft ? '-right-6' : '-left-6'} w-32 h-32 border-b-2 border-r-2 border-blue-500/30 rounded-br-3xl hidden md:block`}></div>
              </motion.div>

              {/* Content Column */}
              <motion.div 
                variants={itemVariants}
                className="w-full md:w-1/2 space-y-6 md:space-y-8"
              >
                <div>
                  <SectionTitle
                    text={section.title}
                    className="uppercase text-white sf-inter-heading text-2xl md:text-5xl font-extrabold pb-2 tracking-tight"
                  />
                  <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
                </div>

                <motion.div 
                  className="text-white/70 text-base md:text-xl leading-relaxed sf-inter-paragraph font-medium"
                >
                  <p className="border-l-2 border-white/5 pl-6">
                    {section.description}
                  </p>
                </motion.div>

                {/* Optional Adornment */}
                <motion.div 
                  className="flex items-center gap-4 pt-4"
                >
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-dark-100 bg-blue-600/20 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white/50">
                        {i}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs uppercase tracking-widest text-white/30 font-bold">Dr. Jerome Joseph Experience</span>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default DynamicSections;
