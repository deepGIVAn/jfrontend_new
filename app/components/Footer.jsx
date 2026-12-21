// import React from 'react'
import { Link } from "@remix-run/react";
// import {  getCldImageURL } from "../lib/cloud";
import { Routespath } from "../lib/routes";

const footerExpertiseLinks = [
  { title: "Keynotes", link: "/keynotes" },
  { title: "Masterclasses", link: "/corporate-training" },
  { title: "Personal Brand Coaching", link: "/personal-brand-coaching" },
  { title: "Strategic Advisory", link: "/strategic-advisory" },
  { title: "5 Branding Trends for 2027", link: "/future-of-branding" },
];

const footerSpeakingLinks = [
  { title: "AI Keynote Speaker", link: "/ai-keynote-speaker-asia" },
  { title: "AI Keynote Speaker Singapore", link: "/ai-keynote-speaker-singapore" },
  { title: "Leadership Keynote Speaker", link: "/leadership-keynote-speaker" },
  { title: "Internal Branding Speaker", link: "/internal-branding-speaker" },
  { title: "Keynote Speaker Asia", link: "/best-keynote-speaker-asia" },
  { title: "Keynote Speaker Malaysia", link: "/best-keynote-speaker-in-malaysia" },
  { title: "Keynote Speaker Dubai", link: "/keynote-speaker-dubai" },
  { title: "AI Speaker for Financial Services", link: "/ai-speaker-for-financial-services" },
];

const footerTrainingLinks = [
  { title: "AI Training", link: "/ai-training" },
  { title: "Sales Training", link: "/sales-training" },
  { title: "Sales Training Singapore", link: "/sales-training-singapore" },
  { title: "Corporate Training Singapore", link: "/corporate-training-singapore" },
  { title: "Sales Training for Financial Services", link: "/sales-training-for-financial-services" },
  { title: "AI Training for Insurance Agents", link: "/ai-training-for-insurance-agents" },
  { title: "Global Sales Academy", link: "https://theglobalsalesacademy.com/", external: true },
];

