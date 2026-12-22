
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import SectionTitle from "../components/SectionTitle";
import IndustryCard from "../components/IndustryCard";
import ProjectCard from "../components/ProjectCard";

import { industries } from "../data/industries";
import { projects } from "../data/projects";

import "../styles/home.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
};

function Home() {
    const projectsSlider = useRef(null);

    const scrollProjects = (direction) => {
    const slider = projectsSlider.current;
    if (!slider) return;

    const card = slider.querySelector(".project-slide");
    if (!card) return;

    const gap = 24;
    const amount = card.offsetWidth + gap;

    slider.scrollBy({
        left: direction === "right" ? amount : -amount,
        behavior: "smooth",
    });
    };

    // Automatic sliding
    useEffect(() => {
    const interval = setInterval(() => {
        const slider = projectsSlider.current;
        if (!slider) return;

        const card = slider.querySelector(".project-slide");
        if (!card) return;

        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({
            left: 0,
            behavior: "smooth",
        });
        } else {
        scrollProjects("right");
        }
    }, 3000);

    return () => clearInterval(interval);
    }, []);
  return (
    <>
      {/* HERO SECTION */}

     <section className="hero hero-editorial">
        <div className="container">
            <motion.div
            className="hero-canvas"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
            {/* Background / Subject Image Layer */}
            <div className="hero-canvas-media">
                <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600"
                alt="Modern exhibition and commercial space"
                />
                <div className="hero-canvas-gradient" />
            </div>

            {/* Top Bar Label */}
            <div className="hero-top-row">
                <span className="hero-mini-label">
                EXHIBITION DESIGN & CONSTRUCTION
                </span>
            </div>

            {/* Middle Main Grid: Left Title + Right Statement */}
            <div className="hero-middle-row">
                <motion.div
                className="hero-left-block"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                >
                <span className="hero-greeting">Welcome to, Builder Exhibitions.</span>

                <h1 className="hero-display-title">
                    Creative
                    <br />
                    <span>Exhibitions</span>
                </h1>

                <p className="hero-mobile-desc">
                    We transform empty spaces into engaging brand experiences
                    through creative exhibition stall design and construction.
                </p>

                <div className="hero-buttons">
                    <Link to="/contact" className="btn-primary">
                    Contact Us <ArrowUpRight size={18} />
                    </Link>

                    <Link to="/gallery" className="btn-outline">
                    Explore Our Works <ArrowRight size={18} />
                    </Link>
                </div>
                </motion.div>

                {/* Right Floating Editorial Statement */}
                <motion.div
                className="hero-right-block"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                >
                <h2>
                    Design should
                    <br />
                    feel effortless.
                </h2>
                <p>
                    We shape bold brand identities and functional exhibition spaces
                    built to leave lasting impressions.
                </p>
                </motion.div>
            </div>

            {/* Bottom Numbered Strip */}
            <div className="hero-bottom-strip">
                <div className="hero-strip-item">
                <span>#01</span>
                <strong>Design</strong>
                </div>
                <div className="hero-strip-item">
                <span>#02</span>
                <strong>Fabrication</strong>
                </div>
                <div className="hero-strip-item">
                <span>#03</span>
                <strong>Branding</strong>
                </div>
                <div className="hero-strip-item">
                <span>#04</span>
                <strong>Execution</strong>
                </div>
            </div>
            </motion.div>
        </div>
        </section>


      {/* ABOUT SECTION */}

      <section className="section about-preview">
        <div className="container about-preview-container">

          <motion.div
            className="about-preview-image"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900"
              alt="Creative commercial interior"
              loading="lazy"
            />

            <div className="image-tag">
              About Builder Exhibitions
            </div>
          </motion.div>

          <motion.div
            className="about-preview-content"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">ABOUT US</span>

            <h2>
              Creating Spaces That
              <span className="text-orange"> Inspire.</span>
            </h2>

            <p>
              At Builder Exhibitions Pvt Ltd., we specialize in designing
              and building creative stalls that enable brands to make a
              powerful impact at large commercial events, exhibitions,
              and trade shows. With a strong focus on innovation,
              aesthetics, and functionality, we transform empty spaces
              into engaging brand experiences that attract visitors
              and leave a lasting impression.
            </p>

            <Link to="/about" className="btn-outline">
              Know More <ArrowUpRight size={18} />
            </Link>
          </motion.div>

        </div>
      </section>


      {/* INDUSTRIES SECTION */}

      <section className="section industries-section">
        <div className="container">

          <SectionTitle
            label="OUR EXPERTISE"
            title={
              <>
                Industries <span className="text-orange">Served</span>
              </>
            }
            description="We create impactful exhibition experiences for diverse industries, helping brands connect with their audiences."
          />

          <div className="industries-grid">
            {industries.map((industry, index) => (
                <motion.div
                key={industry.id || industry.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut"
                }}
                >
                <IndustryCard industry={industry} />
                </motion.div>
            ))}
            </div>

        </div>
      </section>


      {/* CREATIVE STALLS SECTION */}

      <section className="creative-section">
        <div className="container creative-container">

          <motion.div
            className="creative-image"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000"
              alt="Exhibition and event design"
              loading="lazy"
            />
          </motion.div>

          <div className="creative-content">
            <span className="section-label">WHAT WE DO</span>

            <h2>
              Creative Stalls
              <br />
              That <span className="text-orange">Stand Out.</span>
            </h2>

            <p>
              We specialize in creating innovative and customized stalls
              for large commercial events. Our designs not only capture
              attention but also reflect your brand’s identity, ensuring
              maximum visitor engagement and long-lasting impact.
              From planning to flawless execution, we make your presence
              unforgettable.
            </p>

            <Link to="/contact" className="btn-primary">
              Start Your Project <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>


      {/* PROJECTS SECTION */}

      <section className="section projects-section">
        <div className="container">

            <div className="projects-heading">
            <SectionTitle
                label="OUR PORTFOLIO"
                title="Our Works"
                description="Explore some of our creative exhibition projects."
            />
            </div>

            <div className="projects-carousel-wrapper">

            <button
                className="carousel-arrow carousel-prev"
                onClick={() => scrollProjects("left")}
                aria-label="Previous projects"
            >
                <ChevronLeft size={24} />
            </button>

            <div className="projects-carousel" ref={projectsSlider}>
                {projects.map((project) => (
                <div className="project-slide" key={project.id}>
                    <ProjectCard project={project} />
                </div>
                ))}
            </div>

            <button
                className="carousel-arrow carousel-next"
                onClick={() => scrollProjects("right")}
                aria-label="Next projects"
            >
                <ChevronRight size={24} />
            </button>

            </div>

            <div className="projects-bottom">
            <Link to="/gallery" className="btn-outline">
                View All Projects <ArrowUpRight size={18} />
            </Link>
            </div>

        </div>
        </section>


      {/* TESTIMONIALS SECTION */}

      {/* Happy Clients Section */}
        <section className="section happy-clients-section">
        <div className="container">

            <SectionTitle
            label="HAPPY CLIENTS"
            title="What Our Clients Say"
            description="Hear directly from our clients about their experience working with us."
            centered
            />

            <div className="client-videos-grid">

            {/* First YouTube Video */}
            <motion.div
                className="client-video-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="video-wrapper">
                <iframe
                    src="https://www.youtube-nocookie.com/embed/4oPyAyL-Xhs"
                    title="Builder Exhibitions Client Testimonial 1"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
                </div>
                <div className="video-info">
                <h3>Client Experience</h3>
                <p>Watch our client's experience with Builder Exhibitions.</p>
                </div>
            </motion.div>

            {/* Second YouTube Video */}
            <motion.div
                className="client-video-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <div className="video-wrapper">
                <iframe
                    src="https://www.youtube-nocookie.com/embed/ETjHLtTWLCE"
                    title="Builder Exhibitions Client Testimonial 2"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
                </div>
                <div className="video-info">
                <h3>Client Feedback</h3>
                <p>Discover what our clients have to say about our work.</p>
                </div>
            </motion.div>

            </div>

        </div>
        </section>

    </>
  );
}

export default Home;
