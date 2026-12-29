import {  useMemo, useRef } from "react";
import { sanitizeHtml } from "../../utils/sanitizeHtml";
import Button from "../Button";
import gsap from "../../lib/gsap";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import SectionTitle from "../SectionTitle";
import AnimatedTitle from "../AnimatedTitle";
import { Link } from "react-router";
import { Routespath } from "../../lib/routes";

const VerticalMarquee = ({ isReversed = false, className, ELEMENTS }) => {
  const movingContainer = useRef(null);
  const timeline = useRef(null);

  useGSAP(
    () => {
      const setupInfiniteMarqueeTimeline = () => {
        gsap.set(movingContainer.current, {
          yPercent: isReversed ? -50 : 0,
        });
        timeline.current = gsap
          .timeline({
            defaults: { ease: "none", repeat: -1 },
          })
          .to(movingContainer.current, {
            yPercent: isReversed ? 0 : -50,
            duration: 30,
          })
          .set(movingContainer.current, { yPercent: 0 });
      };

      setupInfiniteMarqueeTimeline();
    },
    { dependencies: [isReversed] }
  );

  let timelineTimeScaleTween = useRef(null);

  const onPointerEnter = () => {
    if (!timeline.current) return;
    timelineTimeScaleTween.current?.kill();
    timelineTimeScaleTween.current = gsap.to(timeline.current, {
      timeScale: 0.25,
      duration: 0.4,
    });
  };

  const onPointerLeave = () => {
    if (!timeline.current) return;
    timelineTimeScaleTween.current?.kill();
    timelineTimeScaleTween.current = gsap.to(timeline.current, {
      timeScale: 1,
      duration: 0.2,
    });
  };

  const list = useMemo(
    () => (
      <div className={clsx("flex-col w-full items-center gap-5 bg-transparent", className)}>
        {ELEMENTS.map((item, index) => (
          <div
            key={index}
            className={clsx(
              "relative w-full max-w-full rounded-2xl border border-gray-600 px-4 py-4 last:mb-5 text-white bg-white/10 backdrop-blur-3xl  border-white/15"
            )}
            style={{
              // height: "100px",
              // width: "300",
              // background: "rgba(255, 255, 255, 0.3)", // Transparent white
              // backdropFilter: "blur(10px)", // Apply the blur effect
              // WebkitBackdropFilter: "blur(10px)", // For Safari support
              boxShadow: "0 12px 12px rgba(0, 0, 0, 0.1)", // Optional shadow for depth
            }}
          >
            <blockquote>
              <div className="flex justify-center items-center font-medium  bg-dark-100 text-white h-[2.5rem] w-[2.5rem] rounded-full mb-5">
								{item?.name?.charAt(0).toUpperCase()}
              </div>
							<div
								className="relative z-20 text-sm leading-[1.6] text-white font-medium"
								dangerouslySetInnerHTML={{ __html: sanitizeHtml(item?.review) }}
							/>
              <div className="my-5 border-t border-white/25"></div>
              <div className="relative z-20 mt-6 flex flex-col">
								{item?.name.length > 1 && (
									<span className="text-md leading-[1.2] mb-2 text-white font-medium">
										{item?.name}
									</span>
								)}
                <span className="text-sm leading-[1.2] text-white/60 font-medium">
                  {item?.designation}
                </span>
              </div>
            </blockquote>
          </div>
        ))}
      </div>
    ),
    [ELEMENTS, className]
  );

  return (
    <>
      <div
        className="max-h-full select-none overflow-hidden"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
        }}
      >
        <div ref={movingContainer} className="flex flex-col w-full">
          {list}
          {list}
        </div>
      </div>
    </>
  );
};

const PersonalTestimonials = ({ testimonials }) => {
	const size1 = Math.ceil(testimonials.length / 3); // 7
	const size2 = Math.ceil((testimonials.length - size1) / 2); // 6
	// const size3 = testimonials.length - size1 - size2; // 6

	const CARDS1 = testimonials.slice(0, size1);
	const CARDS2 = testimonials.slice(size1, size1 + size2);
	const CARDS3 = testimonials.slice(size1 + size2);
	// console.log(CARDS1, CARDS2, CARDS3);
  
  return (
    <div className="bg-dark-100 text-white relative">
      <div className="container pt-[60px] md:pt-[80px] pb-[40px] relative z-10">
        <div className="max-w-4xl m-auto px-4 xl:px-0">
          <SectionTitle
            text="Testimonials"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
          />
          <AnimatedTitle
            title="trusted by brands & leaders worldwide"
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md !md:text-2xl !mb-4 !leading-none"
          />
        </div>
        <div className="py-[20px] md:py-[40px] max-w-6xl 2xl:max-w-[1440px] mx-auto">
          <div className="relative flex h-[840px] w-full">
            <div
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 h-[840px]"
              style={{
                background:
                  "radial-gradient(circle at bottom right, #0A0B11, transparent)",
              }}
            >
              <VerticalMarquee className={'hidden md:flex'} ELEMENTS={[...CARDS1, ...CARDS1]} />
              <VerticalMarquee isReversed className={'flex'} ELEMENTS={[...CARDS2, ...CARDS2]} />
              <VerticalMarquee className={'hidden xl:flex'} ELEMENTS={[...CARDS3, ...CARDS3]} />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center mt-[40px]">
            <div className="text-sm md:text-lg text-white/60 font-semibold text-center mb-10 max-w-5xl 2xl:max-w-6xl m-auto">
                Join the ranks of industry leaders, entrepreneurs, and professionals who&apos;ve transformed their personal brands. Start your journey today
            </div>
          <Link to={`${Routespath.contact}`} prefetch="intent">
            <Button text="Explore Coaching Options" size="large" />
          </Link>
        </div>
      </div>
      <img loading="lazy" decoding="async" src="/images/ecc.avif" alt="" className="absolute -top-96 left-0 -z-1" />
    </div>
  );
};

export default PersonalTestimonials;
