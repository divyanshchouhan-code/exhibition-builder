
import { ArrowUpRight } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
        />

        <div className="project-overlay">
          <span>{project.category}</span>
          <h3>{project.title}</h3>
        </div>

        <span className="project-link">
          <ArrowUpRight size={22} />
        </span>
      </div>
    </article>
  );
}

export default ProjectCard;
