import { contact } from "../../../config/site";
import SiteFooter from "../../shared/SiteFooter";
import ProjectCard from "../components/ProjectCard";


function PageSection({ id, title, theme = "light", active, children }) {
  return (
    <section
      id={id}
      className={`studio-section theme-${theme}${active ? " route-active" : ""}`}
      aria-label={title}
      aria-hidden={active ? undefined : "true"}
      inert={!active}
    >
      <div className="page-content">{children}</div>
      <SiteFooter theme={theme} />
    </section>
  );
}

export function HomeSection({ active }) {
  return (
    <PageSection id="home" title="ANDFLOW" active={active}>
      <div className="home-intro">
        <div className="container">
          <h1 className="intro-lead">하나의 결과에서 멈추지 않고,<br />다음 시도와 서비스로 이어지는 흐름.</h1>
          <p className="intro-body">새로운 시도가 누군가의 일상에 닿고, 비즈니스의 다음 기회로 이어지기를 바랍니다. ANDFLOW는 서비스가 필요한 이유부터 살피고 기획·설계, 개발, 출시와 운영을 함께합니다. 사용자에게는 오래 남는 경험을, 비즈니스에는 계속 발전시킬 수 있는 기반을 만듭니다.</p>
        </div>
      </div>
      <div className="container">
        <section className="info-row" aria-labelledby="services-title">
          <h2 id="services-title">What We Do</h2>
          <div className="service-grid">
            <article>
              <h3>In—House Services</h3>
              <p>아이디어를 직접 서비스로 구현하고 운영합니다. 기획부터 개발, 출시 후 개선까지 전 과정을 주도하며 사용자에게 다채로운 DX(Digital Experience)를 전하는 프로덕트를 제작합니다.</p>
            </article>
            <article>
              <h3>Custom Works</h3>
              <p>클라이언트의 목적과 비즈니스의 맥락을 정확히 이해하고 설계하는 것에서 출발해, 불필요한 과정과 비용은 덜어내고 필요한 기능과 완성도에 집중합니다.</p>
            </article>
          </div>
        </section>
        <section className="info-row" aria-labelledby="partners-title">
          <h2 id="partners-title">Achievement<br />&amp; Partners</h2>
          <ul className="partner-grid" aria-label="파트너">
            <li><span className="visually-hidden">파트너 로고 준비 중</span></li>
            <li><span className="visually-hidden">파트너 로고 준비 중</span></li>
            <li><span className="visually-hidden">파트너 로고 준비 중</span></li>
            <li><span className="visually-hidden">파트너 로고 준비 중</span></li>
            <li><span className="visually-hidden">파트너 로고 준비 중</span></li>
          </ul>
        </section>
        <section className="portfolio" aria-labelledby="portfolio-title">
          <h2 id="portfolio-title">Portfolio</h2>
          <div className="portfolio-groups">
            <div className="portfolio-group">
              <div className="portfolio-landscape" />
              <div className="portfolio-portrait" />
              <div className="portfolio-copy">
                <h3>할미</h3>
                <p className="project-category">자체 서비스, 가족 소통 서비스, 모바일 앱</p>
                <p className="project-description">할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.</p>
              </div>
            </div>
            <div className="portfolio-group">
              <div className="portfolio-landscape" />
              <div className="portfolio-portrait" />
              <div className="portfolio-copy">
                <h3>모아</h3>
                <p className="project-category">가상 프로젝트 · 자체 서비스, 기록 앱</p>
                <p className="project-description">흩어진 사진과 짧은 메모를 한곳에 모아 일상의 장면을 기록하는 앱입니다.<br />하루의 기억을 다시 꺼내 보기 쉽게 정리합니다.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageSection>
  );
}

export function InHouseServicesSection({ active }) {
  return (
    <PageSection id="inHouseServices" title="In—House Services" theme="dark" active={active}>
      <div className="container project-page">
        <h1 className="visually-hidden">In—House Services</h1>
        <div className="project-grid">
          <ProjectCard title="할미" category="자체 서비스, 가족 소통 서비스, 모바일 앱">
            할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
            멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
          </ProjectCard>
          <ProjectCard title="모아" category="가상 프로젝트 · 자체 서비스, 기록 앱">
            흩어진 사진과 짧은 메모를 한곳에 모아 일상의 장면을 기록하는 앱입니다.<br />
            하루의 기억을 다시 꺼내 보기 쉽게 정리합니다.
          </ProjectCard>
        </div>
      </div>
    </PageSection>
  );
}

export function CustomWorksSection({ active }) {
  return (
    <PageSection id="customWorks" title="Custom Works" active={active}>
      <div className="container custom-page">
        <header className="custom-heading">
          <h1 className="visually-hidden">Custom Works</h1>
          <p className="custom-intro">클라이언트의 목적과 비즈니스의 맥락을 정확히 이해하고 설계하는 것에서 출발해, 불필요한 과정과 비용은 덜어내고 필요한 기능과 완성도에 집중합니다.</p>
          <div className="custom-actions">
            <a className="inquiry-link" href="/ask/">맞춤 제작 문의하기</a>
            <a className="projects-anchor" href="#custom-projects">프로젝트 보기 ↓</a>
          </div>
        </header>
        <ol className="principle-grid">
          <li>
            <span className="principle-number">01 ·</span>
            <h2>디렉터가 처음부터 마무리까지 관리</h2>
            <p>기획부터 디자인, 개발과 출시까지 디렉터가 직접 관리합니다. 전달 과정에서 의도가 흐려지지 않도록 방향을 맞추고, 마지막까지 완성도를 살핍니다.</p>
          </li>
          <li>
            <span className="principle-number">02 ·</span>
            <h2>예산에 맞춰 필요한 기능만을 제안</h2>
            <p>목적과 예산을 함께 살펴 꼭 필요한 기능부터 제안합니다. 지금 구현할 기능과 추후 확장할 기능의 우선순위를 정해, 한정된 예산을 효율적으로 사용합니다.</p>
          </li>
          <li>
            <span className="principle-number">03 ·</span>
            <h2>투명한 진행상황 공유</h2>
            <p>단계별 작업 현황과 결과물을 공유해 진행 상황을 확인할 수 있도록 합니다. 일정이나 범위에 변화가 생기면 미리 안내하고, 의견을 나누며 다음 단계를 결정합니다.</p>
          </li>
        </ol>
        <div className="project-grid" id="custom-projects">
          <ProjectCard title="score&code" category="Visual Portfolio, 랜딩 페이지">
            작업을 보여주는 비주얼 포트폴리오와 랜딩 페이지입니다.
          </ProjectCard>
          <ProjectCard title="Design Baum" category="가상 프로젝트 · 브랜드 웹사이트" tone="black">
            디자인 스튜디오의 작업과 철학을 한 화면에서 살펴볼 수 있는 웹사이트입니다.
          </ProjectCard>
        </div>
      </div>
    </PageSection>
  );
}

export function ContactSection({ active }) {
  return (
    <PageSection id="contact" title="Contact" theme="brand" active={active}>
      <div className="container contact-page">
        <h1>ANDFLOW.studio</h1>
        <p>Web &amp; App - Service · Custom Development</p>
        <address>
          <p>Instagram : <a href={contact.instagramUrl}>{contact.instagramHandle}</a></p>
          <p>E-mail : <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </address>
      </div>
    </PageSection>
  );
}
