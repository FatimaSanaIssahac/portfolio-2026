import { motion } from "framer-motion";
import "./Leadership.css";

const Leadership = () => {
  return (
    <section id="leadership" className="leadership">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <div className="section-label">
          CO-CURRICULARS
        </div>

        <h2 className="leadership-title">
          Learning, mentoring and building
          communities beyond the classroom.
        </h2>

        <div className="leadership-grid">

          <div className="leadership-card">
            <h3>Tink-Her-Hack 4.0 Organizer</h3>

            <p>
              Organized and managed a women-only
              hackathon with over 70 participants,
              coordinating event planning,
              communication, logistics and execution.
            </p>
          </div>

          <div className="leadership-card">
            <h3>GHCI Scholar & Volunteer</h3>

            <p>
              Recipient of the AnitaB.org India
              Advancing Inclusion STEM Students
              Scholarship and volunteer at
              Grace Hopper Celebration India,
              contributing to event operations
              and community engagement.
            </p>
          </div>

          <div className="leadership-card">
            <h3>Technical Mentor</h3>

            <p>
              Conducted learning sessions on
              HTML, CSS, Git and GitHub through
              community initiatives, helping
              students build strong development
              foundations.
            </p>
          </div>

          <div className="leadership-card">
            <h3>Community Leadership</h3>

            <p>
              Actively contributed to student
              communities through workshops,
              mentorship, event support and
              collaborative technical initiatives.
            </p>
          </div>

        </div>

      </motion.div>

    </section>
  );
};

export default Leadership;