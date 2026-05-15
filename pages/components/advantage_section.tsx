import Image from "next/image";
export default function AdvantageSection() {
    return (
        <>

            <section className="about-one section-space" id="about">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="100ms">
                            <div className="about-one__image relative min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/1.jpg"
                                    alt="Briston Excellence"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="about-one__content pt-4 lg:pt-0 lg:ps-5">
                                <div className="sec-title text-start mb-4">
                                    <h6 className="sec-title__tagline bw-split-in-right">The Briston Advantage</h6>
                                    <h3 className="sec-title__title bw-split-in-left leading-tight">
                                        Creating Exceptional Spaces with Modern Design & Premium Quality
                                    </h3>
                                </div>
                                <p className="mb-4 text-muted">
                                    Briston Group is a leading real estate solutions company with a deep commitment to excellence. We identify high-potential property opportunities and transform them into thriving residential and commercial projects.
                                </p>
                                <div className="about-one__features mb-5">
                                    <ul className="about-one__features__list list-unstyled grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {[
                                            "Modern Design Aesthetics",
                                            "Premium Quality Materials",
                                            "Innovative Smart Technology",
                                            "Sustainable Construction"
                                        ].map((feature, i) => (
                                            <li key={i} className="flex align-items-center gap-2">
                                                <i className="fa fa-check-circle text-primary"></i>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="catagory-area pb-5">
                <div className="container">
                    <div className="wow fadeInUp" data-wow-delay="100ms">
                        <div className="row align-items-center justify-content-center gutter-y-30">
                            {[
                                { icon: "fas fa-briefcase", count: "25", label: "Years Of Experience" },
                                { icon: "fas fa-users", count: "25K+", label: "Satisfied Customers" },
                                { icon: "fas fa-award", count: "32", label: "Awards Winning" }
                            ].map((stat, i) => (
                                <div key={i} className="col-lg-4 col-md-6">
                                    <div className="catagory-card group d-flex align-items-center rounded-pill p-2 pe-4 w-100 bg-[#f4f5f7] hover:bg-white hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(113,4,4,0.1)] cursor-pointer" style={{ minHeight: '100px', transition: 'all 0.3s ease' }}>
                                        <div className="icon-wrapper position-relative flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" style={{ width: '90px', height: '90px' }}>
                                            <div className="position-absolute transition-colors duration-300" style={{
                                                width: '45px',
                                                height: '90px',
                                                backgroundColor: '#710404',
                                                borderTopLeftRadius: '90px',
                                                borderBottomLeftRadius: '90px',
                                                left: 0,
                                                top: 0
                                            }}></div>
                                            <div className="position-absolute bg-white rounded-circle d-flex align-items-center justify-content-center transition-shadow duration-300 group-hover:shadow-md" style={{
                                                width: '70px',
                                                height: '70px',
                                                left: '10px',
                                                top: '10px',
                                                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                                            }}>
                                                <i className={`${stat.icon} fs-3 transition-transform duration-300 group-hover:scale-110`} style={{ color: '#710404' }}></i>
                                            </div>
                                        </div>
                                        <div className="ms-3 transition-transform duration-300 group-hover:translate-x-1">
                                            <h3 className="mb-1 fs-5 fw-bold" style={{ color: '#710404' }}>{stat.count}</h3>
                                            <p className="mb-0 fw-bold text-dark fs-6" style={{ letterSpacing: '0.5px' }}>{stat.label}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>



        </>
    );
}
