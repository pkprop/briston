import React,{useState,useEffect} from 'react';
export default function MobileTeamSection() {
    const founders = [
        {
            id: 1,
            name: "Amit Kumar Gehlot",
            image: "/profile_images/Amit Sir.jpg.jpeg",
            title: "Founder",
            bio: "Amit Kumar Gehlot, the visionary Founder of Briston Group, has played a pivotal role in transforming the modern real estate landscape in India. With a strong commitment to quality, innovation, and customer satisfaction, he has successfully positioned Briston Group as a trusted name in luxury residential and commercial real estate development. Under his leadership, Briston India Private Limited has delivered premium real estate projects that combine modern architecture, sustainable development, and world-class amenities. His strategic vision and deep understanding of evolving market trends have helped the company create landmark developments that redefine contemporary urban living. Known for his customer-focused approach and dedication to excellence, Amit Kumar Gehlot continues to drive the growth of Briston Group by delivering high-quality, value-driven properties that meet the aspirations of modern homebuyers and investors."
        },
        {
            id: 2,
            name: "Chahana Gehlot",
            image: "/profile_images/Chahana_Maam(S).JPG.jpeg",
            title: "Managing Director",
            bio: "A dynamic entrepreneur and visionary leader, Chahana Gehlot brings over 14 years of experience in the real estate industry. With expertise in sales, marketing, strategy, and operations, she has played a key role in building strong customer relationships and high-performing teams. As the Managing Director of Briston Builder Firm, she is committed to delivering quality developments, driving innovation, and ensuring customer satisfaction through transparency, trust, and excellence. Her leadership and deep understanding of market trends continue to contribute to the firm's growth and success."
        },
        {
            id: 3,
            name: "Rahul Shokeen",
            image: "/profile_images/Rahul.jpeg",
            title: "Director",
            bio: "Rahul Shokeen is the Director of Briston India Private Limited, playing a pivotal role in driving the company's growth, vision, and success in the real estate industry. Known for his strategic leadership and commitment to excellence, he has contributed significantly to establishing Briston as a trusted name in residential and commercial real estate development. With extensive industry experience, Rahul Shokeen has successfully led projects that reflect innovation, modern architecture, and sustainable growth. His strong understanding of market trends, customer expectations, and investment opportunities enables the company to deliver premium, value-driven developments. Recognized for his customer-centric approach and professional integrity, Rahul believes in creating spaces that combine luxury, comfort, and functionality."
        },
        {
            id: 4,
            name: "Manish Gombar",
            image: "/profile_images/Manish Gombar.png",
            title: "Director & Chief Business Officer",
            bio: "A seasoned business leader with a strong vision for growth and innovation, Manish Gombar plays a key role in driving Briston's business expansion and customer success. With deep market expertise and strategic leadership, he focuses on building strong partnerships, enhancing customer experiences, and creating new growth opportunities in the real estate sector. His dedication to organizational excellence and business intelligence ensures that Briston remains at the forefront of the luxury real estate market."
        },
        {
            id: 5,
            name: "Ruby Nisha",
            image: "/profile_images/Rubi Nisha.png",
            title: "Vice President - Sales & Distribution",
            bio: "Ruby Nisha is a dynamic sales leader known for her expertise in client relationship management, business growth, and strategic sales planning. As Vice President - Sales & Distribution at Briston, she plays a key role in driving revenue growth, expanding market reach, and delivering exceptional customer experiences through strong leadership and market insight. Her focus on high-touch service and distribution efficiency is a cornerstone of the group's market presence."
        },
        {
            id: 8,
            name: "Amreek Singh",
            image: "/profile_images/amreek.png",
            title: "Director",
            bio: "Amreek Singh is a Director at Briston India Private Limited, bringing extensive experience in construction management, land acquisition, and stakeholder relations. Known for his deep understanding of landowner values and real estate development, he plays a vital role in strengthening partnerships and ensuring quality-driven project execution. His practical expertise and commitment to transparency continue to contribute to the growth and credibility of Briston."
        }
    ];

    const [activeId, setActiveId] = useState(1);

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
                </div>

                <div className="space-y-6">
                    {founders.map((founder) => (
                        <div key={founder.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                            <div 
                                className="p-6 flex items-center gap-4"
                                onClick={() => setActiveId(activeId === founder.id ? 0 : founder.id)}
                            >
                                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-[#c4a676]/20">
                                    <img src={founder.image} alt={founder.name} className="w-full h-full object-cover object-top" />
                                </div>
                                <div className="flex-1">
                                    <h6 className="text-[#c4a676] font-bold tracking-widest text-[8px] uppercase">{founder.title}</h6>
                                    <h3 className="text-xl font-serif text-gray-900">{founder.name}</h3>
                                </div>
                                <div className={`transition-transform duration-300 ${activeId === founder.id ? 'rotate-180' : ''}`}>
                                    <i className="fas fa-chevron-down text-gray-400"></i>
                                </div>
                            </div>
                            
                            <div 
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${activeId === founder.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-6 pb-6 pt-0 border-t border-gray-50 mt-2">
                                    <p className="text-gray-600 text-sm leading-relaxed pt-4">
                                        {founder.bio}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
