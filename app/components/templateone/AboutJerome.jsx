import { Link } from "@remix-run/react";
import AnimatedTitle from "../AnimatedTitle";
import SectionTitle from "../SectionTitle";
import Button from "../Button";
import { Routespath } from "../../lib/routes";

export default function AboutJerome({ page }) {
  return (
    <div
      className="w-full h-[110vh] md:h-[80vh] xl:h-[110vh] relative"
    >
      <img src="/images/global_background_t3bmkk.avif" alt="Dr. Jerome Joseph - Top AI Keynote Speaker & Motivational Speaker Singapore" title="Dr. Jerome Joseph - Top AI Keynote Speaker & Motivational Speaker Singapore" className="w-full h-full object-cover absolute bottom-0" />
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[150px] pb-[50px] md:pb-[150px] relative z-20 px-4 xl:px-0">
        <div className="max-w-4xl m-auto">
          <SectionTitle
            text={page.aboutTitle || ''}
            className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold pb-2"
          />
          <AnimatedTitle
            title={page.aboutSubtitle || ''}
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
          />
        </div>
          <div className="text-sm md:text-lg text-white/70 font-medium text-center mb-10">
            {page.aboutContent || ''}
          </div>
          <div className="flex justify-center pt-3">
            <Link to={`${Routespath.ai}`} prefetch="intent">
              <Button text="Experience His Energy" size="large" />
            </Link>
          </div>
      </div>
      <img src="/images/global_ranked_btm.svg" alt="Global Keynote Speaker & Leadership Speaker Singapore" title="Global Keynote Speaker & Leadership Speaker Singapore" className="absolute bottom-0 left-0 w-full !h-[160px]" />
      <div className="absolute top-[-5%] rounded-t-[100%] w-full h-[135px] bg-dark-200 shadow-[0_0_100px_100px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
      <div className="absolute bottom-[-1%] w-full h-[60px] bg-dark-200 shadow-[0_0_25px_2px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
    </div>
  );
}
