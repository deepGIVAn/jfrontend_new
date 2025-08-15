import AreaExpertise from '../components/strategic/AreaExpertise';
import ChallengesSolved from '../components/strategic/ChallengesSolved';
import OurPackages from '../components/strategic/OurPackages';
import Process from '../components/strategic/Process';
// import SecondIntro from '../components/strategic/SecondIntro';
import StrategicHeroSection from '../components/strategic/StrategicHeroSection';
import StrategicIntro from '../components/strategic/StrategicIntro';
import StrategicTestimonials from '../components/strategic/StrategicTestimonials';
import WebLayout from '../layouts/WebLayout';


const Strategicadvisory = ({testimonials}) => {
  return (
    <WebLayout>
      <div className='bg-dark-100'>
        <StrategicHeroSection />
        <StrategicIntro />
        {/* <SecondIntro /> */}
        <ChallengesSolved />
        <AreaExpertise />
        <Process />
        <OurPackages />
        <StrategicTestimonials testimonials={testimonials} />
      </div>
    </WebLayout>
  )
}

export default Strategicadvisory