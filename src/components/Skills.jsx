import { motion } from "framer-motion";
import "./Skills.css";

const skills = [
  {
    title: "Product Leadership",
    value: "90%",
    width: "90%"
  },
  {
    title: "Project Management",
    value: "85%",
    width: "85%"
  },
  {
    title: "Event Management",
    value: "95%",
    width: "95%"
  },
  {
    title: "Frontend Development",
    value: "80%",
    width: "80%"
  },
  {
    title: "UI/UX Design",
    value: "70%",
    width: "70%"
  }
];

const technologies = [
  "React",
  "Flutter",
  "Supabase",
  "HTML",
  "CSS",
  "Figma",
  "Git"
];

const Skills = () => {
  return (
    <section id="skills" className="skills">

      <motion.div
        className="skills-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          SKILLS
        </div>

        <h2 className="skills-title">
          Technical foundations,
          leadership mindset.
        </h2>

        <div className="skills-grid">

          <div>

            {skills.map((skill) => (
              <div
                key={skill.title}
                className="skill-item"
              >

                <div className="skill-header">
                  <span>{skill.title}</span>
                  <span>{skill.value}</span>
                </div>

                <div className="skill-bar">
                  <div
                    className="skill-fill"
                    style={{
                      width: skill.width
                    }}
                  />
                </div>

              </div>
            ))}

          </div>

          <div>

            <h3 className="tech-title">
              Technologies & Tools
            </h3>

            <div className="tech-grid">

              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="tech-pill"
                >
                  {tech}
                </span>
              ))}

            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default Skills;