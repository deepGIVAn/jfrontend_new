import { useEffect } from 'react';
import JeromeInAction from '../components/about/JeromeInAction';
import ExploreMasterClass from '../components/masterclass/ExploreMasterClass';
// import MasterBrand from '../components/masterclass/MasterBrand';
import MasterHeroSection from '../components/masterclass/MasterHeroSection';
import MasterIntro from '../components/masterclass/MasterIntro';
// import Motivate from '../components/masterclass/Motivate';
import RelatedLinks from '../components/common/RelatedLinks';
import WebLayout from '../layouts/WebLayout';
import { useSearchParams } from "@remix-run/react";
import { useLenis } from '../components/LenisProvider';

const trainingLinkGroups = [
  {
    heading: "Programmes",
    links: [
      { title: "AI training", link: "/ai-training" },
      { title: "Sales training", link: "/sales-training" },
      { title: "Corporate training in Singapore", link: "/corporate-training-singapore" },
    ],
  },
  {
    heading: "For your team",
    links: [
      { title: "Sales training in Singapore", link: "/sales-training-singapore" },
      { title: "Sales training for financial services", link: "/sales-training-for-financial-services" },
      { title: "AI training for insurance agents", link: "/ai-training-for-insurance-agents" },
    ],
  },
];

const Masterclasspage = () => {
  const lenis = useLenis();
  const [searchParams] = useSearchParams();
  const masterclass = searchParams.get("masterclass");

  useEffect(()=>{
    if (!masterclass) return;
    setTimeout(()=>{
      let target = "masterclass_0";
      switch (masterclass) {
        case "masterclass-brand-transformation":
          target = "masterclass_0";
          break;
        case "masterclass-motivation":
          target = "masterclass_7";
          break;
        case "masterclass-ai-digital":
          target = "masterclass_1";
          break;
        case "masterclass-culture-transfer":
          target = "masterclass_3";
          break;
        case "masterclass-leadership":
          target = "masterclass_4";
          break;
        case "masterclass-personal-branding":
          target = "masterclass_5";
          break;
        case "masterclass-sales":
          target = "masterclass_2";
          break;
        case "masterclass-customer-experience":
          target = "masterclass_6";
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
        <RelatedLinks
          title="Training programmes"
          intro="Go deeper into the programme that fits your team."
          groups={trainingLinkGroups}
        />
        <JeromeInAction />
      </div>
    </WebLayout>
  )
}

export default Masterclasspage