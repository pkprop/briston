"use client";
import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../components/header";
import Footer from "../components/footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const heroImages = [
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.54.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.57.02.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.39.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.36.jpeg",
];

const amenities = [
    { name: "Infinity Pool", image: "/images/amenity-leisure.png" },
    { name: "State-of-the-art Gym", image: "/images/amenity-fitness.png" },
    { name: "Private Cinema", image: "/images/amenity-cinema.png" },
    { name: "Zen Garden", image: "/images/amenity-garden.png" },
    { name: "Wellness Spa", image: "/images/amenity-wellness.png" },
    { name: "Kids Play Zone", image: "/images/amenity-kids.png" },
    { name: "Luxury Lounge", image: "/images/amenity-lounge.png" },
    { name: "Fine Dining", image: "/images/amenity-culinary.png" },
];

const siteImages = [
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.43.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.46.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.56.49.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.57.00.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.57.01.jpeg",
    "/briston_images/WhatsApp Image 2026-05-12 at 13.57.05.jpeg",
];

const nearLocations = [
    {
        image: "/briston_images/near_1.jpeg",
        title: "Japanese Corporation Magnet",
        desc: "After MNCs like Suzuki, more Japanese giants are arriving. Strategically located near major MNC hubs like Suzuki."
    },
    {
        image: "/briston_images/near_2.jpeg",
        title: "Tourism Hotspot",
        desc: "Fort, Tiger Reserve. A thriving tourism hotspot with proximity to forts and tiger reserves."
    },
    {
        image: "/briston_images/near_3.jpeg",
        title: "Educational Hubs",
        desc: "Surrounded by premium educational institutes and universities offering world-class facilities."
    },
    {
        image: "/briston_images/near_4.jpeg",
        title: "Healthcare Centers",
        desc: "Close proximity to top-tier multi-specialty hospitals and healthcare infrastructure."
    },
    {
        image: "/briston_images/near_5.jpeg",
        title: "Seamless Connectivity",
        desc: "Excellent connectivity to major highways, expressways, and upcoming transit corridors."
    },
    {
        image: "/briston_images/near_6.jpeg",
        title: "Retail & Entertainment",
        desc: "Minutes away from premium shopping malls, multiplexes, and vibrant entertainment zones."
    },
    {
        image: "/briston_images/near_7.jpeg",
        title: "Lush Green Surroundings",
        desc: "Wake up to breathtaking views of pristine nature and expansive green landscapes."
    }
];

