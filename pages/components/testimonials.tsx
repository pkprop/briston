
export default function Testimonials() {
  return (
    <>
        <section className="testimonials-one pt-5">
            <div className="container">
                <div className="testimonials-one__inner pb-5">
                    <div className="sec-title text-center mb-4">
                        <div className="flex align-items-center justify-content-center gap-3 mb-3 wow fadeInUp">
                            <span className="w-10 h-[2px] bg-primary-color"></span>
                            <h6 className="uppercase tracking-[0.3em] font-bold text-xs m-0 text-muted">Life Without Compromise</h6>
                            <span className="w-10 h-[2px] bg-primary-color"></span>
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight wow fadeInUp" data-wow-delay="100ms">
                            A Landmark First. <span className="text-primary-color ml-2">A Lifestyle Like No Other.</span>
                        </h2>

                    </div>
                </div>
            </div>
            <div className="relative overflow-hidden shadow-2xl wow fadeInUp" data-wow-delay="300ms">
                <video className="w-full h-auto min-h-[400px] object-cover brightness-[0.8]" muted loop autoPlay playsInline>
                    <source src="/images/Briston-video-6.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
            </div>
        </section>



    </>
  );
}
