import Button from "../Button";
// import { getCldImageURL } from "../../lib/cloud";
import SectionTitle from "../SectionTitle";
import AnimatedTitle from "../AnimatedTitle";
import { Link } from "@remix-run/react";
import { Routespath } from "../../lib/routes";

const Globalranked = () => {
  // const global_img = getCldImageURL('images/global_background_t3bmkk', 3000);

  // console.log(global_img);

  return (
    <div
      className="w-full h-[110vh] md:h-[80vh] xl:h-[110vh] relative"
      // style={{
      //   backgroundImage: `url(${global_img})`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      // }}
    >
      <img 
        src="/images/global_background_t3bmkkk.avif" 
        alt="Dr. Jerome Joseph - Ranked #2 Global Brand Thought Leader" 
        title="Dr. Jerome Joseph - Ranked #2 Global Brand Thought Leader"
        className="w-full h-full object-cover absolute bottom-0 md:left-[-0.94rem]" 
      />
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[150px] relative z-20 px-4 xl:px-0">
        <div className="max-w-4xl m-auto">
          <SectionTitle
            text="ranked #2"
            className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold pb-2"
          />
          <AnimatedTitle
            title="Global Brand Thought Leader"
            containerClass="!uppercase !text-white !sf-inter-heading !text-center !font-bold !text-md md:text-2xl !mb-4 !leading-none"
          />
          <div className="text-sm md:text-lg text-white/80 font-medium text-center mb-4 max-w-2xl m-auto">
            Recognised in 2020 & 2022 for Excellence in Branding and Thought
            Leadership—Inspiring Global Brands to Stand Out and Succeed
          </div>
          <p className="hero-line hero-line-delay-1 text-sm md:text-base 2xl:text-lg text-white/80 font-medium max-w-4xl text-center">
            Dr Jerome Joseph is a global keynote speaker and corporate trainer based in Singapore. Over thirty years he has worked with more than 1,000 brands across 40 countries, delivering keynotes and masterclasses to over 1.2 million people. He is the youngest-ever inductee into the Asia Speaker Hall of Fame, was ranked the No. 2 Global Brand Thought Leader in 2020 and 2022, and is the author of 14 best-selling books.
          </p>
          <div className="flex justify-center pt-3 mt-10">
            <Link to={`${Routespath.ai}`} prefetch="intent">
              <Button text="Experience His Energy" size="large" />
            </Link>
          </div>
        </div>
      </div>
      <img 
        src="/images/global_ranked_btm.svg" 
        alt="Dr. Jerome Joseph Global Branding Ranking and Awards" 
        title="Dr. Jerome Joseph Global Branding Ranking and Awards"
        className="absolute bottom-0 left-0 w-full !h-[160px]" 
      />
      <div className="absolute top-[-5%] rounded-t-[100%] w-full h-[135px] bg-dark-200 shadow-[0_0_100px_100px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
      <div className="absolute bottom-[-1%] w-full h-[60px] bg-dark-200 shadow-[0_0_25px_2px_rgba(0,0,0,0.2)] shadow-[#0A0B11] blur-lg opacity-99"></div>
    </div>
  );
};

export default Globalranked;
