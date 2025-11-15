import Image from "next/image";
import React,{useState} from "react";
export default function ProfileSection() {
  const pages = [1, 2,3,4,5,6];
  const [flip,setFlip] = useState(0);
  const flipPlusPage = ()=>{ 
    if (flip < pages.length) {
       setFlip(prev => prev + 1);
    }
      console.log('page no is =>',flip);
  }
  const flipMinusPage = ()=>{
    if (flip > 0) {
      setFlip(prev => prev - 1);
    }
      console.log('page no is =>',flip);
  }
  return (
    <>
      <section className="profile mb-10">
         <div className="container">
             <div className="cover">
              <div className="book">
                <label className="book__page book__page--1" onClick={()=>{flipMinusPage()}}>
                  <img src="/images/profile/01(565x800).jpg" alt="" />
                </label>

                <label  className={ `book__page book__page--4 logo_watermark_r`} onClick={()=>{flipPlusPage()}}>
                  <div className="page__content ptx">
                      <h2 className="text-1">Last Page</h2>
                        
                        
                    {/* <div className="page__number">3</div> */}
                  </div>
                </label>

                <label className={`book__page book__page--2 ${flip>=1?'page_show':''}`} >
                  <div className="book__page-front logo_watermark">
                    <div className="page__content">
                      <div className="row page-pt-6">
                        <div className="col-lg-6 col-sm-12">
                            <Image src={'/images/profile/home_Image.png'} width={452} height={935} alt="home" />
                        </div>
                        <div className="col-lg-6 col-sm-12 pd-c">
                          <h1 className="page__content-title con-title">Contents</h1>
                          <table className="page__content-table">
                          <tbody>
                            <tr>
                              <td align="left">Contemplation</td>
                              <td align="right">4</td>
                            </tr>

                            <tr>
                              <td align="left">Observation</td>
                              <td align="right">5</td>
                            </tr>
                            <tr>
                            
                              <td align="left">The MBK Identity</td>
                              <td align="right">6</td>
                            </tr>
                            <tr>
                              
                              <td align="left">About us</td>
                              <td align="right">8</td>
                            </tr>
                            <tr>
                              <td align="left">Message from the Founders</td>
                              <td align="right">9</td>
                            </tr>

                            <tr>
                              <td align="left">Visionaries behind MBK</td>
                              <td align="right">11</td>
                            </tr>
                            <tr>
                              <td align="left">The Founders</td>
                              <td align="right">12</td>
                            </tr>
                            <tr>
                              <td align="left">Vision, Mission & Core Values</td>
                              <td align="right">16</td>
                            </tr>
                            <tr>
                              <td align="left">Business Verticals</td>
                              <td align="right">18</td>
                            </tr>
                            <tr>
                              <td align="left">The MBK Promise</td>
                              <td align="right">20</td>
                            </tr>
                            <tr>
                              <td align="left">Corporate Social Responsibility</td>
                              <td align="right">21</td>
                            </tr>
                            <tr>
                              <td align="left">Sustainability & Design Philosophy</td>
                              <td align="right">21</td>
                            </tr>
                          </tbody>
                      </table>
                        </div>

                      </div>
                      
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content">
                        <h2 className="text-1">Contemplation</h2>
                        <h4>
                          How do we measure success beyond numbers?
                          How does one transform success into significance?
                          Is the truest success found in living life your own way?
                        </h4>
                        <h2>or</h2>
                        <h4>
                          Would you choose to follow your heart and truly live?
                          Style your life — where every night feels celestial.
                        </h4>
                      {/* <div className="page__number">3</div> */}
                    </div>
                    <div className="bottom-img">
                      <img src={'/images/profile/mountain_l.png'} />
                    </div>
                  </div>
                </label>
                  
                <label className={`book__page book__page--5 ${flip>=2?'page_show':''}`} >
                  <div className="book__page-front logo_watermark_r">
                    <div className="page__content">
                      <h2 className="text-1">Observation</h2>
                        <h4>
                          Experience wellness and vitality amid nature’s
                          serenity, surrounded by luxury, accessibility,
                          and peace — your true sanctuary awaits.
                        </h4>
                        <h2>or</h2>
                        <h4>
                          Find a home that mirrors your individuality —
                          where every moment is a celebration of life.
                        </h4>
                        {/* <div className="page__number">4</div> */}
                    </div>
                    <div className="bottom-img">
                        <img src={'/images/profile/mountain_r.png'} />
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content ext-pd">
                      <div className="row">
                        <div className="col-lg-4">
                          <img  src="/images/profile/mahadev.png"/>
                          <span className="mbk-t">M</span>
                        </div>
                        <div className="col-lg-4">
                          <img  src="/images/profile/balaji.png"/>
                          <span className="mbk-t">B</span>
                        </div>
                        <div className="col-lg-4">
                          <img  src="/images/profile/khatushyam_ji.png"/>
                          <span className="mbk-t">K</span>
                        </div>
                      </div>
                      <div className="row">
                          <div className="col-lg-12 pt-2">
                              <h3 className="abt-hd">The Spirit and Symbolism Behind The MBK Identity</h3>
                              <p className="abt-txt"><b>Where Divine Inspiration Meets Timeless Design</b></p>
                              <p className="abt-txt">At MBK Luxury Real Estate Group, our identity is not just a mark - it is a philosophy, a divine
                                confluence of spirituality, vision, and purpose. The name MBK is derived from sacred
                                inspirations, symbolizing the eternal blessings and guiding forces that shape our journey in
                                the world of real estate. Every element of our emblem - from its sacred geometry to its colors
                                and symbols - has been thoughtfully chosen to reflect our ethos of growth, prosperity, and
                                excellence.
                              </p>
                              <p className="abt-txt">
                                  <b>Each letter of MBK draws its strength from revered deities, representing protection, prosperity, and progress:</b>
                              </p>
                          </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-12">
                            <div className="tdf">
                              <span>
                                <img src={'/images/profile/small_icon.png'} />
                                The Divine Foundation of MBK
                              </span>
                            </div>
                        </div>
                        <div className="col-lg-12">
                          <p className="abt-txt">
                            <b>M stands for Mahakaal Ji</b> - the eternal embodiment of Lord Shiva, symbolizing
                                transformation, resilience, and the power to build foundations that transcend time.
                                Mahakaal's energy inspires us to create spaces that are strong, enduring, and spiritually
                                grounded.
                          </p>
                            <p className="abt-txt"><b>B stands for Balaji</b> - invoking the divine blessings of Salasar Balaji, Mehndipur Balaji, and
                                Bageshwar Balaji. Balaji represents devotion, protection, and unwavering success —
                                virtues that guide our work ethic and define our relationship with clients and stakeholders.
                                </p>
                          <p className="abt-txt">
                            <b>K stands for Khatu Shyam Ji and Maa Kali</b> - embodiments of courage, victory, and divine
                            energy. They inspire us to overcome challenges with faith and fortitude while ensuring that
                            every MBK creation carries the essence of positivity, power, and purpose.

                          </p>
                        </div>
                        <p className="abt-txt pt-2">
                          Together, these divine forces form the spiritual cornerstone of MBK - guiding us as we design, develop, and deliver extraordinary real estate experiences.
                        </p>
                      </div>
                        {/* <div className="page__number">5</div> */}
                    </div>
                  </div>
                </label>

                <label className={`book__page book__page--6 ${flip>=3?'page_show':''}`} >
                  <div className="book__page-front logo_watermark_r">
                    <div className="page__content">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="tdf">
                              
                              <span>
                                <img src={'/images/profile/small_icon.png'} />
                                The Sacred Geometry of Prosperity
                              </span>
                            </div>
                        </div>                        
                      </div>
                      <div className="row pt-2">
                        <div className="col-lg-3">
                          <img src={'/images/profile/emblem.png'} />
                        </div>
                        <div className="col-lg-9 pl-0">
                          <p className="abt-txt-2">The hexagonal emblem at the heart of the MBK logo is inspired by the Shree Yantra
                              of Goddess Lakshmi, the universal symbol of abundance, harmony, and prosperity.
                              The six sides represent balance - between heaven and earth, material and spiritual,
                              creation and continuity. For MBK, this geometry reflects the very foundation of real
                              estate - structure, symmetry, and growth - all harmoniously aligned with divine
                              blessings.</p>
                        </div>
                      </div>
                      <div className="row pt-2">
                          <div className="col-lg-12">
                           <p className="abt-txt-2">
                            Within the emblem lies the Sun and Moon, drawn from the sacred flag of Shri Dwarkadhish Vishnu Ji,
                            symbolizing equilibrium and the eternal rhythm of creation. The Sun embodies vision, strength, and
                            expansion, while the Moon represents calm, grace, and intuition - together, they signify the perfect
                            balance we strive for in every development we create.
                            </p> 
                          </div>
                      </div>
                      <div className="row pt-2">
                          <div className="col-lg-12">
                            <div className="tdf">
                              <span>
                                <img src={'/images/profile/small_icon.png'} />
                                The Colors of Faith and Fortune
                              </span>
                            </div>
                        </div>
                        <div className="col-lg-12">
                          <p className="abt-txt-2">
                            The color palette of the MBK identity carries profound meaning rooted in both spirituality and global
luxury aesthetics. The Royal Blue reflects Lord Shani Dev's divine energy - a hue that stands for integrity,
depth, discipline, and trust. It represents our unwavering commitment to ethical excellence and stable
growth. The Gold gradient signifies the blessings of Lord Kuber, the divine custodian of wealth. It reflects
prosperity, opulence, and success - values synonymous with MBK's approach to luxury real estate.
Together, blue and gold form a perfect harmony - the union of faith and fortune, tradition and innovation,
design and destiny.

                          </p>
                        </div>
                      </div>
                      <div className="row pt-2">
                          <div className="col-lg-12">
                            <div className="tdf">
                              <span>
                                 <img src={'/images/profile/small_icon.png'} />
                                A Vision Rooted in Divinity, Driven by Excellence
                              </span>
                            </div>
                        </div>
                        <div className="col-lg-12">
                          <p className="abt-txt-2">
                              At MBK Luxury Real Estate Group, we believe that every structure is more than architecture - it is a
                              manifestation of vision, energy, and divine intent. Our projects span Residential, Commercial, and
                              Hospitality segments, each crafted to international standards of design and quality. Yet beyond luxury,
                              our foundation remains spiritual - guided by divine inspiration and dedicated to creating environments
                              that nurture prosperity, happiness, and holistic well-being. The MBK emblem serves as our eternal
                              reminder that real estate, when built with faith and integrity, becomes more than property - it becomes a
                              legacy of purpose and prosperity.

                          </p>
                        </div>
                      </div>

                      <div className="row pt-2">
                          <div className="col-lg-12">
                            <div className="tdf">
                              <span>
                                <img src={'/images/profile/small_icon.png'} />
                                MBK - The Divine Blueprint of Modern Real Estate
                              </span>
                            </div>
                        </div>
                        <div className="col-lg-12">
                          <p className="abt-txt-2">
                              In essence, the MBK identity stands at the intersection of spiritual wisdom and global sophistication. It
celebrates India's sacred heritage while embracing the precision, innovation, and design sensibilities of
the modern world. Every color, line, and symbol is a testament to our belief that success is not merely
constructed - it is consecrated. Under the blessings of Mahakaal, Balaji, Khatu Shyam Ji, Maa Kali, and
Mahalakshmi, and with the energy of the Sun, Moon, and Kuber, MBK Luxury Real Estate Group continues
to redefine the meaning of growth - one divine creation at a time.


                          </p>
                        </div>
                      </div>
                      <div className="d-flex pt-2 abt-footer">
                        <div className=" fc">
                          <img src="/images/profile/small_icon_2.png" alt="mbk" />
                          <h6>Guided by blessings.</h6>
                        </div>
                        <div className=" fc">
                          <img src="/images/profile/small_icon_2.png" alt="mbk" />
                          <h6>Built with belief.</h6>
                        </div>
                        <div className=" fc">
                          <img src="/images/profile/small_icon_2.png" alt="mbk" />
                          <h6>Dedicated to excellence.</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content">
                      <div className="row">
                        <div className="col-lg-12 mt-4">
                          <Image className="m-a" src={'/images/profile/MBK_Table.png'} width={400} height={400} alt="" />
                        </div>
                        <div className="col-lg-12 p-0-2">
                          <h3 className="page-heading txt-th">About MBK Luxury Real Estate Group</h3>
                          <p className="abt-txt">
                            Founded in 2025, MBK Luxury Real Estate Group represents the new era of Indian real estate
                              excellence where divine inspiration meets global development standards. Established by
                              three visionary leaders - Amit Kumar Gehlot, Sachin Sharma, and Akshay Khatana - MBK was
                              born with a mission to redefine luxury living through trust, innovation, and timeless design.
                              Blessed by Mahakaal Ji, Balaji, Khatu Shyam Ji, and Maa Kali & Shri Vishnu Dwarkadhish Ji.
                              MBK merges spirituality with sophistication, creating developments that embody prosperity,
                              faith, and lasting value. At the heart of MBK is a culture shaped by faith, legacy, integrity, and
                              innovation. These aren’t just words to us — they are principles that influence every decision
                              we make, every partnership we build, and every detail we execute. We build with conscience,
                              lead with clarity, and aspire to leave behind not just a portfolio of projects, but a legacy of
                              excellence. From boutique residences to landmark developments, our work is rooted in
                              creating timeless value. We approach every project with a blend of artistic vision,
                              architectural precision, and a deep understanding of what modern lifestyles demand.
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>
                </label>

                <label className={`book__page book__page--7 ${flip>=4?'page_show':''}`} >
                  <div className="book__page-front logo_watermark_r">
                    <div className="page__content">
                     <div className="row">
                        <div className="col-lg-12 mt-4">
                          <Image className="m-a" src={'/images/profile/signature.png'} width={400} height={400} alt="" />
                        </div>
                        <div className="col-lg-12 p-0-2">
                          <h3 className="page-heading txt-th">Message from the Founders</h3>
                          <p className="abt-txt">
                            At MBK, we don’t just build projects — we build possibilities, emotions, and experiences that
                            last a lifetime. Real estate, for us, transcends the conventional notion of concrete and glass.
                            It’s a sacred responsibility — to shape environments where people thrive, families grow, and
                            communities come alive. Every project is a manifestation of our belief that true luxury lies not
                            just in aesthetics, but in the harmony between purpose and progress. With more than four
                            decades of combined experience in the real estate and development space, MBK is driven by
                            a clear mission: to redefine Indian luxury real estate by setting new standards in quality,
                            transparency, and visionary design. We believe that every square foot we develop must carry
                            meaning — grounded in trust, elevated by innovation, and guided by integrity. As we look to
                            the future, we remain committed to shaping communities that reflect the aspirations of a new
                            India — sophisticated, sustainable, and soulfully designed. Because at MBK, we don’t just
                            create spaces to live in. We will create places to belong. Our commitment is to deliver not just
                            homes, but elevated living experiences — spaces that inspire, nurture, and endure.
                          </p>
                        </div>
                      </div>
                        
                    </div>
                  </div>
                  <div className="book__page-back watermark_v_l">
                    <div className="page__content">
                        <h2 className="text-1">Page 9</h2>
                    </div>
                  </div>
                </label>

                <label className={`book__page book__page--8 ${flip>=5?'page_show':''}`} >
                  <div className="book__page-front watermark_v_r">
                    <div className="page__content df-c">
                      <div className="row">
                        <div className="col-lg-12 z-9">
                            <h2 className="page-heading-h2">“Visionaries behind MBK”</h2>
                            <div className="txt-box">
                                <p>
                                  <b>MBK Luxury Real Estate Group</b> is founded
                                  by <b>Amit Kumar Gehlot, Sachin Sharma, and
                                  Akshay Khatana</b> — three visionaries with a
                                  combined experience of more than 45 years
                                  across financial services, real estate,
                                  technology, land development construction
                                  and Project Management. Their leadership
                                  unites strategy, experience, and faith, driving
                                  MBK’s mission to create luxury spaces that
                                  reflect prosperity, purpose, and perfection.
                                </p>
                            </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content brd-l">
                        <div className="row">
                          <div className="col-lg-5 z-9">
                              <Image className="img-b" src={'/images/profile/amit-sir.jpg'} width={350} height={900} alt="Amit Kumar Gehlot" />
                          </div>
                          <div className="col-lg-7 pr">
                              <div className="name-h">
                                <span className="name">Amit Kumar Gehlot</span>
                                <span className="title">Chairman</span>
                              </div>
                              <p className="abt-txt nt ft-12">
                                Mr. Amit Kumar Gehlot is widely recognized as one of
                                the most influential and forward-thinking leaders in
                                India’s real estate landscape — a visionary whose
                                depth of understanding and instinct for market
                                dynamics set him apart from almost anyone in the
                                industry worldwide. With an illustrious career
                                spanning over 22 years, he has built a formidable
                                reputation rooted in integrity, innovation, and impact.
                                His unmatched foresight and entrepreneurial spirit
                                have guided landmark ventures in luxury real estate,
                                sales leadership, and technology-driven property
                                solutions. As the Founder of MBK Luxury Real Estate
                                Group, he continues to redefine how people live,
                                invest, and experience real estate — blending divine
                                inspiration with world-class professionalism. A
                                respected name across the industry, Mr. Gehlot is
                                known for his unwavering commitment, unmatched
                                credibility, and exceptional goodwill. His deep belief in
                                customer satisfaction and his promise-keeping
                                philosophy have earned him enduring relationships
                                with developers, investors, and clients across 
                              </p>
                          </div>
                          <div className="col-lg-12">
                            <p  className="abt-txt exp ft-12">
                              India
                                and abroad. He is known as a man of his word —
                                admired for delivering beyond expectations
                                and for building trust through performance, consistency, and
                                personal involvement. Over the last 15 years, he has
                                trained, mentored, and inspired more than 5,000
                                professionals, shaping the careers of some of the most successful sales and
                                marketing leaders in Indian real estate. His mentorship style combines discipline with
                                empowerment, nurturing professionals who lead with purpose and passion. His
                                outstanding contributions have been recognized with multiple national honors,
                                including the Times 40 Under 40, Realty+ 40 Under 40, and the Times Excellence
                                Award. These accolades reflect his leadership, innovation, and enduring influence in
                                shaping India’s evolving real estate ecosystem. For Mr. Gehlot, real estate is not
                                merely a business — it is a legacy built on trust, transparency, and transformation.
                                Guided by faith and driven by purpose, he continues to lead MBK Luxury Real Estate
                                Group with humility, vision, and clarity, ensuring that every project reflects the
                                company’s core values of divinity, excellence, and enduring value. Under his
                                leadership, MBK stands as a symbol of what is possible when integrity meets
                                innovation and when vision is guided by purpose — a legacy that continues to inspire
                                the next generation of Indian real estate.

                            </p>
                          </div>
                        </div>
                    </div>
                  </div>
                </label>

                <label className={`book__page book__page--9 ${flip>=6?'page_show':''}`} >
                  <div className="book__page-front logo_watermark_r">
                    <div className="page__content df-c">
                      <div className="row">
                        <div className="col-lg-12 z-9">
                           <h2 className="text-1">Page 12</h2>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content">
                        <h2 className="text-1">Page 13</h2>
                    </div>
                  </div>
                </label>

                <label className={`book__page book__page--10 ${flip>=7?'page_show':''}`} >
                  <div className="book__page-front logo_watermark_r">
                    <div className="page__content df-c">
                      <div className="row">
                        <div className="col-lg-12 z-9">
                           <h2 className="text-1">Page 14</h2>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="book__page-back logo_watermark_l">
                    <div className="page__content">
                        <h2 className="text-1">Page 15</h2>
                    </div>
                  </div>
                </label>


                
               


              </div>
            </div>
         </div>
      </section>
    </>
  );
}