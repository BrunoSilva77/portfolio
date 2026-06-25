import '../styles/components.css';

export default function ProjectCard({ tags, title, description, links }) {
  return (
    <article className="project-card card">
      <div className="project-info">
        <div className="project-tags">
          {tags.map((t, i) => <span className="tag" key={i}>{t}</span>)}
        </div>
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>
      </div>
      <div className="project-actions">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            {link.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        ))}
      </div>
    </article>
  );
}
