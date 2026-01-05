import { useEffect } from 'react';
import JeromeInAction from '../components/about/JeromeInAction';
import KeyHeroSection from '../components/keynotes/KeyHeroSection';
import KeyIntro from '../components/keynotes/KeyIntro';
import KeynotesSeries from '../components/keynotes/KeynotesSeries';
// import KeyTransformation from '../components/keynotes/KeyTransformation';
import WebLayout from '../layouts/WebLayout';
import { useSearchParams } from "@remix-run/react";
import { useLenis } from '../components/LenisProvider';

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
        <JeromeInAction />
      </div>
    </WebLayout>
  )
}

export default Keynotespage