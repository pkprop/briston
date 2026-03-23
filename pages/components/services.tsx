
import Image from "next/image";
export default function Services() {
  return (
    <>
        <section className="services-one home-services-box">
            <div className="container">
                <div className="row gutter-y-30">
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp animated" data-wow-duration="1500ms" data-wow-delay="100ms" style={{"visibility": "visible", "animationDuration": "1500ms", "animationDelay": "100ms", "animationName": "fadeInUp"}}>
                        <div className="proparty-value__item">
                            <span className="proparty-value__box"></span>
                            <div className="proparty-value__image">
                                {/* <img className="box-img-1" src="images/6.jpg" alt="Residential Properties" height="150"  /> */}
                                <Image 
                                    src="/images/residential.jpg" 
                                    alt="Residential Properties" 
                                    priority
                                    fetchPriority="high"
                                    className="object-cover box-img-1"
                                    height="150"
                                    width="200"
                                />
                            </div>
                            <div className="proparty-value__content">
                                <h4 className="proparty-value__title">Residential</h4>
                                <p className="proparty-value__text">More than 1 million square feet designed.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp animated" data-wow-duration="1500ms" data-wow-delay="300ms" style={{"visibility": "visible", "animationDuration": "1500ms", "animationDelay": "300ms", "animationName": "fadeInUp"}}>
                        <div className="proparty-value__item">
                            <span className="proparty-value__box"></span>
                            <div className="proparty-value__image">
                                {/* <img className="box-img-1" src="images/c10.jpg" alt="Commercial Properties"  height="150" /> */}
                                <Image 
                                    src="/images/commercial.jpg" 
                                    alt="Commercial Properties" 
                                    priority
                                    fetchPriority="high"
                                    className="object-cover box-img-1"
                                    height="150"
                                    width="200"
                                />
                            </div>
                            <div className="proparty-value__content">
                                <h4 className="proparty-value__title">Commercial</h4>
                                <p className="proparty-value__text"> Over 500,000 square feet of commercial space developed.</p>
                               
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp animated" data-wow-duration="1500ms" data-wow-delay="500ms" style={{"visibility": "visible", "animationDuration": "1500ms", "animationDelay": "500ms", "animationName": "fadeInUp"}}>
                        <div className="proparty-value__item">
                            <span className="proparty-value__box"></span>
                            <div className="proparty-value__image">
                                {/* <img className="box-img-1" src="images/r2.jpg" alt="Retail Properties" height="150" /> */}
                                <Image 
                                    src="/images/retail.jpg" 
                                    alt="Retail Properties" 
                                    priority
                                    fetchPriority="high"
                                    className="object-cover box-img-1"
                                    height="150"
                                    width="200"
                                />
                            </div>
                            <div className="proparty-value__content">
                                <h4 className="proparty-value__title">Retail</h4>
                                <p className="proparty-value__text">25 years experience in Real Estate Broking.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp animated" data-wow-duration="1500ms" data-wow-delay="700ms" style={{"visibility": "visible", "animationDuration": "1500ms", "animationDelay": "700ms", "animationName": "fadeInUp"}}>
                        <div className="proparty-value__item">
                            <span className="proparty-value__box"></span>
                            <div className="proparty-value__image">
                                 {/* <img className="box-img-1" src="images/t2.jpg" alt="Township Properties"  height="150" /> */}
                                 <Image 
                                    src="/images/t2.jpg" 
                                    alt="Township Properties" 
                                    priority
                                    fetchPriority="high"
                                    className="object-cover box-img-1"
                                    height="150"
                                    width="200"
                                />
                            </div>
                            <div className="proparty-value__content">
                                <h4 className="proparty-value__title">Township</h4>
                                <p className="proparty-value__text"> Over 1 million square feet of township development.</p>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </section>
  
    </>
  );
}