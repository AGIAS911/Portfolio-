import { projects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section className="section-container" id="projects">
      <div className="section-content">
        <h3>
          <span className="span-text">03.</span> Projects
        </h3>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}