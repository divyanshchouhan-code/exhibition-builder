import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "../data/projects";
import "../styles/gallery.css";

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isPaused, setIsPaused] = useState(false);

  // Filters removed — use all projects directly
  const filteredProjects = projects;
  const displayedProjects = filteredProjects.slice(0, visibleCount);

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev < displayedProjects.length - 1 ? prev + 1 : 0
    );
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev > 0 ? prev - 1 : displayedProjects.length - 1
    );
  };

  // AUTOMATIC SLIDING
  useEffect(() => {
    if (isPaused || displayedProjects.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev < displayedProjects.length - 1 ? prev + 1 : 0
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused, displayedProjects.length]);

  return (
    <>
     <section className="page-hero gallery-hero editorial-about editorial-gallery">
  <div className="container editorial-about-container">

    <div className="gallery-hero-split">

      {/* LEFT: Editorial Title + Copy */}
      <div className="gallery-hero-left">
        <div className="editorial-title-wrapper">
          <h1 className="editorial-title">
            <span className="line-1">Our</span>
            <span className="line-2">
              Gallery<span className="text-orange">.</span>
            </span>
          </h1>
        </div>

        <div className="editorial-content editorial-content-stacked">
          <h2 className="editorial-subtitle">
            A curated vision <br />
            of <span className="text-orange">spatial storytelling</span>
          </h2>

          <div className="editorial-body">
            <p>
              <strong>Builder Exhibitions</strong> transforms spaces into meaningful brand
              experiences through creativity, innovation, and thoughtful design. Our portfolio
              showcases a diverse range of exhibition spaces crafted to engage audiences and
              elevate brands in the global market.
            </p>

            <p>
              Explore our creative work and discover exhibition spaces designed to create
              memorable brand experiences, built with precision and an unwavering commitment
              to excellence.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT: 3D Interactive Image */}
      <div
        className="gallery-hero-image-3d"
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
        <div className="gallery-hero-inner-3d">
          {/* Decorative 3D Back Plates */}
          <div className="gallery-hero-plate plate-orange" />
          <div className="gallery-hero-plate plate-dark" />

          {/* Main Image Frame */}
          <div className="gallery-hero-frame">
            <img
              src="/images/hero-gallery5.jpg"
              alt="Builder Exhibitions Gallery"
              loading="lazy"
            />
            <div className="gallery-hero-sheen" />
            <div className="gallery-hero-glare" />
          </div>

          {/* Floating Tag */}
          <span className="gallery-hero-floating-tag">
            <span className="orange-dot"></span>
            Curated Exhibition Spaces
          </span>
        </div>
      </div>

    </div>

  </div>
</section>

      {/* GALLERY CONTENT */}
      <section className="section gallery-section">
        <div className="container">
          <div className="gallery-heading">
            <div>
              <h2>
                Explore Our <span className="text-orange">Work.</span>
              </h2>
            </div>

            <p>
              Every project reflects our commitment to creativity,
              detail and impactful design.
            </p>
          </div>
        </div>

        {/* 3D AUTO-SLIDING COVERFLOW CAROUSEL */}
        <div
          className="gallery-coverflow-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Ambient blurred backdrop from active project */}
          <div
            className="coverflow-backdrop"
            style={{
              backgroundImage: `url(${
                displayedProjects[activeIndex]?.image || ""
              })`,
            }}
          />

          {/* Glassmorphic Top Bar / Nav */}
          <div className="coverflow-topbar">
            <button
              className="coverflow-nav-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="coverflow-counter">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(displayedProjects.length).padStart(2, "0")}
            </span>
            <button
              className="coverflow-nav-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* 3D Stage */}
          <div className="coverflow-stage">
            <AnimatePresence initial={false}>
              {displayedProjects.map((project, index) => {
                const offset = index - activeIndex;

                if (Math.abs(offset) > 2) return null;

                const isActive = offset === 0;
                const isLeft = offset === -1 || offset === -2;
                const isRight = offset === 1 || offset === 2;

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{
                      opacity: isActive ? 1 : 0.55 - Math.abs(offset) * 0.1,
                      scale: isActive ? 1 : 0.86 - Math.abs(offset) * 0.06,
                      x: offset * 260,
                      z: isActive ? 0 : -140 * Math.abs(offset),
                      rotateY: isActive ? 0 : isLeft ? 24 : isRight ? -24 : 0,
                      filter: isActive ? "blur(0px)" : "blur(2px)",
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setActiveIndex(index)}
                    className={`coverflow-card ${isActive ? "is-active" : ""}`}
                    style={{
                      zIndex: 10 - Math.abs(offset),
                    }}
                  >
                    <div className="coverflow-card-inner">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                      />

                      <div className="coverflow-card-gradient" />

                      <div className="coverflow-card-content">
                        <span className="coverflow-card-cat">
                          {project.category}
                        </span>
                        <div className="coverflow-card-line" />
                        <h3>{project.title}</h3>
                        {isActive && (
                          <p className="coverflow-card-desc">
                            Explore exhibition spaces designed to create
                            memorable brand experiences.
                          </p>
                        )}
                        <div className="coverflow-card-arrow">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Bottom Dot Pagination */}
          <div className="coverflow-dots">
            {displayedProjects.map((_, i) => (
              <button
                key={i}
                className={`coverflow-dot ${
                  i === activeIndex ? "active" : ""
                }`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* LOAD MORE */}
          {visibleCount < filteredProjects.length && (
            <div className="gallery-load-more-3d">
              <button
                className="btn-outline-3d"
                onClick={() => setVisibleCount(visibleCount + 3)}
              >
                <span>Load More Projects</span>
                <span className="btn-arrow-circle">
                  <ArrowUpRight size={18} />
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* GALLERY CTA */}
      <section className="gallery-cta">
        <div className="container gallery-cta-content">
          <h2>
            Have a Project
            <span className="text-orange"> for Us?</span>
          </h2>

          <p>
            Let's create an exhibition experience that makes your
            brand unforgettable.
          </p>

          <Link to="/contact" className="btn-primary">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Gallery;