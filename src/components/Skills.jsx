import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";

function Skills() {
  return (
    <section id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        <div className="skill-card">
          <FaHtml5 size={50} />
          <h3>HTML</h3>
        </div>

        <div className="skill-card">
          <FaCss3Alt size={50} />
          <h3>CSS</h3>
        </div>

        <div className="skill-card">
          <FaJs size={50} />
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <FaReact size={50} />
          <h3>React</h3>
        </div>
      </div>
    </section>
  );
}

export default Skills;