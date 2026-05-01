"use client";
import Image from "next/image";
import React,{useRef} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination,Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

const experiences = [
    { image: "/images/amenity-wellness.png", title: "Wellness & Spa", desc: "Rejuvenate your senses in our state-of-the-art spa and wellness center." },
    { image: "/images/amenity-leisure.png", title: "Leisure & Pool", desc: "Experience ultimate relaxation at our stunning infinity-edge swimming pools." },
    { image: "/images/amenity-culinary.png", title: "Culinary Excellence", desc: "Savor exquisite flavors at our signature rooftop fine-dining restaurants." },
    { image: "/images/amenity-fitness.png", title: "Elite Fitness", desc: "Achieve your fitness goals in our state-of-the-art, glass-walled gymnasium." },
    { image: "/images/amenity-cinema.png", title: "Private Cinema", desc: "Enjoy a cinematic experience with plush seating and star-lit ambiance." },
    { image: "/images/amenity-lounge.png", title: "Executive Lounge", desc: "A sophisticated space for networking or quiet reading by the fireplace." },
    { image: "/images/amenity-garden.png", title: "Zen Garden", desc: "Find peace and tranquility in our meticulously landscaped Zen gardens." },
    { image: "/images/amenity-kids.png", title: "Kids Adventure Zone", desc: "A modern, safe, and creatively designed play area for your little ones." },
    { image: "/images/service-residential.png", title: "Luxury Living", desc: "Experience the pinnacle of residential excellence and comfort." },
    { image: "/images/service-township.png", title: "Integrated Ecosystem", desc: "Live in a self-sufficient township designed for convenience." }
];

export default function BestProject() {
    const swiperRef = useRef(null);
  return (
    <>
        <section className="best-project-one section-space-top pb-5">
            <div className="container">
                <div className="sec-title text-center mb-5">
                    <div className="flex align-items-center justify-content-center gap-3 mb-3 wow fadeInUp">
                        <span className="w-10 h-[2px] bg-primary-color"></span>
                        <h6 className="uppercase tracking-[0.3em] font-bold text-xs m-0 text-muted">Our Amenities & Lifestyle</h6>
                        <span className="w-10 h-[2px] bg-primary-color"></span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight wow fadeInUp max-w-4xl mx-auto" data-wow-delay="100ms">
                        Premium Amenities Focused on Wellness, Leisure, and Culinary Experiences
                    </h2>
                </div>
            </div>
            <div className="best-project-one__carousel wow fadeInUp" data-wow-delay="300ms">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={30}
                    centeredSlides={true}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    navigation={{
                        nextEl: ".amenity-next",
                        prevEl: ".amenity-prev",
                    }}
                >
                    {experiences.map((exp, index) => (
                        <SwiperSlide key={index}>
                            <div className="amenity-card group relative overflow-hidden rounded-[2.5rem] bg-white shadow-xl transition-all duration-500 hover:-translate-y-2 mx-2 mb-8">
                                <div className="aspect-[4/3] overflow-hidden">
                                    <Image 
                                        src={exp.image}
                                        alt={exp.title}
                                        width={600} 
                                        height={450} 
                                        className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
                                    <h4 className="text-white text-2xl font-bold mb-2">{exp.title}</h4>
                                    <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        {exp.desc}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="flex justify-center gap-4 mt-6 relative z-10">
                    <button className="amenity-prev w-14 h-14 rounded-full border-2 border-[#710404] bg-white flex items-center justify-center text-[#710404] hover:bg-[#710404] hover:text-white transition-all shadow-lg">
                        <i className="fas fa-chevron-left text-xl"></i>
                    </button>
                    <button className="amenity-next w-14 h-14 rounded-full border-2 border-[#710404] bg-white flex items-center justify-center text-[#710404] hover:bg-[#710404] hover:text-white transition-all shadow-lg">
                        <i className="fas fa-chevron-right text-xl"></i>
                    </button>
                </div>
            </div>
        </section>
    </>
  );
}
