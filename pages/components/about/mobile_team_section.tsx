import React,{useState,useEffect} from 'react';
export default function MobileTeamSection() {
    const founders = [
        {
            id: 1,
            name: "Amit Kumar Gehlot",
            image: "/images/amit-sir-small.jpg",
            title: "Founder & Chairman",
            bio: "Amit Kumar Gehlot, the visionary founder of Briston Group, has been instrumental in shaping the real estate landscape of India. With a passion for excellence and a commitment to quality, he has led the company to become a leader in luxury residential development. Under his guidance, Briston has delivered iconic projects that redefine urban living, setting new standards in design and innovation. His leadership is characterized by a customer-centric approach and a deep understanding of market trends."
        },
        {
            id: 2,
            name: "Akshay Kumar",
            image: "/images/akshay.jpg",
            title: "Co-Founder & Director",
            bio: "Akshay brings unparalleled expertise in operational strategy and project execution. His meticulous approach to luxury development ensures that every Briston project is a masterpiece of engineering and aesthetics. With a focus on sustainable growth and modern architectural practices, Akshay has been a driving force behind the group's reputation for timely delivery and uncompromising quality."
        },
        {
            id: 3,
            name: "Sachin Sharma",
            image: "/images/sachin.jpg",
            title: "Co-Founder & Chief Strategist",
            bio: "Sachin is a visionary strategist specializing in market expansion and brand elevation. His innovative marketing philosophies and commitment to customer excellence have positioned Briston as a premier name in the luxury real estate sector. Sachin's focus on building lasting relationships and identifying emerging growth corridors continues to propel the group towards new heights of success."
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
                                    <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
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
