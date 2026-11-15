import SectionTitle from "../SectionTitle"

const BrandData = [
  {
    icon: <img loading="lazy" decoding="async" src="/svg/brand_champion.svg" className='h-10 md:h-14' alt="Creating Brand Champions" title="Creating Brand Champions" />,
    title: "Creating Brand Champions",
    description: "Empowering brands from the inside out by inspiring employees and leaders to advocate and embody brand values."
  },
  {
    icon: <img loading="lazy" decoding="async" src="/svg/brand_transform.svg" className='h-10 md:h-14' alt="Brand Transformation Expert" title="Brand Transformation Expert" />,
    title: "Transforming Brands",
    description: "Leveraging cutting-edge strategies that redefine customer engagement, loyalty, and brand positioning."
  },
  {
    icon: <img loading="lazy" decoding="async" src="/svg/brand_growth.svg" className='h-10 md:h-14' alt="Driving Brand Growth" title="Driving Brand Growth" />,
    title: "Driving Growth",
    description: "Enabling brands to scale through insights on market differentiation, experience design, and AI-driven strategies."
  },
  {
    icon: <img loading="lazy" decoding="async" src="/svg/brand_building.svg" className='h-10 md:h-14' alt="Building Brand Legacy" title="Building Brand Legacy" />,
    title: "Building Brand Legacy",
    description: "Fostering enduring brand identities that leave a positive, lasting impact on consumers and industries."
  },
  {
    icon: <img loading="lazy" decoding="async" src="/svg/brand_transform.svg" className='h-10 md:h-14' alt="Future-Ready Brand Mindset" title="Future-Ready Brand Mindset" />,
    title: "Future-Ready Mindset",
    description: "Preparing brands to anticipate and adapt to change by fostering innovation, agility, and forward-thinking strategies that ensure long-term resilience and relevance in evolving markets."
  },
]

const KeyPillars = () => {
  return (
    <div className="w-full bg-dark-100 text-white relative">
      <div className="relative z-50 px-4 xl:px-0">
        <div className="max-w-6xl 2xl:max-w-[1440px] m-auto py-[10px] md:py-[40px]">
          <div className="max-w-4xl m-auto">
            <SectionTitle
                text="Purpose and key brand pillars"
                className="uppercase text-white sf-inter-heading text-center text-3xl md:text-5xl font-bold mb-4"
              />
              <div className="text-sm md:text-lg text-white/60 font-medium text-center mb-6 md:mb-10">
                Dr. Jerome&apos;s mission is to cultivate brand champions, transform brand experiences, and drive sustainable growth for a lasting legacy.
              </div>
          </div>
        </div>
        <div className="md:pt-[1rem] pb-[8.6rem] w-full overflow-x-hidden text-white">
          <div className='container px-0 md:px-4'>
            <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 justify-stretch gap-4 gap-y-10 md:gap-6'>
              {BrandData.map((data, index) => (
                  <div key={`brand${index}`} className={`${index == 4 ? 'col-span-2 md:col-span-4 lg:col-span-1 justify-center flex' : ''}`}>
                    <div className={`p-1 !h-full ${index == 4 && 'w-1/2 md:w-1/4 lg:w-auto'} `}>
                      <div className="border-b border-white/10 pb-4">
                        {data.icon}
                      </div>
                      <div className=''>
                        <div className='py-4 md:py-5 text-md md:!text-xl font-[550]'>{data.title}</div>
                        <div className='text-xs md:text-[16px] md:leading-[24px]  opacity-60'>{data.description}</div>
                      </div>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <img loading="lazy" decoding="async" src="/images/brand_ellipse.svg" alt="Pillar Decor" title="Pillar Decor" className="absolute top-0 w-full z-[5] translate-y-[-50%]" />
      <img loading="lazy" decoding="async" src="/images/brand_ellipse.svg" alt="Pillar Decor" title="Pillar Decor" className="absolute bottom-0 w-full z-[5] translate-y-[50%]" />
      <img loading="lazy" decoding="async" src="/images/brand_pillars.png" alt="Dr. Jerome Joseph Brand Pillars" title="Dr. Jerome Joseph Brand Pillars" className="absolute bottom-0 opacity-60 w-full bg-dark-100" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-100 to-dark-100 opacity-60"></div>
    </div>
  )
}

export default KeyPillars