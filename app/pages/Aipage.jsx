import AiHeroSection from '../components/aipage/AiHeroSection';
import Aiintro from '../components/aipage/Aiintro';
import Help from '../components/aipage/Help';
import Interact from '../components/aipage/Interact';
import InteracttoAi from '../components/aipage/InteracttoAi';
import Ready from '../components/aipage/Ready';
import WebLayout from '../layouts/WebLayout';

const Aipage = () => {
  return (
    <WebLayout>
      <div  className='bg-dark-100'>
        <AiHeroSection />
        <Aiintro />
        <Interact />
        <InteracttoAi />
        <Help />
        <Ready />
      </div>
    </WebLayout>
  )
}

export default Aipage