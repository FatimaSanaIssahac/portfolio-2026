import { motion } from "framer-motion";

import budgeeDashboard from "../assets/budgee-dashboard.svg";
import sustainableFutures from "../assets/sustainable-futures.svg";

import "./Projects.css";

const Projects = () => {
  return (
    <section id="projects" className="projects">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          PROJECTS
        </div>

        <h2 className="projects-title">
          Building solutions through
          design, development and leadership.
        </h2>

        <div className="projects-grid">

          {/* BUDGEE */}

          <div className="project-card">

            <img
              src={budgeeDashboard}
              alt="Budgee"
              className="project-image"
            />

            <h3>Budgee</h3>

            <p className="project-role">
              Lead Designer & Frontend Developer
            </p>

            <p className="project-description">
              Smart financial management application
              built with Flutter and Supabase featuring
              voice expense tracking, SMS expense
              detection and automated budgeting tools.
            </p>

            <div className="project-tags">
              <span>Flutter</span>
              <span>Supabase</span>
            </div>

          </div>

          {/* SUSTAINABLE FUTURES */}

          <div className="project-card">

            <img
              src={sustainableFutures}
              alt="Sustainable Futures"
              className="project-image"
            />

            <h3>Sustainable Futures</h3>

            <p className="project-role">
              UI Designer
            </p>

            <p className="project-description">
              Sustainability-focused web platform
              designed to encourage awareness and
              engagement through an accessible and
              user-friendly experience.
            </p>

            <div className="project-tags">
              <span>React</span>
              <span>Figma</span>
            </div>

          </div>

          {/* FUTURE PROJECT */}

          <div className="project-card placeholder">

            <div className="coming-soon">
              Coming Soon
            </div>

            <h3>Final Year Project</h3>

            <p className="project-role">
              In Development
            </p>

            <p className="project-description">
              This space will showcase my final
              year project once development begins.
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default Projects;