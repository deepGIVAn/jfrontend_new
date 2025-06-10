import { useEffect } from 'react';
import JeromeInAction from '../components/about/JeromeInAction';
import ExploreMasterClass from '../components/masterclass/ExploreMasterClass';
// import MasterBrand from '../components/masterclass/MasterBrand';
import MasterHeroSection from '../components/masterclass/MasterHeroSection';
import MasterIntro from '../components/masterclass/MasterIntro';
// import Motivate from '../components/masterclass/Motivate';
import WebLayout from '../layouts/WebLayout';
import { useSearchParams } from "@remix-run/react";
import { useLenis } from '../components/LenisProvider';

const Masterclasspage = () => {
  const lenis = useLenis();
  const [searchParams] = useSearchParams();
  const masterclass = searchParams.get("masterclass");

  useEffect(()=>{
    if (!masterclass) return;
    setTimeout(()=>{
      let target = "masterclass_0";
      switch (masterclass) {
        case "masterclass_brand_transformation":
          target = "masterclass_0";
          break;
        case "masterclass_motivation":
          target = "masterclass_1";
          break;
        case "masterclass_ai_digital":
          target = "masterclass_2";
          break;
        case "masterclass_culture_transfer":
          target = "masterclass_3";
          break;
        case "masterclass_leadership":
          target = "masterclass_4";
          break;
        case "masterclass_personal_branding":
          target = "masterclass_5";
          break;
        case "masterclass_sales":
          target = "masterclass_6";
          break;
        case "masterclass_customer_experience":
          target = "masterclass_7";
          break;
        default:
          break;
      }
			const element = document.getElementById(target);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
    },1000)
  },[masterclass])

  return (
    <WebLayout>
      <div  className='bg-dark-100'>
        <MasterHeroSection />
        <MasterIntro />
        {/* <MasterBrand /> */}
        {/* <Motivate /> */}
        <ExploreMasterClass />
        <JeromeInAction />
      </div>
    </WebLayout>
  )
}

export default Masterclasspage