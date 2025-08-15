// import Testimonials from '../components/homepage/Testimonials';
// import ExploreCoaching from '../components/personalbrand/ExploreCoaching';
import { useSearchParams } from '@remix-run/react';
import { useLenis } from '../components/LenisProvider';
import DownloadUltimatePersonalBrand from '../components/personalbrand/DownloadUltimatePersonalBrand';
import KeyAreas from '../components/personalbrand/KeyAreas';
import LearnAboutProgram from '../components/personalbrand/LearnAboutProgram';
import LImitedSlots from '../components/personalbrand/LImitedSlots';
import Packages from '../components/personalbrand/Packages';
import PersonalBranding from '../components/personalbrand/PersonalBranding';
import PersonalHeroSection from '../components/personalbrand/PersonalHeroSection';
import PersonalIntro from '../components/personalbrand/PersonalIntro';
import PersonalTestimonials from '../components/personalbrand/PersonalTestimonials';
import Unleash from '../components/personalbrand/Unleash';
import WebLayout from '../layouts/WebLayout';
import { useEffect } from 'react';

const Personalbrandcoaching = ({testimonials}) => {
	const lenis = useLenis();
  const [searchParams] = useSearchParams();
  const download_checklist = searchParams.get("download_checklist");

  useEffect(()=> {
    if (!download_checklist) return;
    setTimeout(() => {
      let target = "download_checklist";
			const element = document.getElementById(target);
			if (element && lenis.current) {
				lenis.current.scrollTo(element, { offset: -110, duration: 4.5 });
			}
    }, 1000);
  },[download_checklist])

  return (
    <WebLayout>
      <div className='bg-dark-100'>
        <PersonalHeroSection />
        <PersonalIntro />
        <LearnAboutProgram />
        <KeyAreas />
        <PersonalBranding /> 
        <Unleash />
        <Packages />
        <DownloadUltimatePersonalBrand />
        <PersonalTestimonials testimonials={testimonials} />
        {/* <Testimonials /> */}
        {/* <ExploreCoaching /> */}
        <LImitedSlots />
      </div>
    </WebLayout>
  )
}

export default Personalbrandcoaching