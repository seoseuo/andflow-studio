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
      <div className="home-intro theme-brand">
        <div className="container">
          <h1 className="visually-hidden">ANDFLOW.studio</h1>
          <p className="intro-lead">ANDFLOW는 하나의 결과물에 머무르지 않고,<br/>또 다른 시도와 서비스로 이어짐을 의미합니다.</p>
          <p className="intro-body">기획 · 설계부터 개발·출시·운영까지 그리고 목적과 비즈니스의 맥락을 이해하고 제작하는 웹·앱 개발 스튜디오입니다.<br/>새로운 시작이 누군가의 기억에 닿기까지, 기술과 경험으로 그 여정을 함께하겠습니다.</p>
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
                <h3>할미</h3>
                <p className="project-category">자체 서비스, 가족 소통 서비스, 모바일 앱</p>
                <p className="project-description">할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.</p>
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
          <ProjectCard title="할미" category="자체 서비스, 가족 소통 서비스, 모바일 앱">
                  할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
                  멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
                </ProjectCard>
          <ProjectCard title="할미" category="자체 서비스, 가족 소통 서비스, 모바일 앱">
                  할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
                  멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
                </ProjectCard>
          <ProjectCard title="할미" category="자체 서비스, 가족 소통 서비스, 모바일 앱">
                  할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
                  멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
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
        <h1 className="visually-hidden">Custom Works</h1>
        <p className="custom-intro">클라이언트의 목적과 비즈니스의 맥락을 정확히 이해하고 설계하는 것에서 출발해, 불필요한 과정과 비용은 덜어내고 필요한 기능과 완성도에 집중합니다.</p>
        <a className="inquiry-link" href="/contact/" data-route>문의하기</a>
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
        <div className="project-grid">
          <ProjectCard title="score&code" category="Visual Portfolio, 랜딩 페이지">
            할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
            멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
          </ProjectCard>
          <ProjectCard title="Design Baum" category="자체 서비스, 가족 소통 서비스, 모바일 앱" tone="black">
            할머니·할아버지가 버튼 몇 번으로 가족에게 마음을 전할 수 있는 서비스입니다.<br />
            멀리 있는 가족도 사진과 메시지로 일상을 나눌 수 있도록 돕습니다.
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
