import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";
import { Link } from "react-router-dom";

import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });

    setErrors({});
  };

  return (
    <>
      {/* CONTACT HERO - REDESIGNED EDITORIAL STYLE */}
      <section className="page-hero contact-hero editorial-about editorial-contact">
  <div className="container editorial-about-container">
    <div className="contact-hero-dark-canvas">

      {/* LEFT: Heading, Description & Contact Info */}
      <div className="contact-hero-left">
        <div className="editorial-title-wrapper">
          <h1 className="editorial-title contact-dark-title">
            <span className="line-1">Contact</span>
            <span className="line-2">
              Us<span className="text-orange">.</span>
            </span>
          </h1>
        </div>

        <div className="contact-hero-copy">
          <h2 className="editorial-subtitle contact-dark-subtitle">
            Have a project in mind? <br />
            Let's create something{" "}
            <span className="text-orange">extraordinary together.</span>
          </h2>

          <div className="editorial-body contact-dark-body">
            <p>
              <strong>Builder Exhibitions</strong> transforms spaces into meaningful brand
              experiences through creativity, innovation, and thoughtful design. Whether you
              have a question or a project to discuss, our team is ready to connect.
            </p>

            <p>
              We'd love to hear from you and help bring your exhibition vision to life.
            </p>
          </div>
        </div>

        {/* Bottom row: Contact quick links + breadcrumb */}
        <div className="contact-hero-bottom-row">
          <div className="contact-quick-links">
            <div className="contact-quick-text">
              <span>or contact us to</span>
              <a href="mailto:info@builderexhibitions.in">
                info@builderexhibitions.in
              </a>
            </div>

            <div className="contact-social-pills">
              <a href="mailto:info@builderexhibitions.in" aria-label="Email">
                <Mail size={16} />
              </a>
              <a href="tel:+910000000000" aria-label="Phone">
                <Phone size={16} />
              </a>
              <a href="#" aria-label="Location">
                <MapPin size={16} />
              </a>
            </div>
          </div>

          <div className="contact-breadcrumb-row">
            <div className="breadcrumb contact-dark-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Contact Us</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: 3D Interactive Image (instead of form) */}
      <div
        className="contact-hero-image-3d"
        onMouseMove={(e) => {
          const el = e.currentTarget;
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const cx = rect.width / 2;
          const cy = rect.height / 2;

          const rotateY = ((x - cx) / cx) * 10;
          const rotateX = ((cy - y) / cy) * 10;

          el.style.setProperty("--tilt-x", `${rotateX}deg`);
          el.style.setProperty("--tilt-y", `${rotateY}deg`);
          el.style.setProperty("--glare-x", `${(x / rect.width) * 100}%`);
          el.style.setProperty("--glare-y", `${(y / rect.height) * 100}%`);
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.setProperty("--tilt-x", "0deg");
          el.style.setProperty("--tilt-y", "0deg");
        }}
      >
        <div className="contact-hero-inner-3d">
          {/* Decorative back plates */}
          <div className="contact-hero-plate plate-orange" />
          <div className="contact-hero-plate plate-cream" />

          {/* Main Image Frame */}
          <div className="contact-hero-frame">
            <img
              src="/images/hero-gallery6.jpg"
              alt="Builder Exhibitions Contact"
              loading="lazy"
            />
            <div className="contact-hero-sheen" />
            <div className="contact-hero-glare" />
          </div>

          {/* Floating status pill like the reference */}
          <div className="contact-floating-pill">
            <span className="status-dot"></span>
            <span>Let's build your next booth</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* CONTACT CONTENT */}
      <section className="section contact-section">
        <div className="container">

          <div className="contact-heading editorial-left-heading">
            

            <h2>
              Let's Start a <span className="text-orange">Conversation.</span>
            </h2>

            <p>
              Whether you have a question or a project to discuss,
              our team is ready to connect.
            </p>
          </div>


          <div className="contact-grid">

            {/* CONTACT INFORMATION */}
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3>Contact Information</h3>

              <p className="contact-info-description">
                Reach out to us through any of the following channels.
              </p>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin />
                </div>

                <div>
                  <h4>Our Location</h4>
                  <p>India</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Phone />
                </div>

                <div>
                  <h4>Phone Number</h4>
                  <a href="tel:+910000000000">
                    Update company phone number
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Mail />
                </div>

                <div>
                  <h4>Email Address</h4>
                  <a href="mailto:info@builderexhibitions.in">
                    info@builderexhibitions.in
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Clock />
                </div>

                <div>
                  <h4>Working Hours</h4>
                  <p>Monday – Saturday</p>
                </div>
              </div>

              <div className="contact-dark-note">
                <h4>Let's Build Something Great.</h4>
                <p>
                  Tell us about your ideas and we'll help bring
                  your exhibition vision to life.
                </p>
              </div>

            </motion.div>


            {/* CONTACT FORM */}
            <motion.div
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3>Send Us a Message</h3>

              <p>
                Fill in the details below and we'll be happy to connect.
              </p>

              {submitted && (
                <div className="success-message">
                  <CheckCircle2 size={20} />
                  Your form has been validated successfully.
                  This demo does not send your enquiry.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                    />

                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                    {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </div>
                </div>


                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />

                    {errors.phone && (
                      <span className="field-error">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>

                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="Enter subject"
                      value={formData.subject}
                      onChange={handleChange}
                    />

                    {errors.subject && (
                      <span className="field-error">{errors.subject}</span>
                    )}
                  </div>
                </div>


                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                  {errors.message && (
                    <span className="field-error">{errors.message}</span>
                  )}
                </div>


                <button type="submit" className="btn-primary form-submit">
                  Send Message <Send size={17} />
                </button>

              </form>
            </motion.div>

          </div>

        </div>
      </section>


      {/* LIVE GOOGLE MAP - REDESIGNED TO MATCH CONTAINER & EDITORIAL STYLE */}
      <section className="contact-map-section">
        <div className="container">
          <div className="contact-map-heading">
         
            <h2>
              Visit Our <span className="text-orange">Office.</span>
            </h2>
            <p>
              Star GBR PRK Enclave, Dharam Karan Road,
              Ameerpet, Hyderabad, Telangana - 500016.
            </p>
          </div>

          <div className="contact-map">
            <iframe
              title="Builder Exhibitions Office Location"
              src="https://www.google.com/maps?q=Star+GBR+PRK+Enclave,+Dharam+Karan+Road,+Ameerpet,+Hyderabad,+Telangana+500016&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Star+GBR+PRK+Enclave%2C+Ameerpet%2C+Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary map-directions-btn"
          >
            Get Directions <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}

export default Contact;