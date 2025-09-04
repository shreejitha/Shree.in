import React from "react";
import resume from "../assets/resume.pdf";

function Resume() {
  return (
    <section id="resume" className="resume">
      <h2>Resume</h2>
      <a href={resume} download>
        Download My Resume (PDF)
      </a>
    </section>
  );
}

export default Resume;
