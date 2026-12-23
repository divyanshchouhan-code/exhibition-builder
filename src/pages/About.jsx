
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Lightbulb,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import "../styles/about.css";

const features = [
  "Creative and customized exhibition stall designs",
  "Focus on innovation, aesthetics and functionality",
  "Professional planning and execution",
  "Brand-focused exhibition experiences",
];

// Animation variants
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeItem = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function About() {
  return (
    <>
  {/* ABOUT HERO */}
<motion.section
  className="about-company-section about-company-split-3d"
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
>
  <div className="container editorial-about-container">

    <div className="about-split-3d-layout">

      {/* LEFT: Editorial Heading + Content */}
      <div className="about-split-3d-left">

        <motion.div
          className="editorial-title-wrapper"
          variants={fadeUp}
        >
          <h1 className="editorial-title">
            <span className="line-1">About</span>
            <span className="line-2">Us</span>
          </h1>
        </motion.div>

        <motion.div
          className="editorial-content editorial-content-stacked"
          variants={fadeUp}
        >
          <h2 className="editorial-subtitle">
            A culture <br />
            first <span className="text-orange">creative agency</span>
          </h2>

          <div className="editorial-body">
            <p>
              <strong>Builder Exhibitions</strong> is a creative agency
              with a global outlook and a keen eye on the rapidly
              evolving landscape of digital and new media channels.
              As a boutique agency renowned for its commitment to
              excellence in the global market and communication
              sphere, we have established a solid expertise in
              transforming spaces into meaningful brand experiences
              through our unwavering passion, ongoing professional
              development and remarkable results.
            </p>

            <p>
              This has positioned us to provide strategic consulting
              and communication services to brands who are seeking
              to expand their presence in the worldwide market.
            </p>
          </div>
        </motion.div>

      </div>

      {/* RIGHT: 3D Interactive Image */}
      <motion.div
        className="about-company-image-3d about-hero-image-3d"
        initial={{ opacity: 0, x: 30, rotateY: 12 }}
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
        <div className="about-company-inner-3d">
          {/* Decorative 3D Back Plates */}
          <div className="about-company-plate plate-orange" />
          <div className="about-company-plate plate-dark" />

          {/* Main Image Frame */}
          <div className="about-company-frame">
            <img
              src="/images/hero-gallery4.jpeg"
              alt="Builder Exhibitions creative agency"
              loading="lazy"
            />
            <div className="about-company-sheen" />
            <div className="about-company-glare" />
          </div>

          {/* Floating Tag */}
          <span className="about-company-floating-tag">
            <span className="orange-dot"></span>
            Crafting Spatial Stories
          </span>
        </div>
      </motion.div>

    </div>

  </div>
</motion.section>


      {/* COMPANY INTRODUCTION */}

      <section className="section about-company">
        <div className="container about-company-grid">

          <motion.div
            className="about-company-image"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000"
              alt="Modern creative workspace"
              loading="lazy"
            />

            <div className="about-image-label">
              Creativity Meets Execution
            </div>
          </motion.div>


          <motion.div
            className="about-company-content"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="section-label">WHO WE ARE</span>

            <h2>
              Building Experiences,
              <span className="text-orange"> Not Just Stalls.</span>
            </h2>

            <p>
              At Builder Exhibitions Pvt Ltd., we specialize in
              designing and building creative stalls that enable
              brands to make a powerful impact at large commercial
              events, exhibitions, and trade shows.
            </p>

            <p>
              With a strong focus on innovation, aesthetics, and
              functionality, we transform empty spaces into engaging
              brand experiences that attract visitors and leave a
              lasting impression.
            </p>


            {/* Animated Features */}

            <motion.div
              className="about-features"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  className="about-feature"
                  key={index}
                  variants={fadeItem}
                >
                  <CheckCircle2 size={19} />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <Link to="/contact" className="btn-primary">
              Work With Us <ArrowUpRight size={18} />
            </Link>

          </motion.div>

        </div>
      </section>


      {/* VISION AND MISSION */}

      <motion.section
        className="section vision-section"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">

          <motion.div
            className="vision-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* VISION CARD */}

            <motion.article
              className="vision-card"
              variants={fadeItem}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="vision-icon">
                <Eye size={28} />
              </div>

              <span className="section-label">OUR VISION</span>

              <h2>Creating Lasting Impressions.</h2>

              <p>
                To create engaging and memorable exhibition spaces
                that help brands connect with their audiences and
                make a lasting impression.
              </p>
            </motion.article>


            {/* MISSION CARD */}

            <motion.article
              className="vision-card vision-card-dark"
              variants={fadeItem}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.3 }}
            >
              <div className="vision-icon">
                <Target size={28} />
              </div>

              <span className="section-label">OUR MISSION</span>

              <h2>Turning Ideas Into Reality.</h2>

              <p>
                To deliver creative, functional and customized
                exhibition experiences through thoughtful design,
                innovation and professional execution.
              </p>
            </motion.article>

          </motion.div>

        </div>
      </motion.section>


      {/* WHY CHOOSE US */}

      <section className="section why-us-section">
        <div className="container why-us-container">

          <motion.div
            className="why-us-content"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="section-label">WHY CHOOSE US</span>

            <h2>
              We Make Your Brand
              <span className="text-orange"> Stand Out.</span>
            </h2>

            <p>
              Every exhibition is an opportunity to create a
              meaningful connection. We focus on bringing ideas
              to life through creative spaces that reflect your
              brand identity.
            </p>

            <Link to="/gallery" className="btn-outline">
              Explore Our Work <ArrowUpRight size={18} />
            </Link>
          </motion.div>


          <motion.div
            className="why-us-image"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000"
              alt="Professional exhibition event"
              loading="lazy"
            />

            <div className="why-us-badge">
              <Lightbulb size={23} />
              <span>Ideas Into Experiences</span>
            </div>
          </motion.div>

        </div>
      </section>


      {/* CONTACT CTA */}

      <motion.section
        className="about-cta"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="container about-cta-content"
          variants={fadeUp}
        >
          <h2>
            Have an Exhibition
            <span className="text-orange"> in Mind?</span>
          </h2>

          <p>
            Let's work together to create something memorable.
          </p>

          <Link to="/contact" className="btn-primary">
            Contact Us <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </motion.section>

    </>
  );
}

export default About;
