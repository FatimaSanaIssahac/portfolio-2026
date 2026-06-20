import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import profile from "../assets/profile.jpg";

import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <motion.div
        className="hero-glass"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <div className="hero-container">

          <div className="hero-content">

            <span className="hero-tag">
              Computer Science Engineering Student
            </span>

            <h1 className="hero-title">
              Hi, I'm <br />
              <span className="gradient-text">
                Fatima Sana
              </span>
            </h1>

            <p className="hero-description">
              Passionate about building products,
              leading teams and transforming ideas into
              impactful solutions.

              With experience in frontend development,
              project leadership and community building,
              I aspire to bridge technology and strategy
              through Product and Project Management.
            </p>

            <div className="hero-buttons">

              <a
                href="#projects"
                className="primary-btn"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="secondary-btn"
              >
                Contact Me
              </a>

            </div>

            <div className="hero-socials">

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

          <div className="hero-image-wrapper">

            <div className="photo-container">

              <div className="tape tape-left"></div>
              <div className="tape tape-right"></div>

              <div className="paper-photo">
                <img
                  src={profile}
                  alt="Fatima Sana"
                />
              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default Hero;