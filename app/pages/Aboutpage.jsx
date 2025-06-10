import AboutHeroSection from '../components/about/AboutHeroSection';
import AboutJoremSection from '../components/about/AboutJoremSection';
import BrandDrivenGrowth from '../components/about/BrandDrivenGrowth';
import Brands from '../components/about/Brands';
import Challenges from '../components/about/Challenges';
import ExploreSolutions from '../components/about/ExploreSolutions';
import JeromeInAction from '../components/about/JeromeInAction';
import KeyPillars from '../components/about/KeyPillars';
import Recognition from '../components/about/Recognition';
import WhyChoose from '../components/about/WhyChoose';
import WebLayout from '../layouts/WebLayout';
import useDeviceType from '../lib/device';

const Aboutpage = () => {
	const { isDesktop } =  useDeviceType();

	return (
		<WebLayout>
			<div className='bg-dark-100'>
				<AboutHeroSection />
				<AboutJoremSection />
				<Brands />
				<KeyPillars />
				<WhyChoose />
				<BrandDrivenGrowth />
				{isDesktop && 
					<Challenges />
				}
				<ExploreSolutions />
				<Recognition />
				<JeromeInAction />
			</div>
		</WebLayout>
	)
}

export default Aboutpage