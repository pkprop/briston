"use client";
import React,{useRef} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import Image from "next/image";
export default function MainSlider() {
    const swiperRef = useRef(null);
  return (
    <>
    <section className="main-slider-two mt-50" >
            <div className="main-slider-two__carousel zoomvilla-owl__carousel owl-carousel owl-theme" >
              <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                slidesPerView={1}
                loop={true}
                effect="fade"
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                }}
                pagination={false}
                className="owl-carousel"
                onInit={(swiper) => {
                  swiper.slides[swiper.activeIndex].classList.add('active');
                }}
                onSlideChangeTransitionEnd={(swiper) => {
                  swiper.slides.forEach((slide) =>
                    slide.classList.remove('active')
                  );
                  swiper.slides[swiper.activeIndex].classList.add('active');
                }}
              >
        <SwiperSlide className="active">
            <div className="item">
                <div className="main-slider-two__item">
                    <div className="main-slider-two__bg relative overflow-hidden">
                        <Image 
                            src="/images/slider-township-1.png" 
                            alt="Luxury Township Ecosystem" 
                            priority
                            fill
                            fetchPriority="high"
                            className="object-cover"
                        />
                    </div>
                    <div className="container">
                        <div className="row gutter-y-40 align-items-end">
                            <div className="col-xl-8 col-lg-9 col-md-12">
                                <div className="main-slider-two__content glass-effect-dark">
                                    <h2 className="main-slider-two__title text-white">Everything You Need, <br /> <span className="text-primary-color">Everywhere</span> You Look.</h2>
                                    <p className="main-slider-two__text text-white/90">
                                        The township is designed to be a self-sufficient ecosystem, where every essential service and amenity is within easy reach.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="item">
                <div className="main-slider-two__item">
                    <div className="main-slider-two__bg relative overflow-hidden">
                        <Image 
                            src="/images/slider-township-2.png" 
                            alt="Community Connection" 
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="container">
                        <div className="row gutter-y-40 align-items-end">
                            <div className="col-xl-8 col-lg-9 col-md-12">
                                <div className="main-slider-two__content glass-effect-dark">
                                    <h2 className="main-slider-two__title text-white">Designed for <br /> <span className="text-primary-color">Connection</span> and Convenience.</h2>
                                    <p className="main-slider-two__text text-white/90">
                                        Our township fosters a sense of belonging and community, with thoughtfully designed spaces that encourage interaction and engagement.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </SwiperSlide>


      </Swiper>
                
                

            </div>
    </section>

    </>
  );
}
