function Projects() {
  const projects = [
    "Portfolio Website",
    "Student Management System",
    "Weather App",
    "Bank Management System"
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project}</h3>
            <p>Project Description Here</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;