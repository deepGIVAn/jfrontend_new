import AllVideos from '../components/vlogs/AllVideos';
import VlogHeroSection from '../components/vlogs/VlogHeroSection';
import WebLayout from '../layouts/WebLayout';

export default function VlogPage() {
	return (
		<WebLayout>
			<div className='bg-dark-100'>
				<VlogHeroSection />
				<AllVideos />
			</div>
		</WebLayout>
	)
}
