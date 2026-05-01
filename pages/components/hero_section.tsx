
import Image from "next/image";
import { useState } from "react";

export default function HeroSection() {
    const [imgSrc, setImgSrc] = useState('/images/premium_hero.jpg');

    return (
        <section id="home" className="hero-section relative w-full h-[600px] md:h-[800px] overflow-hidden flex align-items-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image 
                    src={imgSrc}
                    alt="Briston Premium Real Estate" 
                    fill 
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    onError={() => setImgSrc('https://res.cloudinary.com/dudmhx45w/image/upload/v1765868761/home_banner_ouvpxj.webp')}
                />
                {/* Gradient Overlay */}
                <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-1"></div>
            </div>

            <div className="container relative z-10 py-5">
                <div className="row">
                    <div className="col-lg-8">
                        <div className="main-slider-three__content text-start">
                            <h1 className="main-slider-three__title text-white mb-4 animate__animated animate__fadeInUp">
                                Elegant Homes <br /> Equipped with <br /> <span className="text-primary-color">Smart Technology</span>
                            </h1>
                            <p className="main-slider-three__text text-white/80 mb-5 max-w-[600px] animate__animated animate__fadeInUp animate__delay-1s">
                                Discover the future of living with our smart homes, designed to enhance your lifestyle with cutting-edge technology and unparalleled comfort.
                            </p>
                            <div className="animate__animated animate__fadeInUp animate__delay-2s mb-20">
                                <a href="#about" className="zoomvilla-btn">
                                    <span>Explore Projects</span>
                                    <i className="icon-arrow-up"></i>
                                </a>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

