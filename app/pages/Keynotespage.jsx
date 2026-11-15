import { useEffect } from 'react';
import JeromeInAction from '../components/about/JeromeInAction';
import KeyHeroSection from '../components/keynotes/KeyHeroSection';
import KeyIntro from '../components/keynotes/KeyIntro';
import KeynotesSeries from '../components/keynotes/KeynotesSeries';
// import KeyTransformation from '../components/keynotes/KeyTransformation';
import RelatedLinks from '../components/common/RelatedLinks';
import WebLayout from '../layouts/WebLayout';
import { useSearchParams } from "@remix-run/react";
import { useLenis } from '../components/LenisProvider';

const keynoteLinkGroups = [
  {
    heading: "By topic",
    links: [
      { title: "AI keynote speaker", link: "/ai-keynote-speaker-asia" },
      { title: "Leadership keynote speaker", link: "/leadership-keynote-speaker" },
      { title: "Internal branding speaker", link: "/internal-branding-speaker" },
      { title: "AI speaker for financial services", link: "/ai-speaker-for-financial-services" },
    ],
  },
  {
    heading: "By region",
    links: [
      { title: "AI keynote speaker in Singapore", link: "/ai-keynote-speaker-singapore" },
      { title: "Keynote speaker in Asia", link: "/best-keynote-speaker-asia" },
      { title: "Keynote speaker in Malaysia", link: "/best-keynote-speaker-in-malaysia" },
      { title: "Keynote speaker in Dubai", link: "/keynote-speaker-dubai" },
    ],
  },
];

const Keynotespage = () => {
  const lenis = useLenis();
  const [searchParams] = useSearchParams();
  const keynote = searchParams.get("keynote");
  
  useEffect(() => {
    if (!keynote) return;
    setTimeout(() => {
      let target = "keynote_0";
      switch (keynote) {
        case "keynote-brand-transformation":
          target = "keynote_0";
          break;
        case "keynote-personal-branding":
          target = "keynote_1";
          break;
        case "keynote-culture-leadership":
          target = "keynote_2";
          break;
        case "keynote-customer-exp":
          target = "keynote_3";
          break;
        case "keynote-sales-growth":
          target = "keynote_4";
          break;
        case "keynote-ai-digital":
          target = "keynote_5";
          break;
        case "keynote-motivation-series":
          target = "keynote_6";
          break;
        default:
          break;
      }
			const element = document.getElementById(target);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
    },1000)
  },[keynote]);

  return (
    <WebLayout>
      <div className='bg-dark-100'>
        <KeyHeroSection />
        <KeyIntro />
        {/* <KeyTransformation /> */}
        <KeynotesSeries />
        <RelatedLinks
          title="Keynote speaking by topic and region"
          intro="Find the keynote page that matches your event."
          groups={keynoteLinkGroups}
        />
        <JeromeInAction />
      </div>
    </WebLayout>
  )
}

export default Keynotespage