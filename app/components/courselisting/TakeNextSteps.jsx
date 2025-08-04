import { Link } from "@remix-run/react";
import Button from "../Button";
import { Routespath } from "../../lib/routes";
import SectionTitleH4 from "../SectionTitleH4";

export default function TakeNextSteps() {
	return (
		<div className="w-full bg-dark-100 text-white relative">
			<div className="max-w-6xl 2xl:max-w-[1440px] m-auto md:pt-[60px] pt-[40px] pb-10 md:pb-0 px-4 xl:px-0">
				<div className="max-w-5xl 2xl:max-w-6xl m-auto">
					<div className="max-w-4xl mx-auto">
						<SectionTitleH4
							text="Take the next steps"
							className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
						/>
					</div>
					<div className="text-sm md:text-lg text-white/60 font-medium text-center mb-10">
						Transform your skills and achieve measurable success. Browse the courses and sign up today for an in person experience with Dr Jerome Joseph
					</div>
				</div>
				<div className="flex justify-center">
					<Link to={`${Routespath.contact}`} prefetch="intent"><Button text="Reach out now!" size="large"/></Link>
				</div>
			</div>
		</div>
	)
}
