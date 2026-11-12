import { useState, useEffect, lazy, Suspense } from "react";
import Expertise from "../components/homepage/Expertise";
import Globalranked from "../components/homepage/Globalranked";
import Herosection from "../components/homepage/Herosection";
import HomepageFaq from "../components/homepage/HomepageFaq";
import HomepageSeoCopy from "../components/homepage/HomepageSeoCopy";
import Whychoose from "../components/homepage/Whychoose";
import WebLayout from "../layouts/WebLayout";
import useDeviceType from "../lib/device";
import { AVATAR_URL } from "../env";

const BusinessExcellence = lazy(() => import("../components/homepage/BusinessExcellence"));
const Globalpresence = lazy(() => import("../components/homepage/Globalpresence"));
const AIAvatarSecond = lazy(() => import("../components/homepage/AIAvatarSecond"));
const ThoughtLeadership = lazy(() => import("../components/homepage/ThoughtLeadership"));
const Inspiration = lazy(() => import("../components/homepage/Inspiration"));
const Testimonials = lazy(() => import("../components/homepage/Testimonials"));
const Enquiryform = lazy(() => import("../components/meeting/Enquiryform"));
const WavingBot = lazy(() => import("../components/WavingBot"));
const BookPopup = lazy(() => import("../components/BookPopup"));

function BelowFold({ children }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let idleId;
    let timerId;
    const reveal = () => setShow(true);
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(reveal, { timeout: 2500 });
    } else {
      timerId = setTimeout(reveal, 1200);
    }
    return () => {
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  if (!show) return <div className="min-h-[40vh]" aria-hidden="true" />;
  return <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>{children}</Suspense>;
}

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
    }, 15000);

    return () => clearTimeout(timer);
  }, [showOverlays]);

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
        <BelowFold>
          <BusinessExcellence />
        </BelowFold>
        <Globalranked />
        <Whychoose />
        {/* <HomepageSeoCopy /> */}
        {isDesktop && (
          <BelowFold>
            <Globalpresence />
          </BelowFold>
        )}
        <Expertise />
        {isDesktop && (
          <BelowFold>
            <AIAvatarSecond />
          </BelowFold>
        )}
        <BelowFold>
          <ThoughtLeadership />
        </BelowFold>
        <BelowFold>
          <Inspiration blogs={blogs} />
        </BelowFold>
        <BelowFold>
          <div className="bg-dark-100 pt-14 md:pt-20">
            <Enquiryform title="Contact Dr. Jerome Joseph" />
          </div>
        </BelowFold>
        <HomepageFaq />
        <BelowFold>
          <Testimonials testimonials={testimonials} />
        </BelowFold>
      </div>
    </WebLayout>
  )
}