export default function Footer() {
  // const footer_bg = getCldImageURL('images/footer_bg_tawlne');
  const footer_bg = '/images/footer_bg_tawlne.avif';

  return (
    <footer className="bg-[#0A0B11] text-white w-full relative overflow-hidden pt-[60px] md:pt-[135px] pb-[220px] md:pb-[300px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${footer_bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage: "url('/images/footer_bg_star.png')",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
        }}
      />
      <img loading="lazy" decoding="async" src="/svg/footer_top.svg" alt="" className="absolute top-0 w-[100%] z-[2]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(to bottom, #0A0B11 0%, #0A0B11 62%, rgba(10,11,17,0.97) 70%, rgba(10,11,17,0.78) 78%, rgba(10,11,17,0.45) 86%, rgba(10,11,17,0.15) 93%, rgba(10,11,17,0) 100%)",
        }}
      />
      
      <div className="relative z-10 py-[0px] md:py-[100px]">
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative z-10 px-4 xl:px-0">
          <div className="flex w-full justify-between flex-col md:flex-row gap-8">
            <div>
              <Link to="/"><img className="w-[120px] lg:w-[144px]" src="/images/logo.avif" alt="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker Logo" title="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker Logo" loading="lazy" decoding="async" /></Link>
              {/* <div className="text-sm md:text-md mt-[16px] md:mt-[20px] leading-6 opacity-100 md:opacity-70 hover:opacity-100">
                Revolutionize your sourcing with
                <br />
                autonomous negotiations
              </div> */}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[repeat(3,auto)] gap-x-6 md:gap-x-8 lg:gap-x-12 2xl:gap-x-16 gap-y-8 lg:gap-y-12">
              <div>
                <div className="text-md md:text-lg font-bold">Expertise</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px] xl:whitespace-nowrap">
                  {footerExpertiseLinks.map((item) => (
                    <li key={item.link}><Link to={item.link} className="opacity-70 hover:opacity-100">{item.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-md md:text-lg font-bold">Speaking</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px] xl:whitespace-nowrap">
                  {footerSpeakingLinks.map((item) => (
                    <li key={item.link}><Link to={item.link} className="opacity-70 hover:opacity-100">{item.title}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-md md:text-lg font-bold">Training</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px] xl:whitespace-nowrap">
                  {footerTrainingLinks.map((item) => (
                    <li key={item.link}>
                      {item.external ? (
                        <a href={item.link} className="opacity-70 hover:opacity-100">{item.title}</a>
                      ) : (
                        <Link to={item.link} className="opacity-70 hover:opacity-100">{item.title}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-md md:text-lg font-bold">Knowledge hub</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px]">
                  <li><Link to={Routespath.books}  className="opacity-70 hover:opacity-100">Books</Link></li>
                  <li><Link to={Routespath.blogs}  className="opacity-70 hover:opacity-100">Blogs</Link></li>
                  <li><Link to={Routespath.podcasts}  className="opacity-70 hover:opacity-100">Podcasts</Link></li>
                  <li><Link to={Routespath.vlogs}  className="opacity-70 hover:opacity-100">Videos</Link></li>
                </ul>
              </div>
              <div>
                <div className="text-md md:text-lg font-bold">Pages</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px]">
                  <li><Link to={Routespath.about}  className="opacity-70 hover:opacity-100">About Dr. Jerome Joseph</Link></li>
                  <li><Link to={Routespath.ai}  className="opacity-70 hover:opacity-100">Meet Dr. Jerome AI</Link></li>
                  <li><Link to={Routespath.onlineacademy}  className="opacity-70 hover:opacity-100">Online Academy</Link></li>
                  <li><Link to={Routespath.meeting}  className="opacity-70 hover:opacity-100">Meeting Planner</Link></li>
                  <li><Link to={Routespath.contact}  className="opacity-70 hover:opacity-100">Contact us</Link></li>
                  <li><Link to={Routespath.siteIndex}  className="opacity-70 hover:opacity-100">Site Index</Link></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <div className="text-md md:text-lg font-bold">Socials</div>
                <div className="flex flex-row mt-[20px] gap-[10px] md:gap-[14px] items-center">
                  <a target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
                    <img loading="lazy" decoding="async"
                      src="/svg/insta.svg"
                      alt="Dr. Jerome Joseph Instagram"
                      title="Follow Dr. Jerome Joseph on Instagram"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.facebook.com/jeromejoseph" aria-label="Dr Jerome Joseph on Facebook">
                    <img loading="lazy" decoding="async"
                      src="/svg/facebook.svg"
                      alt="Dr. Jerome Joseph Facebook"
                      title="Follow Dr. Jerome Joseph on Facebook"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://x.com/jeromejoseph" aria-label="Dr Jerome Joseph on X">
                    <img loading="lazy" decoding="async"
                      src="/svg/twitter.svg"
                      alt="Dr. Jerome Joseph Twitter"
                      title="Follow Dr. Jerome Joseph on Twitter"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
                    <img loading="lazy" decoding="async"
                      src="/svg/tiktok.svg"
                      alt="Dr. Jerome Joseph TikTok"
                      title="Follow Dr. Jerome Joseph on TikTok"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.youtube.com/jeromejoseph" aria-label="Dr Jerome Joseph on YouTube">
                    <img loading="lazy" decoding="async"
                      src="/svg/youtube.svg"
                      alt="Dr. Jerome Joseph YouTube"
                      title="Subscribe to Dr. Jerome Joseph on YouTube"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://open.spotify.com/show/5QfQitEu5hjcuvQUL9fdd6" aria-label="Dr Jerome Joseph Podcast on Spotify">
                    <img loading="lazy" decoding="async"
                      src="/svg/spotify.svg"
                      alt="Dr. Jerome Joseph Spotify"
                      title="Listen to Dr. Jerome Joseph on Spotify"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
                    <img loading="lazy" decoding="async"
                      src="/svg/linkedin.svg"
                      alt="Dr. Jerome Joseph LinkedIn"
                      title="Follow Dr. Jerome Joseph on LinkedIn"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
