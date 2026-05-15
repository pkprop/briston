
import Image from "next/image";
import Link from "next/link";

export default function Services() {

    const services = [
        { title: "Residential", img: "/images/service-residential.png", text: "Luxury living spaces redefined with over 1M+ sq.ft. of masterfully designed homes.", icon: "home", link: "/residential" },
        { title: "Commercial", img: "/images/service-commercial.png", text: "Innovative office spaces and business hubs spanning over 500,000 sq.ft.", icon: "building", link: "/commercial" },
        { title: "Retail", img: "/images/service-retail.png", text: "Vibrant retail destinations that blend world-class shopping with premium leisure.", icon: "shopping-bag", link: "/retail" },
        { title: "Township", img: "/images/service-township.png", text: "Expansive, self-contained townships offering a holistic and connected lifestyle.", icon: "map", link: "/township" }
    ];



    return (
        <section id="services" className="services-one home-services-box pt-3 pb-5">
            <div className="container p-lg-4">

                <div className="mb-5">
                    <div className="sec-title text-start mb-3">
                        <div className="flex align-items-center gap-2 mb-2">
                            <span className="w-10 h-[2px] bg-primary-color"></span>
                            <h6 className="sec-title__tagline uppercase tracking-[0.2em] font-bold text-sm m-0">Our Expertise</h6>
                        </div>
                        <h2 className="sec-title__title text-3xl lg:text-5xl font-bold leading-tight">
                            Excellence in Every <span className="text-primary-color">Vertical</span>
                        </h2>
                    </div>
                    <div className="w-full">
                        <p className="text-muted m-0 text-lg leading-relaxed max-w-[900px]">
                            We bring global standards to local landscapes, creating landmarks that stand the test of time through innovation and quality. Our portfolio spans across luxury residential, innovative commercial spaces, and integrated townships, each reflecting our commitment to architectural excellence and sustainable development.
                        </p>
                    </div>
                </div>



                <div className="row gutter-y-30">
                    {services.map((service, index) => (
                        <div key={index} className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${index * 150}ms`}>
                            <div className="expertise-card group">
                                <div className="expertise-card__image-wrap">
                                    <Image
                                        src={service.img}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="expertise-card__overlay"></div>
                                </div>
                                <div className="expertise-card__content relative">
                                    <div className="expertise-card__icon" style={{ bottom: 'auto', top: '-25px', right: '25px' }}>
                                        <i className={`fa fa-${service.icon}`}></i>
                                    </div>
                                    <h4 className="expertise-card__title">{service.title}</h4>
                                    <p className="expertise-card__text">{service.text}</p>
                                    <div className="expertise-card__footer">
                                        <Link href={service.link} className="expertise-card__link">
                                            Read More <i className="icon-arrow-up rotate-45 ms-1"></i>
                                        </Link>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
