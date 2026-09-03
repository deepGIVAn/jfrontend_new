// import React from 'react'
import { Link } from "@remix-run/react";
// import {  getCldImageURL } from "../lib/cloud";
import { Routespath } from "../lib/routes";

export default function Footer() {
  // const footer_bg = getCldImageURL('images/footer_bg_tawlne');
  const footer_bg = '/images/footer_bg_tawlne.avif';

  return (
    <footer
      className="bg-dark-100 text-white  w-full py-[60px] md:py-[135px] bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${footer_bg})`,
        }}
    >
      <img src="/svg/footer_top.svg" alt="Footer Top Decor" title="Footer Top Decor" className="absolute top-0 w-[100%] !-z-1" />
      
      <div className="py-[0px] md:py-[100px] bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/footer_bg_star.png')",
        }}
      >
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto relative !z-10 px-4 xl:px-0">
          <div className="flex w-full justify-between flex-col md:flex-row gap-8">
            <div>
              <Link to="/"><img className="w-[120px] lg:w-[144px]" src="/images/logo.avif" alt="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker Logo" title="Dr. Jerome Joseph - Global Brand Guru and Hall of Fame Speaker Logo" loading="lazy" decoding="async" /></Link>
              {/* <div className="text-sm md:text-md mt-[16px] md:mt-[20px] leading-6 opacity-100 md:opacity-70 hover:opacity-100">
                Revolutionize your sourcing with
                <br />
                autonomous negotiations
              </div> */}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-[10px] md:gap-4 gap-y-8">
              <div>
                <div className="text-md md:text-lg font-bold">Expertise</div>
                <ul className="flex flex-col mt-[20px] text-sm md:text-sm gap-[10px] md:gap-[16px]">
                  <li><Link to={Routespath.keynotes} className="opacity-70 hover:opacity-100 capitalize">Keynotes</Link></li>
                  <li><Link to={Routespath.keynoteSpeakerSingapore} className="opacity-70 hover:opacity-100 capitalize">Keynote speaker in Singapore</Link></li>
                  <li><Link to={Routespath.corporateTraining}  className="opacity-70 hover:opacity-100 capitalize">Masterclasses</Link></li>
                  <li><Link to={Routespath.personalbrandcoaching}  className="opacity-70 hover:opacity-100 capitalize">Personal brand coaching</Link></li>
                  <li><Link to={Routespath.strategicadvisory}  className="opacity-70 hover:opacity-100 capitalize">Strategic advisory</Link></li>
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
              <div className="md:hidden"></div>
              <div>
                <div className="text-md md:text-lg font-bold">Socials</div>
                <div className="flex flex-row mt-[20px] gap-[10px] md:gap-[14px] items-center">
                  <a target="_blank" rel="noreferrer" href="https://www.instagram.com/jeromebrandguy/" aria-label="Dr Jerome Joseph on Instagram">
                    <img
                      src="/svg/insta.svg"
                      alt="Dr. Jerome Joseph Instagram"
                      title="Follow Dr. Jerome Joseph on Instagram"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.facebook.com/jeromejoseph" aria-label="Dr Jerome Joseph on Facebook">
                    <img
                      src="/svg/facebook.svg"
                      alt="Dr. Jerome Joseph Facebook"
                      title="Follow Dr. Jerome Joseph on Facebook"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://x.com/jeromejoseph" aria-label="Dr Jerome Joseph on X">
                    <img
                      src="/svg/twitter.svg"
                      alt="Dr. Jerome Joseph Twitter"
                      title="Follow Dr. Jerome Joseph on Twitter"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.tiktok.com/@drjeromejoseph" aria-label="Dr Jerome Joseph on TikTok">
                    <img
                      src="/svg/tiktok.svg"
                      alt="Dr. Jerome Joseph TikTok"
                      title="Follow Dr. Jerome Joseph on TikTok"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.youtube.com/jeromejoseph" aria-label="Dr Jerome Joseph on YouTube">
                    <img
                      src="/svg/youtube.svg"
                      alt="Dr. Jerome Joseph YouTube"
                      title="Subscribe to Dr. Jerome Joseph on YouTube"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://open.spotify.com/show/5QfQitEu5hjcuvQUL9fdd6" aria-label="Dr Jerome Joseph Podcast on Spotify">
                    <img
                      src="/svg/spotify.svg"
                      alt="Dr. Jerome Joseph Spotify"
                      title="Listen to Dr. Jerome Joseph on Spotify"
                      className="hover:opacity-100 hover:scale-[1.1] transition-all duration-300 ease-in-out relative hover:top-[-1px]"
                      style={{ minWidth: "18px", maxWidth: "18px", maxHeight: "18px", alignSelf: "center" }}
                    />
                  </a>
                  <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jeromebrandguru" aria-label="Dr Jerome Joseph on LinkedIn">
                    <img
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
