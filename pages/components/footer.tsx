import Link from "next/link";
export default function Footer() {
  return (
    <>
        <footer className="main-footer">
            <div className="main-footer__top">
                <div className="container">
                    <div className="row gutter-y-40">
                        <div className="col-lg-4 col-md-12 wow fadeInUp" data-wow-delay="0ms">
                            <div className="footer-widget footer-widget--about">
                                <Link href="/" className="footer-widget__logo mb-4 d-inline-block">
                                    <img src="images/logo.png" alt="Briston Group Logo" className="img-fluid" />
                                </Link>
                                <p className="footer-about-text">
                                    Briston is a leading real estate development company in India, specializing in luxury residential projects. With a commitment to excellence and innovation, we create iconic living spaces that redefine urban living.
                                </p>
                                <div className="footer-widget__social-links mt-4">
                                    <a href="https://www.facebook.com/bristonworld" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-facebook-f"></i>
                                        <span className="sr-only">Facebook</span>
                                    </a>
                                    <a href="https://www.youtube.com/@bristonworld" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-youtube"></i>
                                        <span className="sr-only">Youtube</span>
                                    </a>
                                    <a href="https://www.instagram.com/bristonworld" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-instagram"></i>
                                        <span className="sr-only">Instagram</span>
                                    </a>
                                    <a href="https://www.linkedin.com/company/bristonworld" target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-linkedin-in"></i>
                                        <span className="sr-only">Linkedin</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="100ms">
                            <div className="footer-widget footer-widget--links">
                                <h2 className="footer-widget__title">Quick Links</h2>
                                <ul className="list-unstyled footer-widget__links">
                                    <li><i className="fas fa-circle"></i><Link href="/">Home</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/residential">Residential</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/residential/briston-resident">Briston Resident</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/commercial">Commercial</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/retail">Retail</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/township">Township</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/about-us">About Us</Link></li>
                                    <li><i className="fas fa-circle"></i><Link href="/contact-us">Contact Us</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="200ms">
                            <div className="footer-widget footer-widget--contact">
                                <h2 className="footer-widget__title">Head Office</h2>
                                <p className="footer-widget__text fw-bold text-white mb-2">Briston India Pvt. Ltd.</p>
                                <p className="footer-widget__text">
                                    Unit No-203, 2nd floor, Tower- A,<br/>
                                    Spazedge Towers, Sector-47, <br/>
                                    Sohna Road, Gurugram, Haryana,<br/>
                                    India, Pin- 122018
                                </p>
                                <div className="mt-4">
                                    <p className="footer-widget__text mb-1">
                                        <i className="fas fa-envelope me-2 text-primary"></i> info@bristonworld.com
                                    </p>
                                    <p className="footer-widget__text">
                                        <i className="fas fa-phone-alt me-2 text-primary"></i> <a href="tel:+919871354814" className="text-inherit">+91 9871354814</a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="main-footer__bottom wow fadeInUp" data-wow-delay="0ms">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start">
                            <p className="main-footer__copyright mb-0">
                                &copy; {new Date().getFullYear()} Briston India Private Limited. All Rights Reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
                            <p className="main-footer__copyright mb-0">
                                Crafted with Excellence for Luxury Living.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    </>
  );
}
