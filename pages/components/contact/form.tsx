export default function Form() {
  return (
    <>
        <section className="contact-page contact-four section-space">
            <div className="container">
                <div className="contact-four__inner">
                    <div className="row gutter-y-30">
                        <div className="col-lg-4">
                            <div className="contact-sidebar bg-[#f4f5f7] p-4 rounded-3xl h-100">
                                <div className="sec-title text-start mb-4">
                                    <h6 className="sec-title__tagline text-[#710404]">Contact Details</h6>
                                    <h3 className="sec-title__title" style={{ fontSize: '24px' }}>Get In Touch</h3>
                                </div>
                                <ul className="list-unstyled space-y-4">
                                    <li className="d-flex align-items-start">
                                        <div className="icon-box" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#710404', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                                            <i className="fas fa-map-marker-alt"></i>
                                        </div>
                                        <div className="content ms-3">
                                            <h4 className="text-lg font-bold mb-1" style={{ fontSize: '18px' }}>Corporate Office</h4>
                                            <p className="text-gray-600 text-sm mb-0">Briston Group<br/>New Delhi, India</p>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-start mt-4">
                                        <div className="icon-box" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#710404', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                                            <i className="fas fa-envelope"></i>
                                        </div>
                                        <div className="content ms-3">
                                            <h4 className="text-lg font-bold mb-1" style={{ fontSize: '18px' }}>Email Address</h4>
                                            <a href="mailto:info@briston.co.in" className="text-gray-600 text-sm">info@briston.co.in</a>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-start mt-4">
                                        <div className="icon-box" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#710404', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                                            <i className="fas fa-phone-alt"></i>
                                        </div>
                                        <div className="content ms-3">
                                            <h4 className="text-lg font-bold mb-1" style={{ fontSize: '18px' }}>Phone Number</h4>
                                            <a href="tel:+919871354814" className="text-gray-600 text-sm">+91 9871354814</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="contact-four__form">
                                <div className="sec-title text-start">
                                    <div className="sec-title__top justify-content-start">
                                        <span className="line-left"></span>
                                        <h6 className="sec-title__tagline bw-split-in-right">CONTACT</h6>
                                        <span className=""></span>
                                    </div>
                                    <h3 className="sec-title__title bw-split-in-left">Request A Free Quote Get <br /> This Contact Us.</h3>
                                </div>
                                <form action="/contact.php" className="form-one" method="post">
                                    <div className="form-one__group">
                                        <div className="form-one__control">
                                            <input type="text" name="text" placeholder="Your Name *" />
                                        </div>
                                        <div className="form-one__control">
                                            <input type="text" name="number" placeholder="Your Phone *" />
                                        </div>
                                        <div className="form-one__control">
                                            <input type="email" name="email" placeholder="Your Email *" />
                                        </div>
                                        <div className="form-one__control">
                                            <input type="text" name="subject" placeholder="Your Subjects *" />
                                        </div>
                                        <div className="form-one__control form-one__control--full">
                                            <textarea name="comments" cols={30} rows={10} placeholder="Your Comments *"></textarea>
                                        </div>
                                        <div className="form-one__control form-one__control--full">
                                          <button type="submit" className="zoomvilla-btn">SEND REQUEST <i className="icon-angle-small-right"></i></button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="contact-four__bottom">
                    <div className="contact-four__call">
                        <div className="contact-four__call__icon">
                            <i className="icon-phone-call"></i>
                        </div>
                        <h4 className="contact-four__call__text">Make An Appointment <br />Now <a href="tel:+919871354814">(+91) 9871354814</a></h4>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
}
