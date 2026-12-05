"use client";
import { useEffect, useState } from "react";
import SiteFooter from "../shared/SiteFooter";
import calculator from "./calculate.cjs";
import QuoteOptions from "./components/QuoteOptions";
const { calculateEstimate, formatWon } = calculator;
const initialSelection = {
  package: "introduction",
  design: "base",
  pages: 0,
  animation: 0,
  interaction: 0,
  threeD: false,
  features: [],
  maintenance: "basic",
  additionalRequest: "",
  purpose: "",
  users: "",
  requirements: "",
};
export default function Estimate() {
  const [selection, setSelection] = useState(initialSelection);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 701px)");
    const chooseDefaultPlan = () => {
      if (desktop.matches)
        setSelection((previous) =>
          previous.maintenance === "none"
            ? { ...previous, maintenance: "basic" }
            : previous,
        );
    };
    chooseDefaultPlan();
    desktop.addEventListener("change", chooseDefaultPlan);
    return () => desktop.removeEventListener("change", chooseDefaultPlan);
  }, []);
  const update = (key, value) =>
    setSelection((previous) => ({ ...previous, [key]: value }));
  const quote = calculateEstimate(selection);
  return (
    <>
      <header className="estimate-header">
        <a className="estimate-back" href="/services/">
          Custom Works로 돌아가기 ↗
        </a>
        <a
          className="estimate-logo"
          href="/"
          aria-label="ANDFLOW.studio 처음으로"
        >
          <img
            className="header-logo"
            src="/andflow-logo.svg"
            alt="ANDFLOW.studio"
          />
        </a>
      </header>
      <main className="estimate-main">
        <div className="estimate-layout">
          <header className="estimate-intro">
            <h1>프로젝트 견적 살펴보기</h1>
            <p>필요한 항목을 고르면 예상 제작비를 확인할 수 있어요. 최종 범위와 금액은 상담 후 확정합니다.</p>
          </header>
          <div>
            <QuoteOptions
              selection={selection}
              update={update}
              changePackage={(key) =>
                setSelection({
                  ...initialSelection,
                  package: key,
                  purpose: selection.purpose,
                  additionalRequest: selection.additionalRequest,
                })
              }
            />
          </div>
          <section className="estimate-summary" aria-labelledby="summary-title">
            <div className="summary-heading">
              <h2 id="summary-title">예상 제작비</h2>
              <output aria-live="polite">
                {quote.total === null
                  ? "상담 후 견적"
                  : `${formatWon(quote.total)}부터`}
              </output>
            </div>
            <p>월 유지보수비: {formatWon(quote.monthly)} (제작비와 별도)</p>
            <ul>
              {quote.items.map((item) => (
                <li key={item.label}>
                  {item.label} × {item.quantity} · {formatWon(item.amount)}
                  {item.startingAt ? "부터" : ""}
                </li>
              ))}
              {quote.consultation.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
            <p>
              부가세 별도 시작가입니다. 도메인·호스팅·서버·DB·유료 API 등 외부
              이용료는 별도이며, 최종 범위와 금액은 상담 후 확정합니다.
            </p>
            <a className="summary-inquiry" href="/contact/">
              문의하기
            </a>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
