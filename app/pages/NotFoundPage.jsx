import { Link } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { IconHome, IconArrowLeft } from "@tabler/icons-react";

export default function NotFoundPage() {
	return (
		<WebLayout footer={false} animate={false} bot={false}>
			<div className="bg-dark-100 text-white max-h-screen overflow-hidden">
					<div className="min-h-screen flex flex-col justify-center items-center px-4 pt-24">
							<div className="w-full max-w-md text-center">
									{/* 404 Number */}
									<div className="mb-6">
											<h1 className="text-8xl md:text-9xl font-bold text-white/70 mb-2">404</h1>
											<div className="h-1 w-24 bg-[#71A3EE] mx-auto rounded-full"></div>
									</div>

									{/* Error Message */}
									<div className="mb-6">
											<h2 className="text-2xl md:text-3xl font-bold mb-3">
													Oops! Page Not Found
											</h2>
											<p className="text-white/60 text-lg mb-1">
													The page you&apos;re looking for doesn&apos;t exist.
											</p>
											<p className="text-white/60">
													It might have been moved, deleted, or you entered the wrong URL.
											</p>
									</div>

									{/* Action Buttons */}
									<div className="space-y-4 overflow-hidden relative px-5 py-3">
											{/* Go Home Button */}
											<Link to="/">
													<Button
															text="Go Home"
															size="large"
															customclassName="w-full bg-white !text-black hover:!text-white hover:bg-dark-100/30 hover:backdrop-blur-md hover:border-white/15 hover:opacity-90 flex items-center justify-center gap-2"
															icon={<IconHome size={20} />}
													/>
											</Link>

											{/* Go Back Button */}
											<button
													onClick={() => window.history.back()}
													className="w-full flex items-center justify-center gap-2 py-[13px] px-[30px] rounded-full border border-white/15 bg-dark-100/30 backdrop-blur-md text-white font-semibold transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] hover:shadow-lg"
											>
													<IconArrowLeft size={20} />
													Go Back
											</button>
									</div>

									{/* Additional Help */}
									<div className="mt-4 pt-6 border-t border-white/10">
											<p className="text-white/40 text-sm">
													Need help? <Link to="/contact-us" className="text-[#71A3EE] hover:underline">Contact us</Link>
											</p>
									</div>
							</div>
					</div>
			</div>
		</WebLayout>
	)
}