import { IconCircleCheckFilled } from "@tabler/icons-react";
import SectionTitle from "../SectionTitle";
import Button from "../Button";

export default function BrandBluePrint() {
    return (
    <div className="bg-dark-100 relative text-white">
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto grid grid-cols-1 md:grid-cols-2 gap-8 pt-16 pb-8 px-4 xl:px-0 relative z-[20]">
            <div className="max-w-5xl">
                <SectionTitle text="Free Gift from Dr. Jerome Joseph" className="uppercase text-center md:text-start text-2xl md:text-4xl sf-inter-heading font-bold leading-[40px] mb-6" />
                <h2 className="text-xl font-bold mb-6 text-center md:text-start">Craft Your Brand Like a Pro — With My Personal Brand Blueprint</h2>

                <div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">Whether you’re building a business, launching a personal brand, or just tired of being “forgettable” — this powerful template is your first step to becoming truly unmissable.</div>
                <div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">I’ve worked with 1000+ brands across 39 countries, and this Brand Blueprint distills the exact questions I ask leaders, founders, and entrepreneurs to uncover what makes them stand out.</div>
                <div className="opacity-60 mb-4 md:mb-6 text-sm md:text-lg text-center md:text-start">In this interactive template, you’ll:</div>
                <div className=''>
                    <ul>
                        {ChecklistItem.map((step, index) => (
                            <li key={`list_tick_${index}`} className='text-md flex gap-3 mb-3'>
                                <div>
                                    <IconCircleCheckFilled className={`h-4 mt-[5px] transition-transform duration-300`}/>
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <span className='opacity-60'>{step}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="opacity-60 mb-4 md:mb-4 text-sm md:text-lg text-center md:text-start">And the best part? It’s absolutely FREE — no catch, no fluff.</div>
                <div className="opacity-60 mb-8 md:mb-10 text-sm md:text-lg text-center md:text-start">Fill in the form below and get instant access to the eBook.</div>
                <div className="flex justify-center md:justify-start"><Button text="Let’s build your iconic brand — one powerful answer at a time." size="large" /></div>
            </div>
            <div className="flex justify-end items-center px-4 xl:px-0">
                <img src="/images/BrandBluePrint.avif" alt="" className="rounded-2xl max-w-sm w-full" />
            </div>
        </div>
    </div>
    )
}

const ChecklistItem = [
    "Define your brand’s big idea",
    "Clarify your mission, values & personality",
    "Understand your audience and what they crave",
    "Learn how to position yourself against competitors",
    "Build a brand that’s magnetic, memorable, and money-making",
]