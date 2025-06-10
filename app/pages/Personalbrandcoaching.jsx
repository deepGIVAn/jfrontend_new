// import Testimonials from '../components/homepage/Testimonials';
// import ExploreCoaching from '../components/personalbrand/ExploreCoaching';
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

const Personalbrandcoaching = () => {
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
        <PersonalTestimonials />
        {/* <Testimonials /> */}
        {/* <ExploreCoaching /> */}
        <LImitedSlots />
      </div>
    </WebLayout>
  )
}

export default Personalbrandcoaching