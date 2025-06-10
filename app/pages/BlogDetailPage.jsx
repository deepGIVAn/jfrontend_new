import { Link, useParams } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { useEffect, useRef, useState } from "react";
import { headingShadowSecondStyle } from "../lib/utils";
import { Swiper, SwiperSlide } from 'swiper/react';
// import {  Autoplay } from 'swiper/modules';
import { BlogCard, Blogs } from "../components/blogs/AllBlogs";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

export default function BlogDetailPage() {
  const { "*": blogId } = useParams();
  const [blog, setBlog] = useState(null);

  // In a real application, you would fetch the blog data based on the ID
  useEffect(() => {
    // Mock data for the blog post
    const blogData = {
      id: blogId,
      title: "5 POWERFUL TIPS TO IMPACT YOUR INTERNAL BRAND STRATEGY",
      image: "/images/blog_detail_image.png",
      content: [
        {
          type: "heading",
          text: "Imagine the Horror. You have spent money to align your employees to your brand by getting them to sit through a induction session on the company brand but you see no progress?"
        },
        {
          type: "paragraph",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus ac, lobortis nisi. eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus."
        },
        {
          type: "paragraph",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus ac, lobortis nisi. eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus."
        },
        {
          type: "heading",
          text: "Internal Branding is NOT ONLY about education or explanation of the Brand."
        },
        {
          type: "paragraph",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."
        },
        {
          type: "paragraph",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."
        },
        {
          type: "heading",
          text: "Step 1: What do you really want? Activate and  awaken your hunger"
        },
        {
          type: "paragraph",
          text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."
        },
      ],
      date: "March 15, 2024",
      author: "Dr. Jerome Joseph",
      category: "Internal Branding"
    };

    setBlog(blogData);
  }, [blogId]);

  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
      
      swiper.on("slideChange", () => {
        console.log(swiper.isBeginning, swiper.isEnd);
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
      });
    }
  }, []);


  if (!blog) {
    return (
      <WebLayout>
        <div className="min-h-screen bg-dark-100 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
        </div>
      </WebLayout>
    );
  }

  // Function to handle social sharing
  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
  };



  return (
    <WebLayout>
      <div className="bg-dark-100 min-h-screen pt-24">
        {/* Blog Header */}
        <div className="max-w-5xl mx-auto px-4 md:px-8 pt-12 pb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight"
            style={headingShadowSecondStyle}
          >
            {blog.title}
          </h1>

          {/* Social Sharing */}
          <div className="flex space-x-3 mt-6">
            <button
              onClick={shareOnFacebook}
              className="w-10 h-10 p-3  rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
            >
              <img src="/svg/facebook.svg" alt="Share on Facebook" className="w-4 h-4" />
            </button>
            <button
              onClick={shareOnTwitter}
              className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
            >
              <img src="/svg/twitter.svg" alt="Share on Twitter" className="w-4 h-4" />
            </button>
            <button
              onClick={shareOnLinkedIn}
              className="w-10 h-10 p-3 rounded-full bg-white/10 flex items-center justify-center hover:bg-opacity-80 transition-all"
            >
              <img src="/svg/linkedin.svg" alt="Share on LinkedIn" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-12">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Blog Content */}
          <div className="max-w-4xl px-4 md:px-8 pb-24">
            {blog.content.map((section, index) => (
              <div key={index} className="mb-8">
                {section.type === 'heading' ? (
                  <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                    {section.text}
                  </h2>
                ) : (
                  <p className="text-white/80 text-lg leading-relaxed">
                    {section.text}
                  </p>
                )}
              </div>
            ))}
            {/* Author and Date */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <p className="text-white/60 text-sm">Written by</p>
                  <p className="text-white font-medium">{blog.author}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <p className="text-white/60 text-sm">Published on</p>
                  <p className="text-white">{blog.date}</p>
                </div>
              </div>
            </div>
            {/* Back to Blogs */}
            <div className="mt-12">
              <Link
                to="/blogs"
                className="inline-flex items-center text-white hover:text-blue-400 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to all blogs
              </Link>
            </div>
          </div>
        </div>
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto pt-[20px] px-4 xl:px-0">
          <div className="flex justify-between mb-0 md:mb-4 items-center">
            <div className="text-white text-xl font-semibold">
              Related Posts
            </div>
            <div className="flex flex-row gap-3">
                  <button
                    className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
                    onClick={() => swiperRef.current?.slidePrev()}
                    disabled={isBeginning}
                  >
                    <IconChevronLeft className="h-6 w-6 text-white" />
                  </button>
                  <button
                    className="relative z-40 h-11 w-11 rounded-full bg-dark-100/30 backdrop-blur-md border border-white/15 flex items-center justify-center disabled:opacity-50"
                    onClick={() => swiperRef.current?.slideNext()}
                    disabled={isEnd}
                  >
                    <IconChevronRight className="h-6 w-6 text-white" />
                  </button>
              </div>
          </div>
        </div>
			<div className="w-full py-[2rem] pb-[70px] overflow-x-hidden">
				<div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
					<Swiper
							// modules={[Autoplay]}
							breakpoints={{
								320: {
									slidesPerView: 1.15,
									spaceBetween: 20
								},
								640: {
									slidesPerView: 2,
									spaceBetween: 28
								},
								768: {
									slidesPerView: 3,
									spaceBetween: 24
								},
								1024: {
									slidesPerView: 3,
									spaceBetween: 28
								}
							}}
							onSwiper={(swiper) => (swiperRef.current = swiper)}
							style={{overflow:"visible"}}
					>
						{RelatedPosts.map((data, index) => (
							<SwiperSlide key={`blog${index}`}>
								<BlogCard item={data} />
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
      </div>
    </WebLayout>
  );
}


const RelatedPosts = Blogs;