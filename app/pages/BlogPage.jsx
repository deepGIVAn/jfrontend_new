import AllBlogs from '../components/blogs/AllBlogs';
import BlogHeroSrction from '../components/blogs/BlogHeroSrction';
import WebLayout from '../layouts/WebLayout';

export default function BlogPage({ blogs, pagination }) {
	return (
		<WebLayout>
			<div className='bg-dark-100'>
				<BlogHeroSrction blogs={blogs} />
				<AllBlogs blogs={blogs} pagination={pagination} />
			</div>
		</WebLayout>
	)
}
