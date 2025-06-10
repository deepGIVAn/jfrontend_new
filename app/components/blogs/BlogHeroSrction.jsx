// import React from 'react'

import { headingShadowSecondStyle } from "../../lib/utils";

export default function BlogHeroSrction() {
	return (
		<div className="bg-dark-100 min-h-screen relative">
			<img src="/svg/vlog_top.svg" loading="lazy" className="absolute top-0 !w-full" alt="" />
			<div className="relative !z-30 max-w-6xl 2xl:max-w-[1440px] m-auto text-white min-h-screen px-4 xl:px-0">
				<div className="flex justify-center items-center min-h-screen w-full flex-col">
					<div className="flex flex-row justify-start w-full mt-28">
						<div className="flex flex-col gap-[16px] md:gap-8 mb-12 lg:mb-0">
							<div className="uppercase heading-class sf-inter-heading text-3xl md:text-5xl font-bold leading-none md:leading-[56px]"
								style={headingShadowSecondStyle}
							>
								Inspiration at your <br/>
								fingertips
							</div>
						</div>
					</div>
					<div className="flex justify-between flex-col md:flex-row w-full mt-4 md:mt-8 gap-8">
						<div className="rounded-xl md:rounded-2xl overflow-hidden relative md:flex-grow">
							<img src="/images/blog_1.png" alt="" className="h-[46vh] md:h-full w-full object-cover" />
							<div className="absolute left-4 md:left-6 bottom-4 md:bottom-6 pe-4 md:pe-24">
								<p className="font-medium mb-2 text-xl">Power through personal growth goals</p>
								<p className="line-clamp-2 text-sm opacity-60">Personal growth is one of our deepest human needs. When we don&apos;t commit to a personal growth plan, we stay stagnant or become trapped by our limiting beliefs. However, we can&apos;t just say we want to grow and leave it at that. We…</p>
							</div>
						</div>
						<div className="flex flex-col justify-between h-full md:w-2/5 md:flex-shrink-0 items-start gap-4">
							<div className="flex flex-row gap-6">
								<img src="images/blog_2.png" alt="" className="rounded-xl" />
								<div className="flex flex-col gap-3 text-lg">
									<p>The power of passive income</p>
									<p className="line-clamp-2 text-sm opacity-60">Entrepreneurs excel at creating solutions to big problems, but they all seem to struggle with scaling a business. Work stress: We&apos;ve all felt it, especially in
									today&apos;s environment. Working from home</p>
								</div>
							</div>
							<div className="flex flex-row gap-6">
								<img src="images/blog_3.png" alt="" className="rounded-xl" />
								<div className="flex flex-col gap-3 text-lg">
									<p>Your guide to sleep supplements</p>
									<p className="line-clamp-2 text-sm opacity-60">Entrepreneurs excel at creating solutions to big problems, but they all seem to struggle with scaling a business. Work stress: We&apos;ve all felt it, especially in
									today&apos;s environment. Working from home</p>
								</div>
							</div>
							<div className="flex flex-row gap-6">
								<img src="images/blog_4.png" alt="" className="rounded-xl" />
								<div className="flex flex-col gap-3 text-lg">
									<p>How to deal with work stress</p>
									<p className="line-clamp-2 text-sm opacity-60">Entrepreneurs excel at creating solutions to big problems, but they all seem to struggle with scaling a business. Work stress: We&apos;ve all felt it, especially in
									today&apos;s environment. Working from home</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
