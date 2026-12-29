/** Phones only: the hero photo on top, --photo is its height. The text sits below it. */
const PhoneHeroPhoto = ({ src, alt }) => (
	<div className="md:hidden absolute inset-x-0 top-0 h-[var(--photo)] z-0">
		<img src={src} alt={alt} title={alt} width={828} height={900} className="w-full h-full object-cover object-top" fetchPriority="high" />
		<div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#0A0B11_0%,rgba(10,11,17,0.8)_18%,rgba(10,11,17,0)_45%)]" />
	</div>
);

export default PhoneHeroPhoto;
