import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";

import SectionTitle from "../components/SectionTitle";
import IndustryCard from "../components/IndustryCard";
import ProjectCard from "../components/ProjectCard";

import { industries } from "../data/industries";
import { projects } from "../data/projects";

import "../styles/home.css";

const heroSlides = [
  { id: 1, image: "/images/hero-gallery1.jpeg", title: "Modern Exhibition Space" },
  { id: 2, image: "/images/hero-gallery2.jpeg", title: "Custom Trade Show Stall" },
  { id: 3, image: "/images/hero-gallery3.jpeg", title: "Corporate Brand Pavilion" },
  { id: 4, image: "/images/hero-gallery4.jpeg", title: "Interactive Brand Experience" },
  { id: 5, image: "/images/hero-gallery5.jpg", title: "Industry Exhibition Design" },
  { id: 6, image: "/images/hero-gallery6.jpg", title: "Brand Activation Zone" },
  { id: 7, image: "/images/hero-gallery7.jpg", title: "Custom Stall Fabrication" },
  { id: 8, image: "/images/hero-gallery8.jpg", title: "Premium Exhibition Booth" },
];

const industryUrls = [
  "https://builderexhibitions.in/pharma/",
  "https://builderexhibitions.in/food/",
  "https://builderexhibitions.in/electrical-and-electronics/",
  "https://builderexhibitions.in/glass-industry/",
  "https://builderexhibitions.in/engineering-machinery/",
  "https://builderexhibitions.in/paper/",
  "https://builderexhibitions.in/agriculture/",
  "https://builderexhibitions.in/multiple-industries/",
];

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    role: "Director, Birla Opus",
    company: "Birla Opus",
    text: "Builder Exhibitions delivered our mega booth at BVM 2026 with incredible precision. The 3D stall design and flawless execution drew huge foot traffic and gave our brand a commanding presence.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ananya Desai",
    role: "Marketing Head, Brigade Group",
    company: "Brigade Exhibits",
    text: "From concept to fabrication, the team transformed our vision into a functional, high-impact brand experience. Truly professional and deadline-driven.",
    rating: 5,
  },
  {
    id: 3,
    name: "Vikram Mehta",
    role: "GM, Artemis Exhibitions & Interiors",
    company: "Artemis Exhibitions",
    text: "Exceptional craftsmanship and creative use of space. Our exhibition stall became the highlight of the entire trade show.",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Nair",
    role: "Brand Manager, TechNova",
    company: "TechNova",
    text: "Their attention to detail and seamless project management made working with Builder Exhibitions effortless. The final result exceeded our expectations.",
    rating: 5,
  },
  {
    id: 5,
    name: "Karan Malhotra",
    role: "CEO, Skyline Infra",
    company: "Skyline Infra",
    text: "Impressive creativity and strong B2B execution. They understood our brand identity and delivered a modern, visitor-friendly pavilion on time.",
    rating: 5,
  },
  {
    id: 6,
    name: "Sneha Kapoor",
    role: "Event Lead, MedLife Pharma",
    company: "MedLife Pharma",
    text: "The booth design captured attention immediately. The team's 3D visualization before fabrication really helped us finalize every detail with confidence.",
    rating: 5,
  },
  {
    id: 7,
    name: "Arjun Verma",
    role: "Sales Head, GreenField Agro",
    company: "GreenField Agro",
    text: "A reliable exhibition partner. Their custom fabrication and lighting made our product display stand out across a crowded hall.",
    rating: 5,
  },
  {
    id: 8,
    name: "Meera Joshi",
    role: "CMO, Apex Electricals",
    company: "Apex Electricals",
    text: "Professional, innovative, and committed to quality. Our trade show booth generated record leads thanks to their thoughtful spatial design.",
    rating: 5,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
};

function Home() {
  const projectsSlider = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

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

  // Automatic sliding for projects carousel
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

  // Two-phase 3D cylinder spin -> snap one image to front -> repeat
  useEffect(() => {
    let spinTimeout;
    let holdTimeout;
    let initialTimeout;

    const cycle = () => {
      // Phase 1: All cards spin together around the ring
      setIsSpinning(true);

      // Phase 2: Stop spinning and snap the next image to the front
      spinTimeout = setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % heroSlides.length);
        setIsSpinning(false);

        // Hold the front image visible, then spin all together again
        holdTimeout = setTimeout(cycle, 1900);
      }, 800);
    };

    initialTimeout = setTimeout(cycle, 1500);

    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(spinTimeout);
      clearTimeout(holdTimeout);
    };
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
            {/* Ambient Gradient Layer */}
            <div className="hero-canvas-gradient" />

            {/* Top Bar Label */}
            <div className="hero-top-row">
              <span className="hero-mini-label">
                EXHIBITION DESIGN & CONSTRUCTION
              </span>
            </div>

            {/* Middle Main Grid: Left Title + Right 3D Spinning Ring */}
            <div className="hero-middle-row">
              <motion.div
                className="hero-left-block"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <span className="hero-greeting">
                  Welcome to, Builder Exhibitions.
                </span>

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

              {/* Right 3D Spinning Ring Deck */}
              <motion.div
                className="hero-3d-stage"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
              >
                <div className="hero-3d-ring">
                  {heroSlides.map((slide, index) => {
                    const total = heroSlides.length;
                    let offset = index - activeSlide;

                    // Infinite wrap-around
                    if (offset < -Math.floor(total / 2)) offset += total;
                    if (offset > Math.floor(total / 2)) offset -= total;

                    const isActive = offset === 0;
                    const angle = offset * 38;
                    const radius = 260;

                    return (
                      <motion.div
                        key={slide.id}
                        className={`hero-3d-card ${
                          isActive ? "is-active" : ""
                        } ${isSpinning ? "is-spinning" : ""}`}
                        animate={
                          isSpinning
                            ? {
                                // All cards spin rapidly together around the cylinder
                                rotateY: angle + 360,
                                x:
                                  Math.sin(((angle + 360) * Math.PI) / 180) *
                                  radius,
                                z:
                                  Math.cos(((angle + 360) * Math.PI) / 180) *
                                    radius -
                                  radius,
                                scale: 0.85,
                                opacity: Math.abs(offset) > 3 ? 0 : 0.9,
                                zIndex: 5,
                              }
                            : {
                                // Settled: one card front and center, sides fanned
                                rotateY: offset * 18,
                                x: offset * 105,
                                z: isActive ? 0 : -90 * Math.abs(offset),
                                scale: isActive ? 1 : 0.82,
                                opacity: Math.abs(offset) > 2 ? 0 : 1,
                                zIndex: 10 - Math.abs(offset),
                              }
                        }
                        transition={{
                          duration: isSpinning ? 0.8 : 0.55,
                          ease: isSpinning
                            ? [0.45, 0.05, 0.55, 0.95]
                            : [0.22, 1, 0.36, 1],
                        }}
                      >
                        <img
                          src={slide.image}
                          alt={slide.title}
                          loading="lazy"
                        />
                        <div className="hero-3d-card-shine" />
                      </motion.div>
                    );
                  })}
                </div>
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
  {/* ABOUT SECTION */}
