
export default function VideoSection() {
  return (
    <>
        <section className="video-section relative overflow-hidden min-h-[500px] md:min-h-[700px] flex align-items-center mt-5">
            <div className="absolute inset-0 z-0">
                <video className="w-full h-full object-cover brightness-[0.5]" muted loop autoPlay playsInline>
                    <source src="/images/Briston-video-3.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            </div>
            <div className="container relative z-10 py-5">
                <div className="max-w-[800px] text-start">
                    <div className="flex align-items-center gap-3 mb-4">
                        <span className="w-12 h-[2px] bg-primary-color"></span>
                        <span className="text-white uppercase tracking-[0.3em] text-sm font-bold">Experience Luxury</span>
                    </div>
                    <h2 className="text-white text-4xl md:text-6xl font-extrabold mb-4 leading-[1.1] animate__animated animate__fadeInLeft">
                        Crafting Extraordinary Spaces <br/> 
                        <span className="text-primary-color">For Modern Living</span>
                    </h2>
                    <p className="text-white/80 text-lg md:text-xl mb-5 max-w-[600px] animate__animated animate__fadeInLeft animate__delay-1s">
                        Step into the future of real estate with Briston. We blend innovative architecture with timeless design to create residences that are truly one of a kind.
                    </p>
                    <div className="animate__animated animate__fadeInLeft animate__delay-2s">
                        <a href="#about" className="zoomvilla-btn">
                            <span>Explore Our Vision</span>
                            <i className="icon-arrow-up"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>



    
    </>
  );
}
