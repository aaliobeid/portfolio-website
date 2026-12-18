import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <div className={`project-card ${project.placeholder ? "placeholder" : ""}`}>
      <h3>{project.title}</h3>
      <p className="description">{project.description}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <div className="stack">
        {project.stack.map((tech) => (
          <span key={tech} className="tech">{tech}</span>
        ))}
      </div>
      <div className="card-footer">
        {project.link ? (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="card-link">View Project →</a>
        ) : (
          <span className="card-link-disabled">In Progress</span>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
