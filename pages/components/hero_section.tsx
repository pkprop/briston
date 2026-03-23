
import Image from "next/image";
import { useState } from "react";
export default function HeroSection() {
    // const [imgSrc, setImgSrc] = useState('https://res.cloudinary.com/dudmhx45w/image/upload/v1757941326/15_qxfrm2.jpg');
   
    const [imgSrc, setImgSrc] = useState(' https://res.cloudinary.com/dudmhx45w/image/upload/v1765868761/home_banner_ouvpxj.webp');
    // const [imgSrc, setImgSrc] = useState('/images/bnanner01.jpg');
  return (
    <>
        
       <section id="home" className=" bg-dark">
            <div className="home-image">
                <div className="home-slider relative w-full h-[300px]" >
                <Image 
                    src={imgSrc}
                    alt="Briston world" 
                    fill 
                    priority
                    fetchPriority="high"
                    className="object-cover"
                    onError={() => setImgSrc('/images/home_banner.webp')}
                />
                </div>
                <div className="container home-image-content">
                    <div className="main-slider-three__content">
                        <h1 className="main-slider-three__title">Elegant Homes Equipped <br /> with Smart Technology</h1>
                        <p className="main-slider-three__text">
                            Discover the future of living with our smart homes, designed to enhance your lifestyle with cutting-edge technology and unparalleled comfort.
                        </p>
                    </div>
                </div>  
            </div>
        </section>
    </>
  );
}