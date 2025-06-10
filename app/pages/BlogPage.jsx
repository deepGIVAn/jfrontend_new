import AllBlogs from '../components/blogs/AllBlogs';
import BlogHeroSrction from '../components/blogs/BlogHeroSrction';
import WebLayout from '../layouts/WebLayout';

export default function BlogPage() {
	return (
		<WebLayout>
			<div className='bg-dark-100'>
				<BlogHeroSrction />
				<AllBlogs />
			</div>
		</WebLayout>
	)
}
