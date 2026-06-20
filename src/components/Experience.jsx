import { motion } from "framer-motion";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          EXPERIENCE
        </div>

        <h2 className="experience-title">
          Contributing, collaborating,
          and growing through communities.
        </h2>

        <div className="experience-grid">

          <div className="experience-card">

            <div className="experience-role">
              Women in Tech Lead
            </div>

            <div className="experience-org">
              TinkerHub SSET
            </div>

            <p>
              Led initiatives, workshops and events
              aimed at empowering women in technology.
              Coordinated community activities and
              collaborated with students across
              multiple disciplines.
            </p>

          </div>

          <div className="experience-card">

            <div className="experience-role">
              Design Team Member
            </div>

            <div className="experience-org">
              FOSS Club SSET
            </div>

            <p>
              Contributed to design and branding
              initiatives while collaborating with
              technical and creative teams to support
              community-driven events and activities.
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default Experience;