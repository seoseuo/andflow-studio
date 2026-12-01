export default function ProjectDialog() {
  return <dialog className="project-dialog" aria-labelledby="dialog-title"><div className="project-dialog-inner">
    <div className="dialog-top"><span className="dialog-category" /><button className="dialog-close" type="button" aria-label="프로젝트 상세 닫기">×</button></div>
    <h2 id="dialog-title">프로젝트 이름</h2><div className="dialog-art" aria-hidden="true" /><p className="dialog-copy">프로젝트 소개와 상세 내용을 이곳에 작성해 주세요.</p>
  </div></dialog>;
}
