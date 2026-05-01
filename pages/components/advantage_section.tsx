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
                <div className="stats-ribbon glass-effect rounded-[2rem] p-4 md:p-8 wow fadeInUp" data-wow-delay="100ms">
                    <div className="row align-items-center">
                        {[
                            { icon: "icon-phone-call", count: "25+", label: "Years Experience" },
                            { icon: "icon-user", count: "25K+", label: "Happy Customers" },
                            { icon: "icon-trophy", count: "32", label: "Awards Won" }
                        ].map((stat, i) => (
                            <div key={i} className="col-md-4 stats-ribbon__col">
                                <div className="stats-ribbon__item flex align-items-center justify-content-center gap-4">
                                    <div className="stats-ribbon__icon-box">
                                        <i className={stat.icon}></i>
                                    </div>
                                    <div className="stats-ribbon__content">
                                        <h3 className="stats-ribbon__count">{stat.count}</h3>
                                        <p className="stats-ribbon__label">{stat.label}</p>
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
