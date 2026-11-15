import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import Button from "../Button";
import { AVATAR_URL, FRONTEND_URL } from "../../env";

export default function AIAvatarSecond() {
  return (
    <>
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        // titleComponent={
        //   <>
        //     <h1 className="text-4xl font-semibold text-black dark:text-white">
        //       Unleash the power of <br />
        //       <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
        //         Scroll Animations
        //       </span>
        //     </h1>
        //   </>
        // }
      >
        <img loading="lazy" decoding="async"
          src={`${FRONTEND_URL}/images/jerome_animation.avif`}
          alt="Dr. Jerome Joseph AI Twin - Global Brand Guru AI Motivational Speaker"
          title="Dr. Jerome Joseph AI Twin - Global Brand Guru AI Motivational Speaker"
          // height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
     {/* <ContainerScroll />  */}
    </>
  )
}

const ContainerScroll = ({
  titleComponent,
  children
}) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const handleBotNavigate = () => {
    window.location.href = AVATAR_URL;
  };

  return (
    <div
      className="h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-10"
      ref={containerRef}>
      <div
        className="py-10 md:py-80 w-full relative"
        style={{
          perspective: "1000px",
        }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
        <div className="flex justify-center mt-2">
          <Button text="Talk to Dr. Jerome Joseph AI TWIN" size="large" onClick={handleBotNavigate} />
        </div>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  titleComponent
}) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="div max-w-5xl mx-auto text-center">
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        // boxShadow: `0 0 10px 2px rgba(192, 192, 192, 0.28), 0 0 24px 8px rgba(192, 192, 192, 0.14)`,
        // boxShadow:
        //   "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="max-w-5xl 2xl:max-w-7xl -mt-8 pt-12 mx-auto  w-full rounded-[30px]">
      <div
        className="h-full w-full  overflow-hidden rounded-2xl md:rounded-2xl">
        {children}
      </div>
    </motion.div>
  );
};
