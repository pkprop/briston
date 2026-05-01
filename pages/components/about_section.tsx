import Image from "next/image";
export default function AboutSection() {
  return (
    <>
          <section className="about-two mt-50" id="about">
            <div className="container">
                <div className="row align-items-end gutter-y-30">
                    <div className="col-lg-6">
                        <div className="about-two__thumb hover:shine">
                            {/* <img src="images/t1.jpg" width="1175" alt="image" /> */}
                            <Image 
                                src="/images/about-showcase.png" 
                                alt="About Briston" 
                                priority

                                fetchPriority="high"
                                // className="box-img-1"
                                height="500"
                                width="1175"
                            />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-two__content">
                            <div className="sec-title text-start">
                                <div className="sec-title__top justify-content-start">
                                    <span className="line-left"></span>
                                    <h6 className="sec-title__tagline bw-split-in-right">
                                        A New Era of Urban Living
                                    </h6>
                                    <span className=""></span>
                                </div>
                                <h3 className="sec-title__title bw-split-in-left">
                                    A Complete World, Right at Your Doorstep.
                                </h3>
                            </div>
                            <p className="about-two__text wow fadeInUp" data-wow-duration='1500ms' data-wow-delay='300ms'>
                               Step into a world where life flows effortlessly and every need is just a short walk away. Our meticulously planned township is more than just a place to live—it’s a self-contained universe designed for comfort, convenience, and connection. Sprawling green landscapes blend seamlessly with premium residences, vibrant retail hubs, world-class amenities, and state-of-the-art infrastructure.
                            </p>
                           
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-two__funfact mt-5">
                <div className="row gutter-y-30">
                    {[
                        { count: "25", suffix: "+", text: "Years of Excellence", icon: "icon-buildings" },
                        { count: "3", suffix: "k+", text: "Happy Families", icon: "icon-house" },
                        { count: "15", suffix: "M+", text: "Sq. Ft. Delivered", icon: "icon-real-estate" },
                        { count: "32", suffix: "", text: "Industry Awards", icon: "icon-trophy" }
                    ].map((stat, index) => (
                        <div key={index} className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay={`${index * 150}ms`}>
                            <div className="stat-card group">
                                <div className="stat-card__icon-box">
                                    <i className={stat.icon}></i>
                                </div>
                                <div className="stat-card__content">
                                    <h3 className="stat-card__count">
                                        {stat.count}<span className="text-primary-color">{stat.suffix}</span>
                                    </h3>
                                    <p className="stat-card__text">{stat.text}</p>
                                </div>
                                <div className="stat-card__bg-icon">
                                    <i className={stat.icon}></i>
                                </div>
                            </div>
                        </div>
                    ))}


                </div>
            </div>

          

            {/* <!-- <div className="about-two__shape wow fadeInLeft" data-wow-duration='1500ms' data-wow-delay='500ms'>
                <img src="assets/images/shapes/about-2-2.png" alt="shape">
            </div> --> */}


        </section>

    </>
  );
}
