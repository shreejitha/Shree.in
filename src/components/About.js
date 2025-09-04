import React from "react";
import profilePic from "../assets/my-photo.jpg"; // place your photo in src/assets/

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <img src={profilePic} alt="My Photo" />
      <p>
        Hi! I’m a passionate web developer with experience in creating
        responsive and user-friendly websites. Skilled in HTML, CSS,
        JavaScript, and modern frameworks. I enjoy solving problems and
        building digital solutions.
      </p>
    </section>
  );
}

export default About;
