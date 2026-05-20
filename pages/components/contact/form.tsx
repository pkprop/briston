"use client";
import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="contact-page contact-four section-space">
        <div className="container">
          <div className="contact-four__inner">
            <div className="row gutter-y-30">
              <div className="col-lg-5">
                <div className="sec-title text-start mb-4">
                  <h6 className="sec-title__tagline text-[#710404]">Contact Details</h6>
                  <h3 className="sec-title__title" style={{ fontSize: "24px" }}>
                    Get In Touch
                  </h3>
                </div>
                <div className="row g-4">
                  {/* Card 1: Corporate Office - Full Width */}
                  <div className="col-12">
                    <div className="contact-card bg-[#f4f5f7] p-4 rounded-3xl d-flex align-items-start shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                      <div
                        className="icon-box"
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          backgroundColor: "#710404",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          flexShrink: 0,
                        }}
                      >
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="content ms-3">
                        <h4
                          className="text-lg font-bold mb-1"
                          style={{ fontSize: "18px" }}
                        >
                          Corporate Office
                        </h4>
                        <p className="text-gray-600 text-sm mb-0">
                          Briston Group
                          <br />
                          New Delhi, India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Email Address - Half Width */}
                  <div className="col-md-6 col-12">
                    <div className="contact-card bg-[#f4f5f7] p-4 rounded-3xl d-flex align-items-start shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 h-100">
                      <div
                        className="icon-box"
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          backgroundColor: "#710404",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          flexShrink: 0,
                        }}
                      >
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div className="content ms-3">
                        <h4
                          className="text-lg font-bold mb-1"
                          style={{ fontSize: "18px" }}
                        >
                          Email Address
                        </h4>
                        <a
                          href="mailto:info@briston.co.in"
                          className="text-gray-600 text-sm break-all"
                        >
                          info@briston.co.in
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Phone Number - Half Width */}
                  <div className="col-md-6 col-12">
                    <div className="contact-card bg-[#f4f5f7] p-4 rounded-3xl d-flex align-items-start shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 h-100">
                      <div
                        className="icon-box"
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          backgroundColor: "#710404",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          flexShrink: 0,
                        }}
                      >
                        <i className="fas fa-phone-alt"></i>
                      </div>
                      <div className="content ms-3">
                        <h4
                          className="text-lg font-bold mb-1"
                          style={{ fontSize: "18px" }}
                        >
                          Phone Number
                        </h4>
                        <a href="tel:+919871354814" className="text-gray-600 text-sm">
                          +91 9871354814
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="contact-four__form">
                  <div className="sec-title text-start">
                    <div className="sec-title__top justify-content-start">
                      <span className="line-left"></span>
                      <h6 className="sec-title__tagline bw-split-in-right">CONTACT</h6>
                      <span className=""></span>
                    </div>
                    <h3 className="sec-title__title bw-split-in-left">
                      Request A Free Quote Get <br /> This Contact Us.
                    </h3>
                  </div>
                  <form className="form-one" onSubmit={handleSubmit}>
                    <div className="form-one__group">
                      <div className="form-one__control">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name *"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-one__control">
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Your Phone *"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-one__control">
                        <input
                          type="email"
                          name="email"
                          placeholder="Your Email *"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-one__control">
                        <input
                          type="text"
                          name="subject"
                          placeholder="Your Subjects *"
                          value={formData.subject}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-one__control form-one__control--full">
                        <textarea
                          name="message"
                          cols={30}
                          rows={10}
                          placeholder="Your Comments *"
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                      <div className="form-one__control form-one__control--full">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="zoomvilla-btn"
                        >
                          {isSubmitting ? "SENDING..." : "SEND REQUEST"}{" "}
                          <i className="icon-angle-small-right"></i>
                        </button>
                      </div>
                    </div>
                    {status === "success" && (
                      <p className="text-green-600 mt-3 font-bold">
                        Thank you! Your message has been sent successfully.
                      </p>
                    )}
                    {status === "error" && (
                      <p className="text-red-600 mt-3 font-bold">
                        Something went wrong. Please try again.
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-four__bottom">
            <div className="contact-four__call">
              <div className="contact-four__call__icon">
                <i className="icon-phone-call"></i>
              </div>
              <h4 className="contact-four__call__text">
                Make An Appointment <br />
                Now <a href="tel:+919871354814">(+91) 9871354814</a>
              </h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}