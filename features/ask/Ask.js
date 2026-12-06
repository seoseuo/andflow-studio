"use client";

import { useRef, useState } from "react";
import { contact } from "../../config/site";
import SiteFooter from "../shared/SiteFooter";

export default function Ask() {
  const nextFeatureId = useRef(1);
  const [features, setFeatures] = useState([{ id: 0, value: "" }]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", project: "", idea: "", reference: "", budget: "", schedule: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const update = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const updateFeature = (id, value) => setFeatures((previous) => previous.map((item) => item.id === id ? { ...item, value } : item));
  const addFeature = () => setFeatures((previous) => [...previous, { id: nextFeatureId.current++, value: "" }]);
  const removeFeature = (id) => setFeatures((previous) => previous.filter((item) => item.id !== id));

  async function sendInquiry(event) {
    event.preventDefault();
    const lines = [
      `이름: ${form.name}`,
      `이메일: ${form.email}`,
      `전화번호: ${form.phone.trim() || "미입력"}`,
      `회사·프로젝트·브랜드·개인 이름: ${form.project}`,
      "",
      "만들고 싶은 것",
      form.idea,
      "",
      "생각해 둔 기능",
      ...features.map((item) => item.value.trim()).filter(Boolean).map((value, index) => `${index + 1}. ${value}`),
      "",
      `레퍼런스 링크: ${form.reference.trim() || "없음"}`,
      "",
      `예산: ${form.budget || "미정"}`,
      `희망 일정: ${form.schedule || "미정"}`,
    ];
    setSending(true);
    setStatus("");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          _cc: form.email.trim(),
          _subject: `[ANDFLOW 맞춤 제작 문의] ${form.project.trim()}`,
          _captcha: "false",
          message: lines.join("\n"),
        }),
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) throw new Error("send failed");
      setStatus("문의가 접수되었습니다. 입력하신 이메일을 확인해 주세요.");
    } catch {
      setStatus("전송하지 못했습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <header className="ask-header">
        <a href="/" aria-label="ANDFLOW.studio 처음으로"><img src="/andflow-logo.svg" alt="ANDFLOW.studio" /></a>
        <a className="ask-back" href="/services/">Custom Works로 돌아가기 <span aria-hidden="true">↗</span></a>
      </header>
      <main className="ask-main">
        <div className="ask-intro">
          <h1>떠오른 생각부터<br />편하게 들려주세요.</h1>
          <p>정교한 문서 대신 떠오른 생각을 편하게 들려주세요. 내용을 함께 정리하고 설계해, 필요한 범위와 견적을 제안합니다.</p>
        </div>
        <div className="ask-layout">
          <form className="ask-form" onSubmit={sendInquiry}>
            <section className="ask-block" aria-labelledby="ask-about-title">
              <h2 id="ask-about-title"><span>01 ·</span> 어떤 생각을 하고 계신가요?</h2>
              <label className="ask-field">회사·프로젝트·브랜드 또는 개인 이름 <span className="ask-required">필수</span>
                <input required value={form.project} onChange={(event) => update("project", event.target.value)} placeholder="해당하는 이름을 적어주세요" maxLength={100} />
              </label>
              <label className="ask-field">만들고 싶은 것 <span className="ask-required">필수</span>
                <textarea required value={form.idea} onChange={(event) => update("idea", event.target.value)} placeholder="누가 어떤 상황에서 쓰게 될지 편하게 적어주세요." rows={5} maxLength={1500} />
              </label>
              <div className="ask-field">
                <span className="ask-field-title">원하는 기능 <span>선택</span></span>
                <p className="ask-help">생각나는 것만 한 줄씩 적어주세요. 나중에 함께 정리해도 됩니다.</p>
                <div className="ask-feature-list">
                  {features.map((item, index) => (
                    <div className="ask-feature-row" key={item.id}>
                      <label className="visually-hidden" htmlFor={`ask-feature-${item.id}`}>원하는 기능 {index + 1}</label>
                      <input id={`ask-feature-${item.id}`} value={item.value} onChange={(event) => updateFeature(item.id, event.target.value)} placeholder="예: 회원이 사진을 올릴 수 있으면 좋겠어요" maxLength={160} />
                      {features.length > 1 && <button type="button" className="ask-remove" onClick={() => removeFeature(item.id)} aria-label={`기능 ${index + 1} 삭제`}>×</button>}
                    </div>
                  ))}
                </div>
                <button className="ask-add" type="button" onClick={addFeature}><span aria-hidden="true">＋</span> 기능 한 줄 추가</button>
              </div>
              <label className="ask-field">레퍼런스 링크 <span>선택</span>
                <input type="url" value={form.reference} onChange={(event) => update("reference", event.target.value)} placeholder="https://example.com" maxLength={500} />
              </label>
            </section>
            <section className="ask-block" aria-labelledby="ask-plan-title">
              <h2 id="ask-plan-title"><span>02 ·</span> 예산 및 일정</h2>
              <fieldset className="ask-choice-group">
                <legend>예산 <span className="ask-required">필수</span></legend>
                <div className="ask-choices">
                  {["30만원 이내", "50만원 이내", "100만원 이내", "200만원 이내"].map((value) => (
                    <label className="ask-choice" key={value}><input required type="radio" name="budget" value={value} checked={form.budget === value} onChange={() => update("budget", value)} /><span>{value}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="ask-choice-group">
                <legend>희망 일정 <span>선택</span></legend>
                <div className="ask-choices">
                  {["가능한 빨리", "1개월 이내", "1~3개월", "아직 미정"].map((value) => (
                    <label className="ask-choice" key={value}><input type="radio" name="schedule" value={value} checked={form.schedule === value} onChange={() => update("schedule", value)} /><span>{value}</span></label>
                  ))}
                </div>
              </fieldset>
            </section>
            <section className="ask-block" aria-labelledby="ask-contact-title">
              <h2 id="ask-contact-title"><span>03 ·</span> 답장을 받을 곳을 알려주세요.</h2>
              <div className="ask-two-columns">
                <label className="ask-field">이름 <span className="ask-required">필수</span><input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="성함" maxLength={80} /></label>
                <label className="ask-field">이메일 <span className="ask-required">필수</span><input required type="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" maxLength={120} /></label>
                <label className="ask-field">전화번호 <span>선택</span><input type="tel" autoComplete="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="010-0000-0000" maxLength={30} /></label>
              </div>
            </section>
            <div className="ask-submit">
              <button type="submit" disabled={sending}>{sending ? "전송 중..." : "문의하기"} <span aria-hidden="true">↗</span></button>
              <p>버튼을 누르면 입력하신 이메일과 ANDFLOW.studio로 문의 내용이 전송됩니다.</p>
              <p className="ask-status" role="status" aria-live="polite">{status}</p>
            </div>
          </form>
          <aside className="ask-workflow" aria-labelledby="ask-workflow-title">
            <h2 id="ask-workflow-title">문의부터 다음 단계까지</h2>
            <ol>
              <li><span>01</span><div><h3>요청을 남겨주세요</h3><p>아이디어와 필요한 내용을 편하게 적어 보내주세요.</p></div></li>
              <li><span>02</span><div><h3>내용을 검토합니다</h3><p>목적과 예산, 필요한 기능을 확인합니다.</p></div></li>
              <li><span>03</span><div><h3>24시간 이내 연락드립니다</h3><p>검토 후 이메일로 다음 단계와 상담 일정을 안내합니다.</p></div></li>
            </ol>
          </aside>
        </div>
      </main>
      <SiteFooter theme="light" />
    </>
  );
}
