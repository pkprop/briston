import { useEffect } from "react";
import Head from "next/head";

import Header from "./components/header";
import Footer from "./components/footer";
import HeroSection from "./components/hero_section";
import Services from "./components/services";
import VideoSection from "./components/video_section";
import AboutSection from "./components/about_section";
import MainSlider from "./components/main_slider";
import AdvantageSection from "./components/advantage_section";
import Testimonials from "./components/testimonials";
import BestProject from "./components/best_project_section";

export default function Home() {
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
        <meta name="color-scheme" content="light" />
        <title>Briston | Premium Real Estate Developers for Luxury Projects in India</title>
        <meta name="description" content="Briston delivers luxury residential, commercial, retail and township projects with premium design, quality construction and exceptional value." />
        <meta name="keywords" content="Briston, real estate developer India, luxury projects India, residential projects, commercial projects, retail developments, township projects, premium real estate" />
      </Head>

    <div className="page-wrapper">
      <Header />
      <HeroSection />
      <Services />
      <VideoSection />
      <AboutSection />
      <MainSlider />
      <AdvantageSection />
      <Testimonials />
      <BestProject />
      <Footer />
    </div>
     
    </>
  );
}
