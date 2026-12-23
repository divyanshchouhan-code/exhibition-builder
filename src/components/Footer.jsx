import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  Phone
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa";

import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-cta">
          <div>
            <span className="section-label">LET'S WORK TOGETHER</span>

            <h2>
              Let's Build Something
              <span className="text-orange"> Extraordinary.</span>
            </h2>

            <p>
              Have a project in mind? Let's turn your ideas into reality.
            </p>
          </div>

          <Link to="/contact" className="btn-primary">
            Get in Touch <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="brand">
              <img
                src="https://builderexhibitions.in/wp-content/uploads/2025/08/Logo-and-stationary.cdr02-1_page-0001-300x124.jpg"
                alt="Builder Exhibitions Logo"
                className="brand-logo"
              />
            </Link>

            <p>
              Creating impactful exhibition spaces and helping brands
              make a lasting impression.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-links">
            <h3>Get in Touch</h3>

            <a href="mailto:info@builderexhibitions.in">
              <Mail size={16} /> Email Us
            </a>

            <a href="tel:+910000000000">
              <Phone size={16} /> Call Us
            </a>

            <p>India</p>
          </div>

          <div className="footer-links">
            <h3>Follow Us</h3>

            <div className="social-links">
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Builder Exhibitions. All rights reserved.</p>
          <p>Designed with creativity.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;