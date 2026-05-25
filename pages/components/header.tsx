import Link from "next/link";
import React, { useState, useEffect } from 'react';
import { usePathname } from "next/navigation";
export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 100) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        // Theme Initialization
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            setIsDark(false);
            document.documentElement.setAttribute('data-theme', 'light');
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark ? 'dark' : 'light';
        setIsDark(!isDark);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <>
            <header className={`main-header main-header--one sticky-header sticky-header--normal ${scrolled ? "sticky-header--cloned active" : ""}`}>
                <div className="main-header__bottom">
                    <div className="container-fluid">
                        <div className="main-header__inner">
                            <div className="main-header__logo logo-retina">
                                <Link href="/">
                                    <img src="/images/logo.png" alt="Briston Group Logo" />
                                </Link>
                            </div>
                            <div className="main-header__middle">
                                <nav id="nav" className="main-header__nav main-menu font-display uppercase tracking-tight font-bold text-lg">
                                    <ul className="main-menu__list flex gap-8">
                                        <li className={pathname === "/" ? "current" : ""}>
                                            <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
                                        </li>
                                        <li className={`dropdown ${pathname === "/residential" || pathname.startsWith("/residential/") ? "current" : ""}`}>
                                            <Link href="/residential" className="hover:text-brand-primary transition-colors">Residential</Link>
                                            <ul className="bg-background border-2 border-foreground shadow-2xl">
                                                <li><Link href="/residential/briston-resident" className="hover:bg-brand-primary hover:text-white">Briston Hill View</Link></li>
                                            </ul>
                                        </li>
                                        <li className={pathname === "/commercial" ? "current" : ""}>
                                            <Link href="/commercial" className="hover:text-brand-primary transition-colors">Commercial</Link>
                                        </li>
                                        <li className={pathname === "/retail" ? "current" : ""}>
                                            <Link href="/retail" className="hover:text-brand-primary transition-colors">Retail</Link>
                                        </li>
                                        <li className={pathname === "/township" ? "current" : ""}>
                                            <Link href="/township" className="hover:text-brand-primary transition-colors">Township</Link>
                                        </li>
                                        <li className={pathname === "/about-us" ? "current" : ""}>
                                            <Link href="/about-us" className="hover:text-brand-primary transition-colors">About Us</Link>
                                        </li>
                                        <li className={pathname === "/contact-us" ? "current" : ""}>
                                            <Link href="/contact-us" className="hover:text-brand-primary transition-colors">Contact Us</Link>
                                        </li>
                                    </ul>
                                </nav>
                                <div className="main-header__middle__right">
                                    <div className="theme-toggle" onClick={toggleTheme} title="Toggle Dark/Light Mode">
                                        <i className={isDark ? "fas fa-sun" : "fas fa-moon"}></i>
                                    </div>
                                    <div className="mobile-nav__btn mobile-nav__toggler" onClick={() => setExpanded(true)}>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                            <div className="main-header__right">
                                <a href="#" className="main-header__laptop-menu header-right-sidebar__toggler" onClick={(e) => { e.preventDefault(); setIsOpen(true); }}><i className="icon-laptop-menu" aria-hidden="true"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className={`mobile-nav__wrapper ${expanded ? "expanded" : ""}`}>
                <div className="mobile-nav__overlay mobile-nav__toggler" onClick={() => setExpanded(false)}></div>
                <div className={`mobile-nav__content ${!isDark ? 'mobile-nav-red-theme' : ''}`}>
                    <style>{`
              .mobile-nav-red-theme {
                 background: linear-gradient(135deg, #710404 0%, #4a0202 100%) !important;
              }
              .mobile-nav-red-theme .main-menu__list > li > a,
              .mobile-nav-red-theme .mobile-nav__contact a,
              .mobile-nav-red-theme .mobile-nav__contact__icon i,
              .mobile-nav-red-theme .mobile-nav__close i,
              .mobile-nav-red-theme .theme-toggle span,
              .mobile-nav-red-theme .theme-toggle i {
                 color: #ffffff !important;
              }
              .mobile-nav-red-theme .social-links a {
                 background: rgba(255, 255, 255, 0.1) !important;
                 border-color: rgba(255, 255, 255, 0.2) !important;
              }
              .mobile-nav-red-theme .social-links a i {
                 color: #ffffff !important;
              }
              .mobile-nav-red-theme .logo-box img {
                 filter: brightness(0) invert(1);
              }
              .mobile-sub-menu {
                 padding-left: 20px;
                 border-left: 1px solid rgba(255, 255, 255, 0.1);
                 margin-left: 10px;
                 margin-top: 5px;
              }
              .mobile-sub-menu li {
                 margin-bottom: 5px !important;
              }
              .mobile-sub-menu li a {
                 font-size: 14px !important;
                 opacity: 0.8;
                 color: #ffffff !important;
              }
              .mobile-nav__wrapper .main-menu__list li a {
                 color: #ffffff !important;
              }
              .mobile-dropdown-toggler {
                 color: #ffffff !important;
                 opacity: 0.7;
              }
              .mobile-dropdown-toggler:hover {
                 opacity: 1;
              }
              .mobile-nav__wrapper .main-menu__list li.current > a,
              .mobile-nav__wrapper .main-menu__list li.current > div > a {
                 color: #c4a676 !important;
              }
            `}</style>
                    <span className="mobile-nav__close mobile-nav__toggler" onClick={() => setExpanded(false)}><i className="fa fa-times"></i></span>
                    <div className="logo-box">
                        <img src="/images/logo.png" alt="Briston Group Logo" width="200" height="85" />
                    </div>
                    <div className="mobile-nav__container">
                        <ul className="main-menu__list">
                            <li className={pathname === "/" ? "current" : ""}>
                                <Link href="/">Home</Link>
                            </li>
                            <li className={`dropdown ${pathname === "/residential" || pathname.startsWith("/residential/") ? "current" : ""}`}>
                                <div className="flex items-center justify-between">
                                    <Link href="/residential" onClick={() => setExpanded(false)}>Residential</Link>
                                    <button
                                        className={`mobile-dropdown-toggler md:hidden p-2 text-white/50 hover:text-white transition-transform duration-300 ${mobileDropdown ? "rotate-180" : ""}`}
                                        onClick={(e) => { e.preventDefault(); setMobileDropdown(!mobileDropdown); }}
                                    >
                                        <i className="fa fa-chevron-down"></i>
                                    </button>
                                </div>
                                <ul style={{ display: mobileDropdown ? 'block' : 'none' }} className="mobile-sub-menu">
                                    <li><Link href="/residential/briston-resident" onClick={() => setExpanded(false)}>Briston Residency</Link></li>
                                </ul>
                            </li>
                            <li className={pathname === "/commercial" ? "current" : ""}>
                                <Link href="/commercial">Commercial</Link>
                            </li>
                            <li className={pathname === "/retail" ? "current" : ""}>
                                <Link href="/retail">Retail</Link>
                            </li>
                            <li className={pathname === "/township" ? "current" : ""}>
                                <Link href="/township">Township</Link>
                            </li>
                            <li className={pathname === "/about-us" ? "current" : ""}>
                                <Link href="/about-us">About Us</Link>
                            </li>
                            {/* <li className={pathname === "/company-profile" ? "current" : ""}>
                        <Link href="/company-profile">Company Profile</Link>
                    </li> */}
                            <li className={pathname === "/contact-us" ? "current" : ""}>
                                <Link href="/contact-us">Contact Us</Link>
                            </li>
                        </ul>
                        <div className="theme-toggle mt-4 mb-4" onClick={toggleTheme} title="Toggle Dark/Light Mode">
                            <i className={isDark ? "fas fa-sun" : "fas fa-moon"}></i>
                            <span className="ms-2 text-sm font-semibold">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                        </div>
                    </div>
                    <ul className="mobile-nav__contact list-unstyled">
                        <li>
                            <span className="mobile-nav__contact__icon"><i className="fa fa-envelope"></i></span>
                            <a href="mailto:info@briston.co.in">info@briston.co.in</a>
                        </li>
                        <li>
                            <span className="mobile-nav__contact__icon"><i className="fa fa-phone-alt"></i></span>
                            <a href="tel:+919871354814">+91 9871354814</a>
                        </li>
                    </ul>
                    {/* <!-- <div className="social-links">
                <a href="https://facebook.com/"><i className="fab fa-facebook-f" aria-hidden="true"></i></a>
                <a href="https://x.com/"><i className="fab fa-twitter" aria-hidden="true"></i></a>
                <a href="https://linkedin.com/"><i className="fab fa-linkedin-in" aria-hidden="true"></i></a>
                <a href="https://google.com/"><i className="fab fa-google" aria-hidden="true"></i></a>
            </div> --> */}
                    <div className="social-links">
                        <a href="https://www.facebook.com/bristonworld" target="_blank"><i className="fab fa-facebook-f" aria-hidden="true"></i><span className="sr-only">Facebook</span></a>
                        <a href="https://www.youtube.com/@bristonworld" target="_blank"><i className="fab fa-youtube"></i> <span className="sr-only">Youtube</span></a>
                        <a href="https://www.instagram.com/bristonworld" target="_blank"><i className="fab fa-instagram" aria-hidden="true"></i><span className="sr-only">Instagram</span></a>
                        <a href="https://www.linkedin.com/company/bristonworld" target="_blank"><i className="fab fa-linkedin-in" aria-hidden="true"></i><span className="sr-only">Linkedin</span></a>
                    </div>
                </div>
            </div>

            <div className={`header-right-sidebar ${isOpen ? "isActive" : ""}`}>
                <div className="header-right-sidebar__overlay header-right-sidebar__toggler" onClick={() => setIsOpen(false)}></div>
                <div className="header-right-sidebar__content">
                    <span className="header-right-sidebar__close header-right-sidebar__toggler" onClick={() => setIsOpen(false)}><i className="fa fa-times"></i></span>
                    <div className="header-right-sidebar__logo-box">
                        <img src="/images/logo.png" alt="Briston Logo" width="200" height="85" />
                    </div>
                    <div className="header-right-sidebar__container">
                        <div className="header-right-sidebar__container__about">
                            <h3 className="header-right-sidebar__container__title">
                                About Briston
                            </h3>
                            <p className="header-right-sidebar__container__text">
                                Briston is a leading real estate development company in India, specializing in luxury residential projects. With a commitment to excellence and innovation, we create iconic living spaces that redefine urban living. Our portfolio includes prestigious developments like in India, offering world-class amenities and unparalleled lifestyle experiences.
                            </p>
                        </div>
                        <div className="header-right-sidebar__container__contact">
                            <h3 className="header-right-sidebar__container__title">Contact Us</h3>
                            <ul className="header-right-sidebar__container__list list-unstyled">
                                <li className="header-right-sidebar__container__list__item">
                                    <div className="header-right-sidebar__container__icon">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div className="header-right-sidebar__container__list__content">
                                        <span className="header-right-sidebar__container__list__title">send email</span>
                                        <a href="mailto:info@briston.co.in">info@briston.co.in</a>
                                    </div>
                                </li>
                                <li className="header-right-sidebar__container__list__item">
                                    <div className="header-right-sidebar__container__icon">
                                        <i className="icon-phone-call"></i>
                                    </div>
                                    <div className="header-right-sidebar__container__list__content">
                                        <span className="header-right-sidebar__container__list__title">Call agent</span>
                                        <a href="tel:+919871354814">+91 9871354814</a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

        </>
    );
}
