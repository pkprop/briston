
export default function TeamSection() {
    const founders = [
        {
            name: "Amit Kumar Gehlot",
            image: "/images/amit-sir.jpg",
            title: "Founder & Chairman",
            bio: "Amit Kumar Gehlot, the visionary founder of Briston Group, has been instrumental in shaping the real estate landscape of India. With a passion for excellence and a commitment to quality, he has led the company to become a leader in luxury residential development. Under his guidance, Briston has delivered iconic projects that redefine urban living, setting new standards in design and innovation. His leadership is characterized by a customer-centric approach and a deep understanding of market trends."
        },
        {
            name: "Akshay Kumar",
            image: "/images/akshay.jpg",
            title: "Co-Founder & Director",
            bio: "Akshay brings unparalleled expertise in operational strategy and project execution. His meticulous approach to luxury development ensures that every Briston project is a masterpiece of engineering and aesthetics. With a focus on sustainable growth and modern architectural practices, Akshay has been a driving force behind the group's reputation for timely delivery and uncompromising quality."
        },
        {
            name: "Sachin Sharma",
            image: "/images/sachin.jpg",
            title: "Co-Founder & Chief Strategist",
            bio: "Sachin is a visionary strategist specializing in market expansion and brand elevation. His innovative marketing philosophies and commitment to customer excellence have positioned Briston as a premier name in the luxury real estate sector. Sachin's focus on building lasting relationships and identifying emerging growth corridors continues to propel the group towards new heights of success."
        }
    ];

    return (
        <section className="team-one section-space bg-gray">
            <div className="container">
                <div className="sec-title text-center">
                    <div className="sec-title__top justify-content-center">
                        <span className="line-left"></span>
                        <h6 className="sec-title__tagline bw-split-in-right">Leadership</h6>
                        <span className="line-right"></span>
                    </div>
                    <h3 className="sec-title__title bw-split-in-left">
                        Our Visionary Founders
                    </h3>
                    <p className="max-w-2xl mx-auto mt-4 text-gray-600">
                        Meet the minds behind Briston's legacy of excellence and innovation in luxury real estate.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {founders.map((founder, index) => (
                        <div key={index} className="flex flex-col lg:flex-row gap-8 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 group">
                            <div className="lg:w-1/3 shrink-0">
                                <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                                    <img 
                                        src={founder.image} 
                                        alt={founder.name} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                </div>
                            </div>
                            <div className="lg:w-2/3 flex flex-col justify-center">
                                <h6 className="text-[#c4a676] font-bold tracking-widest text-[10px] uppercase mb-2">{founder.title}</h6>
                                <h3 className="text-2xl font-serif text-gray-900 mb-4">{founder.name}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-6 lg:line-clamp-none">
                                    {founder.bio}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
