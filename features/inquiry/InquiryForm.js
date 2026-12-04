"use client";
import { useEffect, useState } from "react";
export default function InquiryForm({ selection, onBack }) {
  const [type, setType] = useState("individual");
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [requestId, setRequestId] = useState(null);
  const [purpose, setPurpose] = useState("");
  const [purposeEdited, setPurposeEdited] = useState(false);
  useEffect(() => {
    if (!purposeEdited)
      setPurpose(selection.purpose || selection.additionalRequest || "");
  }, [selection.purpose, selection.additionalRequest, purposeEdited]);
  async function submit(event) {
    event.preventDefault();
    if (status.state === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const attempt = requestId || {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
    };
    setRequestId(attempt);
    setStatus({
      state: "sending",
      message: "요청서를 생성하고 전송하고 있습니다.",
    });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: attempt.id,
          submittedAt: attempt.submittedAt,
          selection,
          fields,
        }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.error || "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
        );
      setStatus({
        state: "success",
        message: `견적 요청을 보냈습니다. 접수번호: ${result.receiptId}`,
      });
    } catch (error) {
      setStatus({ state: "error", message: error.message });
    }
  }
  return (
    <section className="inquiry-form" aria-labelledby="inquiry-title">
      <h2 id="inquiry-title">문의자 정보</h2>
      <p>선택 내역과 작성하신 요청을 함께 전달합니다.</p>
      <form
        onSubmit={submit}
        onChange={() => {
          if (status.state !== "sending") setRequestId(null);
        }}
      >
        <fieldset
          disabled={status.state === "sending" || status.state === "success"}
        >
          <legend className="visually-hidden">공통 문의 정보</legend>
          <label>
            의뢰 유형 *
            <select
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="individual">개인</option>
              <option value="company">기업</option>
              <option value="brand">브랜드</option>
            </select>
          </label>
          <label>
            {type === "individual" ? "개인명" : "기업·브랜드명"} *
            <input
              name="name"
              required
              maxLength={100}
              autoComplete="organization"
            />
          </label>
          {type !== "individual" && (
            <label>
              담당자명 *
              <input
                name="manager"
                required
                maxLength={100}
                autoComplete="name"
              />
            </label>
          )}
          <label>
            회신 이메일 *
            <input
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
            />
          </label>
          <label>
            연락처 (선택)
            <input type="tel" name="phone" maxLength={40} autoComplete="tel" />
          </label>
          <label>
            기존 사이트 URL (선택)
            <input type="url" name="url" maxLength={500} />
          </label>
          <label>
            프로젝트명 (선택)
            <input name="project" maxLength={150} />
          </label>
          <label>
            제작 목적·추가 설명 *
            <textarea
              name="purpose"
              required
              maxLength={5000}
              value={purpose}
              onChange={(event) => {
                setPurposeEdited(true);
                setPurpose(event.target.value);
              }}
              rows={5}
            />
          </label>
          <label>
            예상 예산 (선택·미정 가능)
            <input name="budget" maxLength={100} />
          </label>
          <label>
            희망 오픈일 (선택·미정 가능)
            <input name="schedule" maxLength={100} />
          </label>
          <p className="privacy-notice">
            문의 답변을 위해 이름, 이메일 및 입력하신 프로젝트 정보를
            수집합니다. 연락처 등 선택 항목은 입력한 경우에만 수집합니다. 목적
            달성 후 1년 이내 파기하며, 동의를 거부할 수 있으나 문의 접수는
            어렵습니다.
          </p>
          <label className="consent">
            <input type="checkbox" name="consent" value="yes" required />
            개인정보 수집·이용에 동의합니다. *
          </label>
          <div className="form-actions">
            <button type="button" className="pill secondary" onClick={onBack}>
              선택 내역 수정
            </button>
            <button className="pill" type="submit">
              견적 요청 보내기
            </button>
          </div>
        </fieldset>
        <p
          role={status.state === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
        {status.state === "error" && (
          <p>
            입력 내용을 유지했습니다. 설정 또는 연결 확인 후 다시 보내실 수
            있습니다.
          </p>
        )}
      </form>
    </section>
  );
}
