import { useState, useRef } from "react";
import clsx from "clsx";
import useDeviceType from "../lib/device";

const Button = ({ text, size, onClick, customclassName, nohover=false, children, ...props }) => {
  const { isMobile } =  useDeviceType();
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const [transformStyle, setTransformStyle] = useState("");
  const hoverButtonRef = useRef(null);

  const buttonStyles = {
    small:
      "overflow-hidden bg-white border border-white text-black py-3 2xl:py-4 px-5 2xl:px-7 rounded-full font-semibold text-xs 2xl:!text-[14px] transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15",
    large:
      "overflow-hidden bg-white border border-white text-black py-[13px] px-[30px] rounded-full font-semibold text-md 2xl:text-lg transition-all duration-100 hover:text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15",
    smallin:"overflow-hidden text-white bg-dark-100/30 border border-white/15 backdrop-blur-md py-3 2xl:py-4 px-5 2xl:px-7 rounded-full font-semibold text-xs 2xl:!text-[14px] transition-all duration-100",
    largein: "overflow-hidden text-white bg-dark-100/30 border border-white/15 backdrop-blur-md py-[13px] px-[30px] rounded-full font-semibold text-md 2xl:text-lg transition-all duration-100",
  };

  const mobilebuttonStyles = {
    small: "overflow-hidden bg-white border border-white text-black py-3 px-5 rounded-full font-semibold text-xs",
    large: "overflow-hidden bg-white border border-white text-black py-[10px] px-[24px] rounded-full font-semibold text-sm",
    smallin: "overflow-hidden text-white bg-dark-100/30 border border-white/15 backdrop-blur-md py-3 px-5 rounded-full font-semibold text-xs",
  };

  if (size === "Unknown-small") {
    return (
      <button 
        // {...props} 
        className="text-white bg-transparent rounded-full font-semibold text-sm border-none">
        {text || children}
      </button>
    );
  }

  if (nohover) {
    return (
      <button
        className={clsx(mobilebuttonStyles[size], customclassName)}
        onClick={onClick}
        // {...props}
      >
        {text || children}
      </button>
    );
  }


  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });

    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    setTransformStyle(
      `perspective(100px) rotateX(${(relativeY - 0.5) * 5}deg) rotateY(${
        (relativeX - 0.5) * -5
      }deg) scale3d(1.04, 1.04, 1.04)`
    );
  };

  if (isMobile) {
    return (
      <button
        className={clsx(mobilebuttonStyles[size], 'block md:hidden', customclassName)}
        onClick={onClick}
        // {...props}
      >
        {text || children}
      </button>
    );
  }

  return (
      <button
        ref={hoverButtonRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHoverOpacity(1)}
        onMouseLeave={() => {
          setHoverOpacity(0);
          setTransformStyle("");
        }}
        className={clsx(buttonStyles[size], 'hidden md:block', customclassName)}
        style={{ transform: transformStyle }}
        onClick={onClick}
        // {...props}
      >
        {/* Radial gradient hover effect */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-100"
          style={{
            opacity: hoverOpacity,
            background: `radial-gradient(50px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
          }}
        />
        {text || children}
      </button>
  );
};

export default Button;