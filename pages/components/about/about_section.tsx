import Image from "next/image";
export default function AboutSection() {
  return (
    <>
           <section className="about-one py-24 md:py-32 bg-background text-foreground" id="about">
            <div className="container mx-auto px-4 md:px-8">
                <div className="mb-20">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-brand-primary">
                            Welcome to Briston World
                        </h2>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                    <div className="wow fadeInLeft" data-wow-duration='1500ms' data-wow-delay='300ms'>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-brand-primary/20 transform -skew-y-3 group-hover:skew-y-0 transition-transform duration-700 ease-architectural"></div>
                            <Image 
                                src="/images/about-vision.png" 
                                alt="Our Vision and Mission - Briston Group" 
                                priority
                                className="relative object-cover shadow-2xl filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 ease-architectural"
                                height={600}
                                width={800}
                            />
                        </div>
                    </div>
                    
                    <div>
                        <div className="mb-10">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-1 bg-brand-primary"></span>
                                <h6 className="font-sans font-bold tracking-widest uppercase text-brand-primary/80">
                                    Who We Are
                                </h6>
                            </div>
                            <h3 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-8">
                                Our Vision <br/> and Mission
                            </h3>
                            <p className="font-sans text-xl font-light opacity-80 leading-relaxed wow fadeInUp" data-wow-duration='1500ms' data-wow-delay='300ms'>
                                Briston Group is a leading real estate development company in India, specializing in luxury residential projects. With a commitment to excellence and innovation, we create iconic living spaces that redefine urban living. Our portfolio includes prestigious developments like in India, offering world-class amenities and unparalleled lifestyle experiences.
                            </p>
                        </div>
                        
                        <div>
                            <ul className="space-y-6">
                                <li className="flex items-center gap-4 wow fadeInUp" data-wow-duration="1500ms">
                                    <span className="w-8 h-8 rounded-none border-2 border-brand-primary flex items-center justify-center shrink-0">
                                        <i className="icon-check-star text-brand-primary text-sm"></i>
                                    </span>
                                    <span className="font-sans font-semibold text-lg tracking-wide">
                                        Customer-Centric Approach
                                    </span>
                                </li>
                                <li className="flex items-center gap-4 wow fadeInUp" data-wow-duration="1600ms">
                                    <span className="w-8 h-8 rounded-none border-2 border-brand-primary flex items-center justify-center shrink-0">
                                        <i className="icon-check-star text-brand-primary text-sm"></i>
                                    </span>
                                    <span className="font-sans font-semibold text-lg tracking-wide">
                                        Sustainable Development Practices
                                    </span>
                                </li>
                                <li className="flex items-center gap-4 wow fadeInUp" data-wow-duration="1700ms">
                                    <span className="w-8 h-8 rounded-none border-2 border-brand-primary flex items-center justify-center shrink-0">
                                        <i className="icon-check-star text-brand-primary text-sm"></i>
                                    </span>
                                    <span className="font-sans font-semibold text-lg tracking-wide">
                                        Innovation and Excellence
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    </>
  );
}
