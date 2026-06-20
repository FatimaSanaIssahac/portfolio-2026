import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          ABOUT ME
        </div>

        <h2 className="about-title">
          Building products,
          leading teams,
          and solving real-world problems.
        </h2>

        <p className="about-text">
          I'm a Computer Science Engineering student
          passionate about creating meaningful digital
          products and managing projects that make a
          real impact.

          My experience spans frontend development,
          product design, community leadership and
          event management. From leading development
          efforts for applications like Budgee to
          organizing Tink-Her-Hack 4.0 for over
          70 participants, I enjoy bringing people,
          ideas and technology together.

          I am currently exploring opportunities in
          Product Management and Project Management,
          where I can combine technical understanding,
          strategic thinking and leadership.
        </p>

      </motion.div>

    </section>
  );
};

export default About;