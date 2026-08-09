import { useState, useEffect, lazy, Suspense } from "react";
// import AIAvatar from "../components/homepage/AIAvatar";
import BusinessExcellence from "../components/homepage/BusinessExcellence";
import Expertise from "../components/homepage/Expertise";
import Globalpresence from "../components/homepage/Globalpresence";
import Globalranked from "../components/homepage/Globalranked";
import Herosection from "../components/homepage/Herosection";
import Inspiration from "../components/homepage/Inspiration";
import Testimonials from "../components/homepage/Testimonials";
import ThoughtLeadership from "../components/homepage/ThoughtLeadership";
import Whychoose from "../components/homepage/Whychoose";
import WebLayout from "../layouts/WebLayout";
import useDeviceType from "../lib/device";
import AIAvatarSecond from "../components/homepage/AIAvatarSecond";
import { AVATAR_URL } from "../env";
// import Faqs from "../components/homepage/Faqs";

const WavingBot = lazy(() => import("../components/WavingBot"));
const BookPopup = lazy(() => import("../components/BookPopup"));

export default function Homepage({ blogs , testimonials }) {
  const { isDesktop } =  useDeviceType();
  const [isBookPopupOpen, setIsBookPopupOpen] = useState(false);
  const [showOverlays, setShowOverlays] = useState(false);

  useEffect(() => {
    const idleOrTimeout = () => setShowOverlays(true);
    let idleId;
    let timerId;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(idleOrTimeout, { timeout: 4000 });
    } else {
      timerId = setTimeout(idleOrTimeout, 3500);
    }
    return () => {
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!showOverlays) return;
    if (typeof window !== "undefined" && sessionStorage.getItem("hasSeenBookPopup")) {
      return;
    }

    const timer = setTimeout(() => {
      setIsBookPopupOpen(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hasSeenBookPopup", "true");
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, [showOverlays]);

  // Navigation handler for the bot button
  const handleBotNavigate = () => {
    window.location.href = AVATAR_URL;
  };

  return (
    <WebLayout>
      {showOverlays && (
        <Suspense fallback={null}>
          <WavingBot onNavigate={handleBotNavigate} />
          <BookPopup
            isOpen={isBookPopupOpen}
            onClose={() => setIsBookPopupOpen(false)}
          />
        </Suspense>
      )}
      <div className="bg-dark-100 overflow-hidden">
        <Herosection />
        <BusinessExcellence />
        <Globalranked />
        <Whychoose />
        {isDesktop && 
          <Globalpresence />
        }
        <Expertise />
        {isDesktop && 
          <AIAvatarSecond />
        }
        {/* {isDesktop && 
          <AIAvatar />
        } */}
        <ThoughtLeadership />
        <Inspiration blogs={blogs} />
        {/* <Faqs /> */}
        <Testimonials testimonials={testimonials} />
      </div>
    </WebLayout>
  )
}
