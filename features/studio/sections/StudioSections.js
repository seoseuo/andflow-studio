import { prices, maintenance, formatWon } from '../../estimate/data';
import SiteFooter from '../../shared/SiteFooter';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';

function Section({ id, title, className, active, hideTitle = false, children }) {
  return <section className={`${className}${active ? ' route-active' : ''}`} id={id} aria-label={title} inert={!active} aria-hidden={active ? undefined : 'true'}>
    {hideTitle ? <h1 className="visually-hidden">{title}</h1> : <SectionTitle>{title}</SectionTitle>}{children}<SiteFooter />
  </section>;
}

function ProjectWork({ id, title, category, label }) {
  return <div className="service-work" id={id}><h2>{title}</h2><div className="projects"><ProjectCard category={category} label={label} /></div></div>;
}

export function AboutSection({ active }) {
  return <Section id="home" title="About" className="hero" active={active} hideTitle>
    <div className="hero-copy"><div className="hero-description"><div className="hero-brand"><img src="/andflow-logo.svg" alt="ANDFLOW.studio" /></div><p className="hero-intro"><b>And, Flow</b><br/>ANDFLOW 는 아이디어가 하나의 결과물에 머무르지 않고<br/>또 다른 시도와 서비스로 이어진다는 의미를 담았습니다.</p><p className="hero-promise">새로운 시작이 누군가의 기억에 닿기까지 여정을 함께하겠습니다.</p></div></div><div className="hero-visual-space" aria-hidden="true" />
  </Section>;
}

export function ProductsSection({ active }) {
  return <Section id="products" title="Products" className="service-page" active={active}>
    <div className="service-content"><p>아이디어를 직접 서비스로 구현하고 운영합니다. 기획부터 개발, 출시 후 개선까지 전 과정을 주도하며 사용자에게 다채로운 DX(Digital Experience)를 전하는 프로덕트를 제작합니다.</p><a className="contact-inquiry-link" href="/contact/">협업 문의하기 <span aria-hidden="true">↗</span></a></div>
    <ProjectWork title="" category="service" label="자체 서비스 프로젝트 상세 보기" /><br/><br/>
  </Section>;
}

export function ServicesSection({ active }) {
  return <Section id="services" title="Services" className="service-page" active={active}>
  
    <div className="service-content"><div className="service-offer" aria-label="제작 기간과 비용"><p className="service-offer-main">제작 기간 <strong className="service-offer-highlight">일주일</strong> · 비용 <strong className="service-offer-highlight">{prices.base % 10000 === 0 ? `${prices.base / 10000}만 원` : formatWon(prices.base)}부터</strong></p><p className="service-offer-care">유지보수 월 {Math.floor(maintenance.basic.introduction / 10000)}만 원대부터</p></div></div>
    <div className="service-actions"><a className="service-detail-link" href="/estimate/"><div className="service-content"><span className="service-link-label">견적 자세히 보기 <span aria-hidden="true">↗</span></span></div></a></div>
    <div className="principles-block"><div className="principles"><p className="principles-intro">직접 클라이언트의 목적과 비즈니스의 맥락을 정확히 이해하고 설계하는 것에서 출발해, 불필요한 과정과 비용은 덜어내고 필요한 기능과 완성도에 집중합니다.</p><div className="principles-grid">
      <article><span className="principle-number">01 ·</span><div><h3>명확한 견적과 비용 안내</h3><p>작업을 시작하기 전 범위와 비용을 명확히 안내하고, 목적과 예산에 맞춰 필요한 기능과 완성도에 집중합니다.</p></div></article>
      <article><span className="principle-number">02 ·</span><div><h3>자유로운 의견 전달과 수정</h3><p>제작 중에는 언제든 의견을 전하실 수 있습니다. 작업 범위가 달라지는 요청은 일정과 비용을 함께 안내합니다.</p></div></article>
      <article><span className="principle-number">03 ·</span><div><h3>투명한 진행 상황 공유</h3><p>진행 과정을 직접 공유하고, 약속한 일정에 맞춰 끝까지 책임지고 완성합니다.</p></div></article>
      <article><span className="principle-number">04 ·</span><div><h3>출시 후에도 이어지는 관리</h3><p>출시 후 필요한 수정은 유지보수 플랜으로 돕습니다. 확장 가능성도 함께 고려하여 설계합니다.</p></div></article>
    </div></div></div>
    <ProjectWork id="services-projects" title="" category="custom" label="맞춤 제작 프로젝트 상세 보기" /><br/><br/>
  </Section>;
}

export function ContactSection({ active }) {
  return <Section id="contact" title="Contact" className="contact" active={active} hideTitle />;
}
