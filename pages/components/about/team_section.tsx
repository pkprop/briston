
export default function TeamSection() {
    const founders = [
        {
            name: "Amit Kumar Gehlot",
            image: "/profile_images/Amit Sir.jpg.jpeg",
            title: "Founder",
            bio: "Amit Kumar Gehlot, the visionary Founder of Briston Group, has played a pivotal role in transforming the modern real estate landscape in India. With a strong commitment to quality, innovation, and customer satisfaction, he has successfully positioned Briston Group as a trusted name in luxury residential and commercial real estate development. Under his leadership, Briston India Private Limited has delivered premium real estate projects that combine modern architecture, sustainable development, and world-class amenities. His strategic vision and deep understanding of evolving market trends have helped the company create landmark developments that redefine contemporary urban living. Known for his customer-focused approach and dedication to excellence, Amit Kumar Gehlot continues to drive the growth of Briston Group by delivering high-quality, value-driven properties that meet the aspirations of modern homebuyers and investors."
        },
        {
            name: "Chahana Gehlot",
            image: "/profile_images/Chahana_Maam(S).JPG.jpeg",
            title: "Managing Director",
            bio: "A dynamic entrepreneur and visionary leader, Chahana Gehlot brings over 14 years of experience in the real estate industry. With expertise in sales, marketing, strategy, and operations, she has played a key role in building strong customer relationships and high-performing teams. As the Managing Director of Briston Builder Firm, she is committed to delivering quality developments, driving innovation, and ensuring customer satisfaction through transparency, trust, and excellence. Her leadership and deep understanding of market trends continue to contribute to the firm's growth and success."
        },
        {
            name: "Rahul Shokeen",
            image: "/profile_images/Rahul.jpeg",
            title: "Director",
            bio: "Rahul Shokeen is the Director of Briston India Private Limited, playing a pivotal role in driving the company's growth, vision, and success in the real estate industry. Known for his strategic leadership and commitment to excellence, he has contributed significantly to establishing Briston as a trusted name in residential and commercial real estate development. With extensive industry experience, Rahul Shokeen has successfully led projects that reflect innovation, modern architecture, and sustainable growth. His strong understanding of market trends, customer expectations, and investment opportunities enables the company to deliver premium, value-driven developments. Recognized for his customer-centric approach and professional integrity, Rahul believes in creating spaces that combine luxury, comfort, and functionality."
        },
        // {
        //     name: "Amreek Singh",
        //     image: "/profile_images/amreek.png",
        //     title: "Director",
        //     bio: "Amreek Singh is a Director at Briston India Private Limited, bringing extensive experience in construction management, land acquisition, and stakeholder relations. Known for his deep understanding of landowner values and real estate development, he plays a vital role in strengthening partnerships and ensuring quality-driven project execution. His practical expertise and commitment to transparency continue to contribute to the growth and credibility of Briston."
        // },
        {
            name: "Ruby Nisha",
            image: "/profile_images/Rubi Nisha.png",
            title: "Vice President - Sales & Distribution",
            bio: "Ruby Nisha is a dynamic sales leader known for her expertise in client relationship management, business growth, and strategic sales planning. As Vice President - Sales & Distribution at Briston, she plays a key role in driving revenue growth, expanding market reach, and delivering exceptional customer experiences through strong leadership and market insight. Her focus on high-touch service and distribution efficiency is a cornerstone of the group's market presence."
        },
        {
            name: "Manish Gombar",
            image: "/profile_images/Manish Gombar.png",
            title: "Director & Chief Business Officer",
            bio: "A seasoned business leader with a strong vision for growth and innovation, Manish Gombar plays a key role in driving Briston's business expansion and customer success. With deep market expertise and strategic leadership, he focuses on building strong partnerships, enhancing customer experiences, and creating new growth opportunities in the real estate sector. His dedication to organizational excellence and business intelligence ensures that Briston remains at the forefront of the luxury real estate market."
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
                                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            </div>
                            <div className="lg:w-2/3 flex flex-col">
                                <h6 className="text-[#c4a676] font-bold tracking-widest text-[10px] uppercase mb-2">{founder.title}</h6>
                                <h3 className="text-2xl font-serif text-gray-900 mb-4">{founder.name}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-6 lg:line-clamp-none text-justify">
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
