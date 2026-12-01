import Script from 'next/script';
import SiteFooter from '../shared/SiteFooter';
import { features, additionalFeatures, prices, maintenance, formatWon } from './data';
import pricing from './pricing.json';
import CounterOption from './components/CounterOption';

export default function Estimate() {
  return <>
    <header className="estimate-header">
<a className="estimate-back" href="/services/">← Services로 돌아가기</a>
  <a className="estimate-logo" href="/" aria-label="ANDFLOW.studio 처음으로"><img className="header-logo" src="/andflow-logo.svg" alt="ANDFLOW.studio" /></a>
</header>
    <main className="estimate-main">
<div className="estimate-layout">
    <div className="estimate-intro">          
    </div>

    <form id="estimate-form">
      <div className="estimate-base">
        <div><h2>웹사이트 제작</h2><p>기본 디자인 3종 중 선택 · 3페이지 · 반응형 · 배포 포함</p></div>
        <strong>{formatWon(prices.base)}</strong>
      </div>

      <fieldset className="estimate-options">
        <legend><span>01</span> 페이지 개수 및 디자인</legend>
        <CounterOption name="pages" title="추가 페이지" description={`1페이지당 +${formatWon(prices.page)}`} />
        <div className="option-stack" role="radiogroup" aria-label="디자인 선택">
          <label className="option-card choice-card"><input type="radio" name="design" value="base" defaultChecked /><span className="option-copy"><span className="option-title">기본 디자인</span><span className="option-description">준비된 3종 중 선택</span></span><span className="option-price">포함</span></label>
          <label className="option-card choice-card"><input type="radio" name="design" value="provided" /><span className="option-copy"><span className="option-title">다른 디자인 적용</span><span className="option-description">제공된 디자인 기준</span></span><span className="option-price">+{formatWon(prices.providedDesign)}</span></label>
          <label className="option-card choice-card"><input type="radio" name="design" value="custom" /><span className="option-copy"><span className="option-title">맞춤 디자인 제작</span><span className="option-description">기본 3페이지 · 추가 1페이지당 +{formatWon(prices.customExtraPage)}</span></span><span className="option-price">+{formatWon(prices.customDesign)}</span></label>
        </div>
      </fieldset>

      <fieldset className="estimate-options">
        <legend><span>02</span> 페이지 효과</legend>
        <div className="feature-grid">
          <CounterOption name="animation" title="애니메이션" description={`1건당 +${formatWon(prices.animation)}`} />
          <CounterOption name="interaction" title="인터랙션" description={`1건당 +${formatWon(prices.interaction)}`} />
          {features.map(({ value, title, description, price }) => <label className="option-card choice-card" key={value}>
            <input type="checkbox" name="feature" value={value} />
            <span className="option-copy"><span className="option-title">{title}</span>{description && <span className="option-description">{description}</span>}</span>
            <span className="option-price">{price}</span>
          </label>)}
        </div>
      </fieldset>

      <fieldset className="estimate-options">
        <legend><span>03</span> 기능 추가</legend>
        <div className="feature-grid">
          {additionalFeatures.map(({ value, title, description, price }) => <label className="option-card choice-card" key={value}>
            <input type="checkbox" name="feature" value={value} />
            <span className="option-copy"><span className="option-title">{title}</span>{description && <span className="option-description">{description}</span>}</span>
            <span className="option-price">{price}</span>
          </label>)}
        </div>
      </fieldset>

      <fieldset className="estimate-options maintenance-options">
        <legend><span>04</span> 월 운영 · 유지보수</legend>
        
        <div className="maintenance-choice-grid">
          <label className="option-card maintenance-choice"><input type="radio" name="maintenance" value="basic" /><span className="option-copy"><span className="option-title">Basic</span><span className="option-description">점검 · 단순 수정 월 2회</span><span className="plan-preview" data-plan-preview="basic">월 {formatWon(maintenance.basic.introduction)}</span></span></label>
          <label className="option-card maintenance-choice recommended-plan"><input type="radio" name="maintenance" value="standard" defaultChecked /><span className="option-copy"><span className="option-title">Standard</span><span className="option-description">점검 · 단순 수정 월 4회</span><span className="plan-preview" data-plan-preview="standard">월 {formatWon(maintenance.standard.introduction)}</span></span></label>
          <label className="option-card maintenance-choice"><input type="radio" name="maintenance" value="pro" /><span className="option-copy"><span className="option-title">Pro</span><span className="option-description">점검 · 단순 수정 월 8회 · 경미한 UI 개선</span><span className="plan-preview" data-plan-preview="pro">월 {formatWon(maintenance.pro.introduction)}</span></span></label>
        </div>
      </fieldset>
    </form>

    <section className="estimate-summary" aria-labelledby="summary-title">
      <div className="summary-heading"><h2 id="summary-title">예상 제작비</h2><div><span>최소</span> <output id="estimate-total" aria-live="polite">{formatWon(prices.base)}</output></div></div>
      <p className="summary-monthly"><span id="estimate-monthly">월 운영비 {formatWon(maintenance.standard.introduction)}부터 · Standard</span><span id="estimate-type"></span></p>
      <p className="summary-consultation" id="estimate-consultation" hidden>선택한 백엔드 기능은 스펙 문의 후 진행하며, 위 제작비에 포함되지 않습니다.</p>
      <p className="summary-breakdown" id="estimate-breakdown"></p>
    
      <h3 id="estimate-notes-title">안내 사항</h3>
      <div style={{ fontSize: '12px' }}>
      <p>예상 금액은 부가세 별도 시작가입니다. 제작 중 수정은 횟수 제한 없이 요청하실 수 있으며, 추가 페이지·기능 등 작업 범위가 달라지면 일정과 비용을 사전에 안내합니다. <br/>
      상세 범위에 따라 최종 견적이 달라질 수 있습니다. 유지보수의 단순 수정은 기존 문구·이미지 교체와 제공받은 콘텐츠 게시 기준이며 신규 제작은 별도입니다.<br/>
      소개형 사이트의 기본 호스팅은 월 운영비에서 추가됩니다. 기능형 사이트의 서버·DB 이용료, 도메인, 유료 서비스, 초과 트래픽 및 PG사 가입비·연관리비·결제 수수료는 별도입니다.</p>
      </div>
    </section>

  </div>
</main>
    <SiteFooter />
    <script id="estimate-pricing" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricing).replace(/</g, "\\u003c") }} />
    <Script src="/estimate.js" strategy="afterInteractive" />
  </>;
}
