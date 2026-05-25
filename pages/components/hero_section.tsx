import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function HeroSection() {
    const [imgSrc, setImgSrc] = useState('/images/premium_hero.jpg');

    return (
        <section id="home" className="hero-section relative w-full min-h-screen overflow-hidden flex items-center bg-foreground">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image 
                    src={imgSrc}
                    alt="Briston Premium Real Estate" 
                    fill 
                    priority
                    className="object-cover opacity-60 scale-105"
                    onError={() => setImgSrc('https://res.cloudinary.com/dudmhx45w/image/upload/v1765868761/home_banner_ouvpxj.webp')}
                />
                {/* Bold Solid to Transparent Gradient Overlay */}
                <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-transparent z-1"></div>
            </div>

            <div className="container relative z-10 py-20 px-4 md:px-8">
                <div className="max-w-4xl">
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-bold uppercase tracking-tighter leading-[0.9] mb-8 animate__animated animate__fadeInUp">
                        Elegant Homes <br /> 
                        <span className="text-brand-primary block">Smart Technology</span>
                    </h1>
                    
                    <p className="font-sans text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed animate__animated animate__fadeInUp animate__delay-1s">
                        Discover the future of living with our smart homes, designed to enhance your lifestyle with cutting-edge technology and unparalleled comfort.
                    </p>
                    
                    <div className="animate__animated animate__fadeInUp animate__delay-2s flex flex-wrap gap-6">
                        <Link href="/residential/briston-resident" className="group relative inline-flex items-center justify-center px-8 py-4 bg-brand-primary text-white font-bold font-sans uppercase tracking-widest overflow-hidden hover:bg-white hover:text-brand-primary transition-all duration-300 ease-snappy">
                            <span className="relative z-10">Explore Projects</span>
                            <i className="fas fa-arrow-right ml-4 relative z-10 group-hover:translate-x-2 transition-transform"></i>
                        </Link>
                        <Link href="/contact-us" className="group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold font-sans uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 ease-snappy">
                            <span>Contact Us</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

