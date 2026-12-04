const { calculateEstimate, formatWon } = require("../estimate/calculate.cjs");
const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
function validateInquiry(body) {
  if (
    !body ||
    typeof body !== "object" ||
    !/^[a-f0-9-]{36}$/i.test(body.requestId || "")
  )
    throw new Error("올바르지 않은 접수 요청입니다.");
  if (
    typeof body.submittedAt !== "string" ||
    !Number.isFinite(Date.parse(body.submittedAt))
  )
    throw new Error("접수일시를 확인해 주세요.");
  const fields = body.fields;
  const selection = body.selection;
  if (!fields || !selection || typeof selection !== "object")
    throw new Error("문의 정보를 확인해 주세요.");
  const clean = {};
  for (const key of [
    "type",
    "name",
    "manager",
    "email",
    "phone",
    "url",
    "project",
    "purpose",
    "budget",
    "schedule",
    "consent",
  ]) {
    const limit = key === "purpose" ? 5000 : key === "url" ? 500 : 254;
    if (
      fields[key] != null &&
      (typeof fields[key] !== "string" || fields[key].length > limit)
    )
      throw new Error("입력 항목의 길이를 확인해 주세요.");
    clean[key] = (fields[key] || "").trim();
  }
  if (
    !["individual", "company", "brand"].includes(clean.type) ||
    !clean.name ||
    !clean.purpose ||
    clean.consent !== "yes" ||
    (clean.type !== "individual" && !clean.manager)
  )
    throw new Error("필수 항목과 개인정보 동의를 확인해 주세요.");
  if (
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(clean.email) ||
    /[\r\n]/.test(clean.email)
  )
    throw new Error("회신 이메일을 확인해 주세요.");
  if (clean.url && !/^https?:\/\//i.test(clean.url))
    throw new Error("사이트 주소는 http 또는 https로 입력해 주세요.");
  for (const key of ["additionalRequest", "purpose", "users", "requirements"])
    if (
      selection[key] != null &&
      (typeof selection[key] !== "string" || selection[key].length > 5000)
    )
      throw new Error("프로젝트 설명의 길이를 확인해 주세요.");
  if (
    selection.package === "business" &&
    ["purpose", "users", "requirements"].some((key) => !selection[key]?.trim())
  )
    throw new Error("서비스 목적·주요 사용자·필요 기능을 입력해 주세요.");
  return {
    submittedAt: new Date(body.submittedAt).toISOString(),
    fields: clean,
    selection,
    quote: calculateEstimate(selection),
  };
}
function createRequestDocument(
  { fields, selection, quote },
  receiptId,
  submittedAt,
) {
  const row = (label, value) =>
    `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`;
  const rows = Object.entries({
    접수번호: receiptId,
    접수일시: submittedAt,
    "의뢰 유형": fields.type,
    "개인·기업·브랜드명": fields.name,
    담당자: fields.manager,
    "회신 이메일": fields.email,
    연락처: fields.phone,
    "기존 사이트": fields.url,
    프로젝트명: fields.project,
    "제작 목적·설명": fields.purpose,
    예산: fields.budget,
    "희망 일정": fields.schedule,
    "서비스 목적": selection.purpose,
    "주요 사용자": selection.users,
    "필요 기능": selection.requirements,
    "추가 기능 문의": selection.additionalRequest,
  })
    .map(([label, value]) => row(label, value))
    .join("");
  return `<!doctype html><html lang="ko"><meta charset="utf-8"><title>ANDFLOW 견적 요청서</title><style>body{font:16px sans-serif;max-width:900px;margin:40px auto;padding:20px;color:#172322}table{width:100%;border-collapse:collapse}th,td{padding:12px;border:1px solid #ccc;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}th{width:25%}h1{color:#007f7b}</style><h1>ANDFLOW 견적 요청서</h1><p>확정 견적서가 아닙니다. 상담 후 최종 범위와 금액을 확정합니다.</p><table>${rows}</table><h2>선택 내역</h2><table><tr><th>항목</th><th>수량</th><th>단가</th><th>금액</th></tr>${quote.items.map((item) => `<tr><td>${escapeHtml(item.label)}${item.startingAt ? " (시작가)" : ""}</td><td>${item.quantity}</td><td>${formatWon(item.unitPrice)}</td><td>${formatWon(item.amount)}</td></tr>`).join("")}</table><p>예상 제작비: ${quote.total === null ? "상담 후 견적" : formatWon(quote.total)}</p><p>월 유지보수: ${escapeHtml(quote.plan)} · ${formatWon(quote.monthly)} (제작비 합산 제외)</p><p>${escapeHtml(quote.consultation.join(" · "))}</p><p>부가세, 도메인·호스팅·서버·DB·유료 API 등 외부 이용료 별도. 신규 개발·DB 구조 변경·대량 데이터 작업 별도. 유지보수 1회 작업량·점검 주기·응답 기준은 계약 전 협의합니다.</p></html>`;
}
module.exports = { validateInquiry, createRequestDocument };
