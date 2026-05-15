import React from "react";
import Head from "next/head";
import Link from "next/link";

export default function VirtualTour() {
    return (
        <div className="relative w-screen h-screen overflow-hidden bg-black">
            <Head>
                <title>360° Virtual Tour | Briston Residency</title>
                <meta name="description" content="Experience Briston Residency in immersive 360° Virtual Reality." />
            </Head>

            {/* Top Bar - Back Button Only */}
            <div className="absolute top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-start items-center bg-gradient-to-b from-black/80 to-transparent">
                <Link href="/residential/briston-resident" className="group flex items-center gap-3 text-white">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <i className="fas fa-arrow-left"></i>
                    </div>
                    <span className="hidden md:block uppercase tracking-widest text-[10px] font-bold">Back to Page</span>
                </Link>
            </div>

            {/* Full Screen VR Content */}
            <div className="w-full h-full">
                <iframe
                    src="https://www.asrdigi.com/briston/"
                    className="w-full h-full border-none"
                    allowFullScreen
                    title="Briston Residency 360 Virtual Tour"
                ></iframe>
            </div>

            {/* Bottom Left Tag */}
            <div className="absolute bottom-10 left-6 md:left-10 z-50 pointer-events-none">
                <div className="bg-black/60 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 flex items-center gap-4 shadow-2xl">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-white text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold">Immersive Live Experience</span>
                </div>
            </div>
        </div>
    );
}
