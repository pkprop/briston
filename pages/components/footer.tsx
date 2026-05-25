import Link from "next/link";
export default function Footer() {
  return (
    <>
        <footer className="main-footer bg-foreground text-background py-16 border-t-8 border-brand-primary">
            <div className="main-footer__top container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <div className="footer-widget footer-widget--about wow fadeInUp" data-wow-delay="0ms">
                        <Link href="/" className="footer-widget__logo mb-6 inline-block">
                            <img src="images/logo.png" alt="Briston Group Logo" className="img-fluid filter invert brightness-0" />
                        </Link>
                        <p className="footer-about-text font-sans text-lg opacity-80 mb-8 max-w-md">
                            Briston is a leading real estate development company in India, specializing in luxury residential projects. With a commitment to excellence and innovation, we create iconic living spaces that redefine urban living.
                        </p>
                        <div className="footer-widget__social-links flex gap-4">
                            <a href="https://www.facebook.com/bristonworld" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors text-xl">
                                <i className="fab fa-facebook-f"></i>
                                <span className="sr-only">Facebook</span>
                            </a>
                            <a href="https://www.youtube.com/@bristonworld" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors text-xl">
                                <i className="fab fa-youtube"></i>
                                <span className="sr-only">Youtube</span>
                            </a>
                            <a href="https://www.instagram.com/bristonworld" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors text-xl">
                                <i className="fab fa-instagram"></i>
                                <span className="sr-only">Instagram</span>
                            </a>
                            <a href="https://www.linkedin.com/company/bristonworld" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center hover:bg-brand-primary transition-colors text-xl">
                                <i className="fab fa-linkedin-in"></i>
                                <span className="sr-only">Linkedin</span>
                            </a>
                        </div>
                    </div>

                    <div className="footer-widget footer-widget--links wow fadeInUp" data-wow-delay="100ms">
                        <h2 className="font-display text-3xl font-bold uppercase tracking-tight mb-8 text-brand-primary">Quick Links</h2>
                        <ul className="list-unstyled footer-widget__links space-y-3 font-sans text-lg opacity-90">
                            <li><Link href="/" className="hover:text-brand-primary transition-colors hover:pl-2">Home</Link></li>
                            <li><Link href="/residential" className="hover:text-brand-primary transition-colors hover:pl-2">Residential</Link></li>
                            <li><Link href="/commercial" className="hover:text-brand-primary transition-colors hover:pl-2">Commercial</Link></li>
                            <li><Link href="/retail" className="hover:text-brand-primary transition-colors hover:pl-2">Retail</Link></li>
                            <li><Link href="/township" className="hover:text-brand-primary transition-colors hover:pl-2">Township</Link></li>
                            <li><Link href="/about-us" className="hover:text-brand-primary transition-colors hover:pl-2">About Us</Link></li>
                            <li><Link href="/contact-us" className="hover:text-brand-primary transition-colors hover:pl-2">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-widget footer-widget--contact wow fadeInUp" data-wow-delay="200ms">
                        <h2 className="font-display text-3xl font-bold uppercase tracking-tight mb-8 text-brand-primary">Head Office</h2>
                        <p className="footer-widget__text font-bold text-xl mb-3">Briston India Pvt. Ltd.</p>
                        <p className="footer-widget__text font-sans opacity-80 leading-relaxed mb-6">
                            Unit No-203, 2nd floor, Tower- A,<br/>
                            Spazedge Towers, Sector-47, <br/>
                            Sohna Road, Gurugram, Haryana,<br/>
                            India, Pin- 122018
                        </p>
                        <div className="space-y-3 font-sans opacity-90">
                            <p className="flex items-center gap-3">
                                <i className="fas fa-envelope text-brand-primary text-xl"></i> 
                                <a href="mailto:info@bristonworld.com" className="hover:text-brand-primary transition-colors">info@bristonworld.com</a>
                            </p>
                            <p className="flex items-center gap-3">
                                <i className="fas fa-phone-alt text-brand-primary text-xl"></i> 
                                <a href="tel:+919871354814" className="hover:text-brand-primary transition-colors">+91 9871354814</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="main-footer__bottom mt-16 pt-8 border-t border-background/20 wow fadeInUp" data-wow-delay="0ms">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="main-footer__copyright mb-0 font-sans opacity-60 text-sm">
                        &copy; {new Date().getFullYear()} Briston India Private Limited. All Rights Reserved.
                    </p>
                    <p className="main-footer__copyright mb-0 font-display font-bold text-brand-primary uppercase tracking-widest text-sm">
                        Crafted with Excellence for Luxury Living.
                    </p>
                </div>
            </div>
        </footer>
    </>
  );
}
