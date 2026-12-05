export default function ProjectCard({ title, category, image, tone = "gray", children }) {
  return (
    <article className="project-card">
      <div className={`project-image project-image--${tone}`}>
        {image && <img src={image} alt={title} loading="lazy" />}
      </div>
      <h3>{title}</h3>
      <p className="project-category">{category}</p>
      {children && <p className="project-description">{children}</p>}
    </article>
  );
}
