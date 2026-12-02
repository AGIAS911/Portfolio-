import { skills } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section-container" id="about">
      <div className="section-content">
        <h3>
          <span className="span-text">01.</span> About Me
        </h3>

        <p className="p-about">
          A dedicated Software Developer with a degree in Computer Information Systems from the University of Jordan with 3.63 GPA. My technical journey began with building robust backends and cross-platform mobile applications using .NET and Flutter. I later expanded into 3D development and gamification with Unity, which paved the way for my recent focus: integrating advanced Artificial Intelligence models and RAG architectures into .NET ecosystems. Currently, I am expanding my full-stack capabilities at Orange Coding Academy, with a strong focus on mastering React and Laravel to deliver scalable, end-to-end web solutions.
        </p>
      </div>

      <div className="image-wrapper">
        <img src="/assets/myPic.jpg" alt="Anas Profile" />
      </div>

      <div className="grid-container">
        <h4>Skills:</h4>
        {skills.map((skill, index) => (
          <div key={index} className="grid-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}