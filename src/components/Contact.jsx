import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact">

      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          CONTACT
        </div>

        <h2 className="contact-title">
          Let's build something meaningful together.
        </h2>

        <p className="contact-text">
          I'm always open to conversations about
          product management, technology,
          leadership opportunities and innovative
          projects.
        </p>

        <div className="contact-links">

          <a
            href="mailto:fatimasanaissahac543@gmail.com"
            className="contact-link"
          >
            <FaEnvelope />
            Email
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

      </motion.div>

    </section>
  );
};

export default Contact;