<section className="section about-preview">
  <div className="container about-preview-container">

    {/* 3D Interactive Image Stack */}
    <motion.div
      className="about-preview-image-3d"
      initial={{ opacity: 0, x: -40, rotateY: -12 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const rotateY = ((x - cx) / cx) * 12;
        const rotateX = ((cy - y) / cy) * 12;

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
      <div className="about-3d-inner">
        {/* Decorative 3D Back Plates */}
        <div className="about-3d-plate plate-orange" />
        <div className="about-3d-plate plate-dark" />

        {/* Main Image Frame */}
        <div className="about-image-frame">
          <img
            src="/images/hero-gallery2.jpeg"
            alt="Creative commercial interior"
            loading="lazy"
          />
          <div className="about-image-sheen" />
          <div className="about-image-glare" />
        </div>

        {/* Floating 3D Tag */}
        <div className="image-tag about-tag-3d">
          About Builder Exhibitions
        </div>
      </div>
    </motion.div>

    {/* Content (unchanged) */}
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

    <div className="industries-grid-3d">
      {industries.map((industry, index) => (
        <motion.div
          key={industry.id || industry.number}
          className="industry-card-3d"
          initial={{ opacity: 0, y: 50, rotateX: -10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.08,
            ease: "easeOut",
          }}
          onMouseMove={(e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;

            const rotateY = ((x - cx) / cx) * 10;
            const rotateX = ((cy - y) / cy) * 10;

            card.style.setProperty("--tilt-x", `${rotateX}deg`);
            card.style.setProperty("--tilt-y", `${rotateY}deg`);
            card.style.setProperty("--cursor-x", `${(x / rect.width) * 100}%`);
            card.style.setProperty("--cursor-y", `${(y / rect.height) * 100}%`);
          }}
          onMouseLeave={(e) => {
            const card = e.currentTarget;
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
          }}
        >
          {/* External Link Wrapper */}
          <a
            href={industryUrls[index]}
            target="_blank"
            rel="noopener noreferrer"
            className="industry-card-link"
          >
            <div className="industry-card-3d-inner">
              {/* Cursor-following black glow */}
              <div className="industry-cursor-glow" />

              {/* Image + original card content */}
              <IndustryCard industry={industry} />

              {/* Depth-lifted 3D badge number */}
              {industry.number && (
                <span className="industry-number-3d">
                  {industry.number}
                </span>
              )}
            </div>
          </a>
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
      {/* TESTIMONIALS SECTION */}
<section className="section happy-clients-section">
  <div className="container">

    <SectionTitle
      label="HAPPY CLIENTS"
      title="What Our Clients Say"
      description="Hear directly from our clients about their experience working with us."
      centered
    />

    <div className="testimonials-grid-3d">
      {testimonials.map((item, index) => (
        <motion.article
          key={item.id}
          className="testimonial-card-3d"
          initial={{ opacity: 0, y: 40, rotateX: -10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.55,
            delay: (index % 4) * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          onMouseMove={(e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;

            const rotateY = ((x - cx) / cx) * 8;
            const rotateX = ((cy - y) / cy) * 8;

            card.style.setProperty("--tilt-x", `${rotateX}deg`);
            card.style.setProperty("--tilt-y", `${rotateY}deg`);
            card.style.setProperty("--cursor-x", `${(x / rect.width) * 100}%`);
            card.style.setProperty("--cursor-y", `${(y / rect.height) * 100}%`);
          }}
          onMouseLeave={(e) => {
            const card = e.currentTarget;
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
          }}
        >
          <div className="testimonial-card-inner-3d">
            {/* Cursor-following black glare */}
            <div className="testimonial-cursor-glow" />

            {/* Top Row: Quote Mark + Rating */}
            <div className="testimonial-top">
              <span className="testimonial-quote-mark">“</span>
              <div className="testimonial-stars">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="#FF5514" color="#FF5514" />
                ))}
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="testimonial-text">{item.text}</p>

            {/* Client Info */}
            <div className="testimonial-footer">
              <div className="testimonial-avatar">
                {item.name.charAt(0)}
              </div>
              <div>
                <h4>{item.name}</h4>
                <span>
                  {item.role} · {item.company}
                </span>
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>

  </div>
</section>
    </>
  );
}

export default Home;