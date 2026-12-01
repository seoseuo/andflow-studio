export default function ProjectCard({ category, label }) {
  return <article className="card" data-category={category} role="button" tabIndex="0" aria-haspopup="dialog" aria-label={label}>
    <div className="visual" aria-hidden="true" />
    <div className="card-heading">
      <span className="project-icon" aria-hidden="true" />
      <div className="project-copy"><h3>프로젝트 이름</h3><span className="meta">프로젝트 정보 입력</span></div>
    </div>
    <span className="card-more"><span className="card-more-label">자세히 보기</span><span className="card-more-arrow" aria-hidden="true">↗</span></span>
  </article>;
}
