import SectionTitle from "../SectionTitle";
import LogoMarquee from "../common/LogoMarquee";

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
	const brandsTitle =
		"Trusted by Organisations and Leadership Teams Worldwide";
	const brandsSubtitle =
		"AI training, AI keynote speaker sessions, and enterprise AI programmes delivered for leadership teams and organisations focused on practical artificial intelligence adoption and business transformation.";

	return (
		<div className="w-full bg-dark-100 text-white relative z-[50] overflow-x-hidden" id="brands">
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
			<img
				src="/images/ai-training/about_brand.webp"
				alt=""
				className="absolute right-0 -top-52 max-w-[50%] lg:max-w-[65%] xl:max-w-none pointer-events-none select-none"
				loading="lazy"
				decoding="async"
			/>
			<div className="py-0 pb-[40px] md:pb-[80px] md:pt-[1rem] overflow-x-hidden opacity-60">
				<Marquee />
			</div>
		</div>
	);
};

export default Brands;

const Marquee = () => {
	const OPT = "/images/ai-training/brands";
	const upperMarquee = [
		`${OPT}/1_m.png`,
		`${OPT}/2_m.png`,
		`${OPT}/3_m.png`,
		`${OPT}/4_m.png`,
		`${OPT}/5_m.png`,
		`${OPT}/6_m.png`,
		`${OPT}/7_m.png`,
		`${OPT}/8_m.png`,
		`${OPT}/9_m.png`,
		`${OPT}/10_m.png`,
		`${OPT}/11_m.png`,
		`${OPT}/12_m.png`,
		`${OPT}/13_m.png`,
		`${OPT}/14_m.png`,
		`${OPT}/15_m.png`,
		`${OPT}/16_m.png`,
		`${OPT}/17_m.png`,
		`${OPT}/18_m.png`,
		`${OPT}/19_m.png`,
		`${OPT}/20_m.png`,
		`${OPT}/21_m.png`,
		`${OPT}/22_m.png`,
		`${OPT}/23_m.png`,
		`${OPT}/24_m.png`,
		`${OPT}/25_m.png`,
		`${OPT}/26_m.png`,
		`${OPT}/27_m.png`,
		`${OPT}/28_m.avif`,
		`${OPT}/29_m.png`,
		`${OPT}/30_m.png`,
		`${OPT}/31_m.png`,
		`${OPT}/32_m.png`,
		`${OPT}/33_m.png`,
		`${OPT}/34_m.png`,
		`${OPT}/35_m.png`,
		`${OPT}/36_m.png`,
		`${OPT}/37_m.png`,
		`${OPT}/38_m.png`,
		`${OPT}/39_m.png`,
		`${OPT}/40_m.png`,
		`${OPT}/41_m.png`,
		`${OPT}/42_m.png`,
		`${OPT}/43_m.png`,
		`${OPT}/44_m.png`,
		`${OPT}/45_m.png`,
	];

	const lowerMarquee = [
		`${OPT}/41_m.png`,
		`${OPT}/42_m.png`,
		`${OPT}/43_m.png`,
		`${OPT}/44_m.png`,
		`${OPT}/45_m.png`,
		`${OPT}/36_m.png`,
		`${OPT}/37_m.png`,
		`${OPT}/38_m.png`,
		`${OPT}/39_m.png`,
		`${OPT}/40_m.png`,
		`${OPT}/31_m.png`,
		`${OPT}/32_m.png`,
		`${OPT}/33_m.png`,
		`${OPT}/34_m.png`,
		`${OPT}/35_m.png`,
		`${OPT}/26_m.png`,
		`${OPT}/27_m.png`,
		`${OPT}/28_m.avif`,
		`${OPT}/29_m.png`,
		`${OPT}/30_m.png`,
		`${OPT}/21_m.png`,
		`${OPT}/22_m.png`,
		`${OPT}/23_m.png`,
		`${OPT}/24_m.png`,
		`${OPT}/25_m.png`,
		`${OPT}/16_m.png`,
		`${OPT}/17_m.png`,
		`${OPT}/18_m.png`,
		`${OPT}/19_m.png`,
		`${OPT}/20_m.png`,
		`${OPT}/11_m.png`,
		`${OPT}/12_m.png`,
		`${OPT}/13_m.png`,
		`${OPT}/14_m.png`,
		`${OPT}/15_m.png`,
		`${OPT}/6_m.png`,
		`${OPT}/7_m.png`,
		`${OPT}/8_m.png`,
		`${OPT}/9_m.png`,
		`${OPT}/10_m.png`,
		`${OPT}/1_m.png`,
		`${OPT}/2_m.png`,
		`${OPT}/3_m.png`,
		`${OPT}/4_m.png`,
		`${OPT}/5_m.png`,
	];

	return (
		<div>
			<LogoMarquee
				items={upperMarquee}
				getAlt={(index) => clientLogoAlt(upperMarquee[index])}
				imgClassName="h-10 md:h-16 w-auto max-w-[160px] object-contain mx-4 md:mx-16"
			/>
			<div className="mt-6 md:mt-12">
				<LogoMarquee
					items={lowerMarquee}
					reverse
					getAlt={(index) => clientLogoAlt(lowerMarquee[index])}
					imgClassName="h-10 md:h-16 w-auto max-w-[160px] object-contain mx-4 md:mx-16"
				/>
			</div>
		</div>
	);
};
