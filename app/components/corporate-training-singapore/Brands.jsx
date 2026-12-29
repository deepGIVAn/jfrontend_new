// import React from 'react'
import SectionTitle from "../SectionTitle"
import LogoMarquee from "../common/LogoMarquee"

const CLIENT_LOGO_ALTS = {
	"1_m.png": "KFC logo",
	"2_m.png": "Citibank logo",
	"3_m.png": "Novo Nordisk logo",
	"4_m.png": "OCBC Bank logo",
	"5_m.png": "PacificLight logo",
	"6_m.png": "Pfizer logo",
	"7_m.png": "Prudential logo",
	"8_m.png": "QIAGEN logo",
	"9_m.png": "The Ritz-Carlton logo",
	"10_m.png": "SABIC logo",
	"11_m.png": "SAP logo",
	"12_m.png": "Sentosa logo",
	"13_m.png": "Singapore Airlines logo",
	"14_m.png": "Singapore Post logo",
	"15_m.png": "Singtel logo",
	"16_m.png": "SP Group logo",
	"17_m.png": "Standard Chartered logo",
	"18_m.png": "TikTok logo",
	"19_m.png": "Fuji Xerox logo",
	"20_m.png": "Great Eastern logo",
	"21_m.png": "GuocoLand logo",
	"22_m.png": "Heineken logo",
	"23_m.png": "Hologic logo",
	"24_m.png": "Honda logo",
	"25_m.png": "HSBC logo",
	"26_m.png": "Human Capital Leadership Institute logo",
	"27_m.png": "Lazada logo",
	"28_m.avif": "Lexus logo",
	"29_m.png": "Manulife logo",
	"30_m.png": "Marriott logo",
	"31_m.png": "Master Builders Solutions logo",
	"32_m.png": "Mercedes-Benz logo",
	"33_m.png": "NEA logo",
	"34_m.png": "Nike logo",
	"35_m.png": "Astellas logo",
	"36_m.png": "Baker Hughes logo",
	"37_m.png": "BASF logo",
	"38_m.png": "Changi Airport Singapore logo",
	"39_m.png": "Civil Service College logo",
	"40_m.png": "DBS Bank logo",
	"41_m.png": "Dell Technologies logo",
	"42_m.png": "DHL Express logo",
	"43_m.png": "ExxonMobil logo",
	"44_m.png": "AIA logo",
	"45_m.png": "APB Singapore logo",
};

function clientLogoAlt(imagePath) {
	const filename = String(imagePath || "").split("/").pop();
	return CLIENT_LOGO_ALTS[filename] || "Client logo";
}

const Brands = () => {
  const brandsTitle = "Trusted by Organisations and Leadership Teams in Singapore and Around the World";
  const brandsSubtitle = "Dr. Jerome Joseph works with organisations, leaders and teams in Singapore and around the world. His training covers branding, sales, leadership, AI, company culture and customer experience.";

  return (
    <div className='w-full bg-dark-100 text-white relative z-[50]' id='hero-section'>
      <div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[40px] md:pt-[30px] md:pb-[20px] md:py-[40px] px-4 xl:px-0">
        <div className="max-w-5xl 2xl:max-w-6xl m-auto">
            <SectionTitle
              text={brandsTitle}
              className="uppercase text-white sf-inter-heading text-center text-2xl md:text-4xl font-bold mb-4"
            />
            <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
              {brandsSubtitle}
            </div>
        </div>
      </div>
      <img src="/images/about_brand.png" alt="" className="pointer-events-none absolute right-0 -top-52" loading="lazy" decoding="async" />
      <div className="py-0 pb-[40px] md:pb-[80px] md:pt-[1rem] overflow-x-hidden opacity-60">
        <Marquee />
      </div>
    </div>
  )
}

export default Brands

const Marquee = () => {
  const upperMarquee = [
    "/images/1_m.png",
    "/images/2_m.png",
    "/images/3_m.png",
    "/images/4_m.png",
    "/images/5_m.png",
    "/images/6_m.png",
    "/images/7_m.png",
    "/images/8_m.png",
    "/images/9_m.png",
    "/images/10_m.png",
    "/images/11_m.png",
    "/images/12_m.png",
    "/images/13_m.png",
    "/images/14_m.png",
    "/images/15_m.png",
    "/images/16_m.png",
    "/images/17_m.png",
    "/images/18_m.png",
    "/images/19_m.png",
    "/images/20_m.png",
    "/images/21_m.png",
    "/images/22_m.png",
    "/images/23_m.png",
    "/images/24_m.png",
    "/images/25_m.png",
    "/images/26_m.png",
    "/images/27_m.png",
    "/images/28_m.avif",
    "/images/29_m.png",
    "/images/30_m.png",
    "/images/31_m.png",
    "/images/32_m.png",
    "/images/33_m.png",
    "/images/34_m.png",
    "/images/35_m.png",
    "/images/36_m.png",
    "/images/37_m.png",
    "/images/38_m.png",
    "/images/39_m.png",
    "/images/40_m.png",
    "/images/41_m.png",
    "/images/42_m.png",
    "/images/43_m.png",
    "/images/44_m.png",
    "/images/45_m.png",
  ]

  const lowerMarquee = [
    "/images/41_m.png",
    "/images/42_m.png",
    "/images/43_m.png",
    "/images/44_m.png",
    "/images/45_m.png",
    "/images/36_m.png",
    "/images/37_m.png",
    "/images/38_m.png",
    "/images/39_m.png",
    "/images/40_m.png",
    "/images/31_m.png",
    "/images/32_m.png",
    "/images/33_m.png",
    "/images/34_m.png",
    "/images/35_m.png",
    "/images/26_m.png",
    "/images/27_m.png",
    "/images/28_m.avif",
    "/images/29_m.png",
    "/images/30_m.png",
    "/images/21_m.png",
    "/images/22_m.png",
    "/images/23_m.png",
    "/images/24_m.png",
    "/images/25_m.png",
    "/images/16_m.png",
    "/images/17_m.png",
    "/images/18_m.png",
    "/images/19_m.png",
    "/images/20_m.png",
    "/images/11_m.png",
    "/images/12_m.png",
    "/images/13_m.png",
    "/images/14_m.png",
    "/images/15_m.png",
    "/images/6_m.png",
    "/images/7_m.png",
    "/images/8_m.png",
    "/images/9_m.png",
    "/images/10_m.png",
    "/images/1_m.png",
    "/images/2_m.png",
    "/images/3_m.png",
    "/images/4_m.png",
    "/images/5_m.png",
  ]

  return (
    <div>
      <LogoMarquee
        items={upperMarquee}
        getAlt={(index) => clientLogoAlt(upperMarquee[index])}
      />
      <div className="mt-6 md:mt-12">
        <LogoMarquee
          items={lowerMarquee}
          reverse
          getAlt={(index) => clientLogoAlt(lowerMarquee[index])}
        />
      </div>
    </div>
  );
}
