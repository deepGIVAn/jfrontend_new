// import SectionTitle from "../SectionTitle";

const MapSection = () => {
    return (
        <div className="bg-dark-100 relative text-white py-8">
            <div className="max-w-6xl 2xl:max-w-[1440px] m-auto px-4 xl:px-0">
                {/* <div className="mb-8 md:mb-10 text-center md:text-start">
                    <SectionTitle
                        text="Our Office Location"
                        className="uppercase text-center md:text-start text-2xl md:text-4xl sf-inter-heading font-bold"
                    />
                </div> */}
                <div className="w-full p-0.5 rounded-2xl bg-gradient-to-t from-[rgba(55,58,77,0.12)] to-[#86B6FF]/30">
                    <div className="rounded-2xl overflow-hidden bg-dark-100 bg-gradient-to-t from-[rgba(55,58,77,0.6)] to-dark-100 h-[300px] md:h-[450px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.814777212416!2d103.80827097403478!3d1.2851037617824859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da173127794dc5%3A0x32b33b5aa585130d!2sDr%20Jerome%20Joseph%20-%20Keynote%20Speaker%20Singapore!5e0!3m2!1sen!2sin!4v1782396519568!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{
                                border: 0,
                            }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Office Location Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapSection;
