
export default function VideoSection() {
  return (
    <>
        <section className="mt-50">
        <div className="main-slider-three__item">
                <video className="w-100 home-video"  muted loop autoPlay controls={false} playsInline>
                    <source src="https://res.cloudinary.com/dudmhx45w/video/upload/v1756981052/Briston-video-7_woiomp.mp4" type="video/mp4" />
                    <source src="images/Briston-video-7.mp4" type="video/mp4" />
                </video> 
                <div className="container">
                    <div className="main-slider-content-1">
                        <h2 className="main-slider-three__title-1 text-white">Contemporary Farm House Spaces with <br/> High-End Home Features</h2>
                        <p className="main-slider-three__text-1 text-white">
                            Discover the epitome of modern living with our luxurious residences,  <br/>designed to offer unparalleled comfort and style in every corner.
                        </p>
                    </div>
                </div>
            </div>
    </section>

    
    </>
  );
}