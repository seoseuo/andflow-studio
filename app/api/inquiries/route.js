import { createHash } from "node:crypto";
import inquiry from "../../../features/inquiry/request.cjs";
export const runtime = "nodejs";
const attempts = new Map();
const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export async function POST(request) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    origin !== new URL(request.url).origin &&
    origin !== process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  )
    return json({ error: "허용되지 않은 요청입니다." }, 403);
  if (Number(request.headers.get("content-length")) > 40000)
    return json({ error: "입력 내용이 너무 큽니다." }, 413);
  let body;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 40000)
      return json({ error: "입력 내용이 너무 큽니다." }, 413);
    body = inquiry.validateInquiry(JSON.parse(raw));
  } catch (error) {
    return json(
      {
        error:
          error instanceof SyntaxError
            ? "요청 형식을 확인해 주세요."
            : error.message,
      },
      400,
    );
  }
  const { RESEND_API_KEY, INQUIRY_FROM_EMAIL, INQUIRY_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_FROM_EMAIL || !INQUIRY_TO_EMAIL)
    return json(
      {
        error:
          "현재 문의 발송을 준비 중입니다. andflow.studio.dev@gmail.com으로 문의해 주세요.",
      },
      503,
    );
  const now = Date.now();
  for (const [key, value] of attempts)
    if (now - value.time > 60000) attempts.delete(key);
  const key = createHash("sha256")
    .update(body.fields.email.toLowerCase())
    .digest("hex");
  const previous = attempts.get(key);
  if (previous && previous.count >= 5)
    return json({ error: "요청이 많습니다. 1분 후 다시 시도해 주세요." }, 429);
  attempts.set(key, {
    time: previous?.time || now,
    count: (previous?.count || 0) + 1,
  });
  // Derive an idempotent provider key from the validated content. Price is always recalculated on the server.
  const digest = createHash("sha256")
    .update(JSON.stringify(body))
    .digest("hex");
  const receiptId = `AF-${digest.slice(0, 12).toUpperCase()}`;
  const document = inquiry.createRequestDocument(
    body,
    receiptId,
    body.submittedAt,
  );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `inquiry-${digest}`,
      },
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL,
        to: [INQUIRY_TO_EMAIL],
        reply_to: body.fields.email,
        subject: `[ANDFLOW 견적 요청] ${receiptId}`,
        text: `접수번호: ${receiptId}\n프로젝트: ${body.fields.project || body.fields.name}\n문의 내용 및 선택 내역은 첨부한 견적 요청서를 확인해 주세요.`,
        attachments: [
          {
            filename: `${receiptId}.html`,
            content: Buffer.from(document).toString("base64"),
          },
        ],
      }),
    });
    if (!response.ok) throw new Error("delivery");
    return json({ receiptId });
  } catch {
    return json(
      {
        error:
          "요청서를 보내지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도해 주세요.",
      },
      502,
    );
  }
}
