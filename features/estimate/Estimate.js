"use client";
import { useEffect, useState } from "react";
import SiteFooter from "../shared/SiteFooter";
import calculator from "./calculate.cjs";
import QuoteOptions from "./components/QuoteOptions";
import InquiryForm from "../inquiry/InquiryForm";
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
  const [inquiring, setInquiring] = useState(false);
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
  const [businessError, setBusinessError] = useState("");
  const update = (key, value) =>
    setSelection((previous) => ({ ...previous, [key]: value }));
  const quote = calculateEstimate(selection);
  const business = selection.package === "business";
  return (
    <>
      <header className="estimate-header">
        <a className="estimate-back text-link" href="/services/">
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
          <h1 className="visually-hidden">문의</h1>
          <div hidden={inquiring}>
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
            {businessError && !inquiring && <p role="alert">{businessError}</p>}
            {!inquiring && (
              <button
                type="button"
                className="pill summary-inquiry"
                onClick={() => {
                  if (
                    business &&
                    ["purpose", "users", "requirements"].some(
                      (key) => !selection[key].trim(),
                    )
                  ) {
                    setBusinessError(
                      "서비스 목적·주요 사용자·필요 기능을 모두 입력해 주세요.",
                    );
                    document
                      .querySelector(".business-fields textarea:invalid")
                      ?.reportValidity();
                    return;
                  }
                  setBusinessError("");
                  setInquiring(true);
                }}
              >
                문의하기
              </button>
            )}
          </section>
          <div hidden={!inquiring}>
            <InquiryForm
              selection={selection}
              onBack={() => setInquiring(false)}
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
