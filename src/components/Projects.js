import React from "react";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project">
        <h3>Project Title 1</h3>
        <img src={project1} alt="Project 1" />
        <p>Description of project 1. Built with React and Node.js.</p>
      </div>

      <div className="project">
        <h3>Project Title 2</h3>
        <img src={project2} alt="Project 2" />
        <p>Description of project 2. Built with HTML, CSS, and JavaScript.</p>
      </div>
    </section>
  );
}

export default Projects;
