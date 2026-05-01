import 'bootstrap/dist/css/bootstrap.min.css';
import "animate.css/animate.min.css";
import "@/styles/globals.css";
import "@/styles/briston-icons/style.css";
import "@/styles/fontawesome/css/all.min.css";
import "@/styles/briston.css"
import "@/styles/profile.css"
import type { AppProps } from "next/app";
import { Figtree, Readex_Pro, Saira } from "next/font/google";
import { useEffect } from "react";
import TagManager from 'react-gtm-module';

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
});

const readexPro = Readex_Pro({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

const saira = Saira({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-saira",
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    TagManager.initialize({ gtmId: 'GTM-TBB5FT8F' });
  }, []);

  return (
    <main className={`${figtree.variable} ${readexPro.variable} ${saira.variable}`}>
      <Component {...pageProps} />
    </main>
  );
}