export default function BristonResident() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        (async () => {
            if (typeof window !== "undefined") {
                const WOW = (await import("wowjs")).WOW;
                new WOW({ live: false }).init();
            }
        })();
    }, []);

    return (
        <>
            <Head>
                <title>Briston Residency | Build Fast. Build Smart. Build Briston.</title>
                <meta name="description" content="Get ready for your lifetime journey with Briston Residency. Explore our exclusive residential, commercial, and retail projects." />
            </Head>

            <div className="page-wrapper bg-[#f5f2ed]">
                <Header />

                {/* Cinematic Video Background Section - Modern & Elegant Layout */}
                <section className="relative w-full aspect-video min-h-[70vh] md:min-h-[85vh] max-h-[100vh] overflow-hidden flex items-center pt-32 pb-20">
                    <div className="absolute inset-0 z-0">
                        <video
                            src="/briston_images/WhatsApp Video 2026-05-12 at 14.15.56.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        ></video>
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/90 md:via-black/50 md:to-transparent bg-black/60 md:bg-transparent"></div>
                        {/* Bottom blend to transition into the next light-colored section */}
                        {/* <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f5f2ed] to-transparent"></div> */}
                    </div>
                    <div className="container relative z-10">
                        <div className="max-w-3xl wow fadeInLeft" data-wow-delay="200ms">
                            <h6 className="bg-[#c4a676] text-white inline-block px-4 py-1.5 uppercase tracking-[0.4em] font-bold mb-6 md:mb-8 text-[10px] md:text-xs rounded-sm shadow-lg">THE VISION</h6>
                            <h2 className="text-4xl md:text-8xl font-serif text-white mb-6 md:mb-8 leading-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                                Live the <br /> <span className="italic text-white">Extraordinary</span> Life
                            </h2>
                            <p className="text-lg md:text-2xl text-white mb-8 md:mb-12 leading-relaxed font-normal drop-shadow-lg max-w-xl">
                                A legacy of trust, built with precision and passion. <br className="hidden md:block" />
                                Witness the birth of a new landmark in luxury.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                                <button onClick={() => setIsModalOpen(true)} className="bg-white text-black px-10 py-4 rounded-full text-base font-bold hover:bg-[#c4a676] hover:text-white transition-all shadow-2xl w-full sm:w-auto">Enquire Now</button>
                                {/* <button className="flex items-center gap-4 text-white group w-full sm:w-auto justify-center sm:justify-start">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:text-black transition-all shadow-xl">
                                        <i className="fas fa-play ml-1 text-sm md:text-base"></i>
                                    </div>
                                    <span className="font-bold tracking-widest text-xs md:text-sm uppercase drop-shadow-md">Watch Story</span>
                                </button> */}
                            </div>
                        </div>
                    </div>
                </section>
                {/* VR View Section - Enhanced Spacing and Blending */}
                <section className="bg-[#f5f2ed] text-gray-900 relative overflow-hidden pt-24 pb-32">
                    <div className="container px-4">
                        <div className="sec-title text-center mb-20 wow fadeInUp">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-10 text-[10px] md:text-xs rounded-full shadow-lg">VIRTUAL TOUR</h6>
                            <h2 className="text-4xl md:text-7xl font-serif mb-8 leading-tight">360° Immersive <br /> Experience</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed mb-10">Step inside the future of luxury. Experience the precision engineering and architectural brilliance of Briston Residency through our high-definition virtual reality tour.</p>
                            <div className="flex justify-center">
                                <Link href="/residential/virtual-tour" className="!bg-[#c4a676] !text-white px-8 py-3.5 !rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] hover:!bg-black transition-all duration-500 shadow-lg flex items-center gap-3">
                                    Launch 360° Tour <i className="fas fa-external-link-alt text-[10px]"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[70vh] md:h-[90vh] relative shadow-2xl wow fadeIn">
                        <iframe
                            src="https://www.asrdigi.com/briston/"
                            className="w-full h-full border-none shadow-inner"
                            allowFullScreen
                            loading="lazy"
                            title="Briston Residency VR Tour"
                        ></iframe>
                        <div className="absolute bottom-10 left-10 hidden md:flex items-center gap-4 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border border-black/5 shadow-xl pointer-events-none">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-800">LIVE 360° VIEW</span>
                        </div>
                    </div>
                </section>
                {/* Hero Section with Slider */}
                <section className="relative h-screen overflow-hidden">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay, EffectFade]}
                        effect="fade"
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        className="h-full w-full"
                    >
                        {heroImages.map((src, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="relative h-full w-full">
                                    <img
                                        src={src}
                                        alt={`Hero ${idx + 1}`}
                                        className="w-full h-full object-cover transform scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/40"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-center">
                                        <div className="container px-4">
                                            <h6 className="bg-[#c4a676] text-white inline-block px-6 py-2 uppercase tracking-[0.4em] font-bold mb-10 text-[10px] md:text-xs rounded-full shadow-xl wow fadeInUp" data-wow-delay="200ms">
                                                A LEGACY OF EXCELLENCE
                                            </h6>
                                            <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 wow fadeInUp leading-[1.1] drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]" data-wow-delay="400ms">
                                                Build Fast. Build Smart. <br />
                                                <span className="text-[#c4a676]">Build Briston.</span>
                                            </h1>
                                            <p className="text-lg md:text-2xl text-white max-w-2xl mx-auto wow fadeInUp mb-14 font-medium tracking-wide leading-relaxed drop-shadow-lg" data-wow-delay="600ms">
                                                Discover the epitome of lifestyle living. Briston Residency sets the global standard for luxury with commanding views and precision engineering.
                                            </p>
                                            <div className="wow fadeInUp flex flex-col md:flex-row items-center justify-center gap-6" data-wow-delay="800ms">
                                                <a href="#explore" className="!bg-[#c4a676] !text-white px-10 py-4 !rounded-full text-base font-bold hover:!bg-black hover:!text-[#c4a676] transition-all duration-500 shadow-[0_15px_30px_rgba(196,166,118,0.3)] uppercase tracking-widest text-center flex items-center justify-center min-w-[190px] border-none">
                                                    Explore Living
                                                </a>
                                                <button onClick={() => setIsModalOpen(true)} className="!bg-[#c4a676] !text-white px-10 py-4 !rounded-full text-base font-bold hover:!bg-black hover:!text-[#c4a676] transition-all duration-500 shadow-[0_15px_30px_rgba(196,166,118,0.3)] uppercase tracking-widest text-center flex items-center justify-center min-w-[190px] border-none outline-none appearance-none">
                                                    Contact Us
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </section>

                {/* Section Divider - Clean Transition */}
                <div className="relative h-4 md:h-8 bg-[#f5f2ed] overflow-hidden">
                    <div className="absolute inset-0">
                        <svg className="w-full h-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 10 C 25 0, 75 0, 100 10 L 100 0 L 0 0 Z" fill="#f5f2ed"/>
                        </svg>
                    </div>
                </div>

                {/* Vision Section - Glassmorphism style */}
                <section id="explore" className="relative overflow-hidden bg-fixed pt-20 md:pt-32 pb-24 md:pb-32" style={{ backgroundImage: 'url("/briston_images/hill-vision-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#f5f2ed] via-transparent to-transparent h-32 top-0"></div>
                    <div className="container relative z-10">
                        <div className="text-center mb-16">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                OUR VISION
                            </h6>
                            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight drop-shadow-lg">Get Ready For Your <br /> Lifetime Journey!</h2>
                            <p className="text-white max-w-2xl mx-auto text-lg drop-shadow-md">Where homes, comfort and luxury meet. Every detail is crafted for your ultimate lifestyle.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { title: "Security (CCTV, guard)", icon: "fa-shield-alt" },
                                { title: "Water supply", icon: "fa-faucet" },
                                { title: "Power backup", icon: "fa-bolt" },
                                { title: "Fire safety", icon: "fa-fire-extinguisher" },
                                { title: "Lush Greenery", icon: "fa-leaf" },
                                { title: "Modern Clubhouse", icon: "fa-users" },
                                { title: "Jogging Track", icon: "fa-running" },
                                { title: "High-speed Elevators", icon: "fa-arrows-alt-v" }
                            ].map((item, idx) => (
                                <div key={idx} className="glass-card p-6 md:p-10 text-center rounded-[2.5rem] border border-white/40 shadow-xl flex flex-col items-center group hover:bg-white/40 transition-all duration-500">
                                    <div className="w-20 h-20 bg-white/80 rounded-3xl flex items-center justify-center mb-8 text-3xl text-[#c4a676] shadow-inner group-hover:scale-110 transition-transform">
                                        <i className={`fas ${item.icon}`}></i>
                                    </div>
                                    <h4 className="text-xl font-medium text-white drop-shadow-md">{item.title}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="section-space bg-[#f5f2ed]">
                    <div className="container">
                        <div className="sec-title text-center mb-16">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                OVERVIEW
                            </h6>
                            <h3 className="text-4xl md:text-6xl font-serif text-[#333]">Project Excellence at a Glance</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { label: "375+", sub: "Luxury Residences" },
                                { label: "1-5", sub: "BR Floors" },
                                { label: "Top Location", sub: "Exclusive Sites" },
                                { label: "50+", sub: "World Class Amenities" }
                            ].map((stat, idx) => (
                                <div key={idx} className="glass-card-light p-8 md:p-12 text-center rounded-[3rem] border border-[#e5e1da] shadow-lg flex flex-col items-center">
                                    <div className="w-16 h-16 bg-[#c4a676]/10 rounded-full flex items-center justify-center mb-6 text-2xl text-[#c4a676]">
                                        <i className={`fas ${idx === 0 ? 'fa-home' : idx === 1 ? 'fa-layer-group' : idx === 2 ? 'fa-map-marker-alt' : 'fa-star'}`}></i>
                                    </div>
                                    <h2 className="text-5xl font-serif text-[#333] mb-3">{stat.label}</h2>
                                    <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">{stat.sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>



                {/* Strategic Location Section */}
                <section className="section-space bg-[#f5f2ed]">
                    <div className="container">
                        <div className="sec-title text-center mb-16 wow fadeInUp">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                NEIGHBORHOOD
                            </h6>
                            <h3 className="text-4xl md:text-6xl font-serif text-[#333]">Strategic Location</h3>
                        </div>
                        <div className="px-4 md:px-8">
                            <Swiper
                                modules={[Navigation, Pagination, Autoplay]}
                                navigation
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                spaceBetween={30}
                                slidesPerView={1}
                                breakpoints={{
                                    768: {
                                        slidesPerView: 2,
                                    }
                                }}
                                className="w-full pb-16"
                            >
                                {nearLocations.map((loc, idx) => (
                                    <SwiperSlide key={idx}>
                                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group h-[500px] md:h-[600px] flex flex-col">
                                            <div className="relative flex-grow overflow-hidden">
                                                <img src={loc.image} alt={loc.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                                
                                                {/* Top Right Logo Placeholder */}
                                                {/* <div className="absolute top-8 right-8 z-20">
                                                    <img src="/images/logo.png" alt="Briston" className="h-10 md:h-14 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                                                </div> */}
                                                
                                                {/* Dark Gradient Overlay */}
                                                {/* <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-black/40 to-transparent z-10 flex flex-col justify-end p-8 md:p-12 pb-6">
                                                    <h3 className="text-4xl md:text-[3.5rem] font-serif text-[#e4ce9d] drop-shadow-lg mb-4 leading-[1.1] max-w-[90%] font-medium">
                                                        {loc.title.split(' ').map((word, i, arr) => (
                                                            <span key={i}>
                                                                {word}
                                                                {i === 0 && arr.length > 2 && <br/>}
                                                                {i !== 0 && i !== arr.length - 1 && ' '}
                                                            </span>
                                                        ))}
                                                    </h3>
                                                    <p className="text-[#d1d1d1] text-sm md:text-base leading-relaxed drop-shadow-md">
                                                        {loc.desc}
                                                    </p>
                                                </div> */}
                                            </div>
                                            
                                            {/* Bottom Bar */}
                                            {/* <div className="bg-[#8a724e] py-4 px-4 text-center text-black font-semibold text-[10px] md:text-[13px] tracking-wide shrink-0">
                                                Call for more info: <i className="fab fa-whatsapp mx-1 text-black"></i> +91 72910 04132 <span className="mx-2 opacity-50">|</span> <i className="fas fa-globe mx-1 text-black"></i> www.briston.co.in
                                            </div> */}
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </section>

                {/* Ground Reality - Video Showcase */}
                <section className="section-space bg-white">
                    <div className="container">
                        <div className="sec-title text-center mb-16">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                GROUND REALITY
                            </h6>
                            <h3 className="text-4xl md:text-6xl font-serif text-[#333] mb-6">Project Walkthroughs</h3>
                            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Experience the construction pace and site quality through our latest raw footage from the field.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                "/briston_images/WhatsApp Video 2026-05-12 at 13.57.35.mp4",
                                "/briston_images/WhatsApp Video 2026-05-12 at 13.57.49.mp4",
                                "/briston_images/WhatsApp Video 2026-05-12 at 14.12.56.mp4",
                                "/briston_images/WhatsApp Video 2026-05-12 at 14.13.23.mp4"
                            ].map((video, idx) => (
                                <div key={idx} className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-black aspect-[9/16] group">
                                    <video
                                        src={video}
                                        className="w-full h-full object-cover transition-opacity duration-500"
                                        controls
                                        muted
                                        playsInline
                                    ></video>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>



                {/* Actual Site Progress Gallery */}
                <section className="section-space bg-white">
                    <div className="container">
                        <div className="sec-title text-center mb-16">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                SITE PROGRESS
                            </h6>
                            <h3 className="text-4xl md:text-6xl font-serif text-[#333] mb-6">Real Moments from the Ground</h3>
                            <p className="text-gray-500 max-w-2xl mx-auto text-lg italic">Witness the transformation of Briston Residency in real-time.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {siteImages.map((src, idx) => (
                                <div key={idx} className={`relative overflow-hidden rounded-3xl shadow-xl group cursor-pointer`}>
                                    <img src={src} alt="Site Progress" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#c4a676]">
                                            <i className="fas fa-search-plus text-xl"></i>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Amenities Section */}
                <section className="section-space bg-[#f5f2ed]">
                    <div className="container">
                        <div className="sec-title text-center mb-16">
                            <h6 className="bg-[#c4a676] text-white inline-block px-8 py-2.5 uppercase tracking-[0.4em] font-bold mb-8 text-[10px] md:text-xs rounded-full shadow-lg">
                                WORLD-CLASS AMENITIES
                            </h6>
                            <h2 className="text-4xl md:text-6xl font-serif text-[#333] mb-6">Experience the Extraordinary</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {amenities.map((item, idx) => (
                                <div key={idx} className="group relative rounded-3xl overflow-hidden shadow-xl aspect-square">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                                    <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <div className="w-8 h-1 bg-[#c4a676] mb-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <h4 className="text-xl md:text-2xl font-medium text-white">{item.name}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>



                {/* Modal for Enquiry Form */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                        <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
                        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[95vh] flex flex-col lg:flex-row max-w-4xl w-full relative z-10 animate-in fade-in zoom-in duration-300">
                            {/* Close Button */}
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-all z-30 text-gray-800"
                            >
                                <i className="fas fa-times text-sm"></i>
                            </button>

                            {/* Left Side - Compact Info */}
                            <div className="lg:w-[38%] p-8 md:p-12 bg-[#c4a676] bg-gradient-to-br from-[#c4a676] to-[#a38a5f] text-white flex flex-col justify-center shrink-0 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black rounded-full blur-3xl"></div>
                                </div>
                                
                                <div className="relative z-10">
                                    <h6 className="uppercase tracking-[0.4em] font-bold mb-3 text-[9px] opacity-90">RESERVE NOW</h6>
                                    <h3 className="text-3xl md:text-4xl font-serif mb-4 leading-tight">Your Luxury <br /> Haven Awaits</h3>
                                    <p className="opacity-80 mb-8 text-xs leading-relaxed max-w-[240px]">Connect with our elite property consultants for an exclusive walkthrough.</p>
                                    
                                    <div className="space-y-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
                                                <i className="fas fa-phone-alt text-[10px]"></i>
                                            </div>
                                            <span className="text-[13px] font-medium">+91 9871354814</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
                                                <i className="fas fa-envelope text-[10px]"></i>
                                            </div>
                                            <span className="text-[13px] font-medium">sales@briston.co.in</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Form */}
                            <div className="lg:w-[62%] p-8 md:p-10 bg-white overflow-y-auto scrollbar-hide">
                                <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-400 ml-1">First Name</label>
                                        <input type="text" placeholder="e.g. John" className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl focus:ring-1 focus:ring-[#c4a676] focus:bg-white outline-none transition-all text-sm text-gray-800" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-400 ml-1">Last Name</label>
                                        <input type="text" placeholder="e.g. Doe" className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl focus:ring-1 focus:ring-[#c4a676] focus:bg-white outline-none transition-all text-sm text-gray-800" />
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-400 ml-1">Email Address</label>
                                        <input type="email" placeholder="john.doe@example.com" className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl focus:ring-1 focus:ring-[#c4a676] focus:bg-white outline-none transition-all text-sm text-gray-800" />
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-[9px] uppercase tracking-widest font-bold text-gray-400 ml-1">Message</label>
                                        <textarea placeholder="How can we help you?" className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl focus:ring-1 focus:ring-[#c4a676] focus:bg-white outline-none transition-all h-24 resize-none text-sm text-gray-800"></textarea>
                                    </div>
                                    <button className="bg-[#c4a676] text-white px-8 py-3.5 rounded-xl text-sm font-serif font-bold uppercase tracking-widest hover:bg-black transition-all md:col-span-2 shadow-lg shadow-[#c4a676]/10 transform hover:-translate-y-0.5">
                                        Submit Request
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}

                <Footer />
            </div>

            <style jsx>{`
        .font-serif { font-family: 'Playfair Display', serif; }
        .glass-card {
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(8px);
        }
        .glass-card-light {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(4px);
        }
        .bw-btn {
            transition: all 0.3s ease;
        }
        .bw-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        .mt-3{
            margin-top: 3rem !important;
        }
        .section-space{
            padding-top: 80px;
            padding-bottom: 120px;
        }
        .section-space-large{
            padding-top: 120px;
            padding-bottom: 120px;
        }
        @media (max-width: 768px) {
            .section-space {
                padding-top: 60px;
                padding-bottom: 80px;
            }
            .section-space-large {
                padding-top: 80px;
                padding-bottom: 80px;
            }
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes zoom-in {
            from { opacity: 0; transform: scale(0.95) translateY(10px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-in {
            animation: zoom-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
        </>
    );
}
