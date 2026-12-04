const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
function loadRoute(
  env = {},
  fetch = async () => new Response("{}", { status: 200 }),
) {
  const source =
    fs
      .readFileSync("app/api/inquiries/route.js", "utf8")
      .replace(
        /import \{ createHash \} from ['"]node:crypto['"];?/,
        "const { createHash } = require('node:crypto');",
      )
      .replace(
        /import inquiry from ['"]\.\.\/\.\.\/\.\.\/features\/inquiry\/request\.cjs['"];?/,
        "const inquiry = require('../features/inquiry/request.cjs');",
      )
      .replaceAll("export ", "") + "\nmodule.exports = { POST };";
  const context = {
    require,
    Response,
    URL,
    Buffer,
    AbortSignal,
    Date,
    Map,
    process: { env },
    fetch,
    module: { exports: {} },
  };
  vm.runInNewContext(source, context);
  return context.module.exports.POST;
}
const body = () => ({
  requestId: "12345678-1234-1234-1234-123456789012",
  submittedAt: "2026-12-02T00:00:00.000Z",
  fields: {
    type: "individual",
    name: "QA",
    email: "qa@example.com",
    purpose: "test",
    consent: "yes",
  },
  selection: { package: "cms", features: ["search"] },
});
const request = (data) =>
  new Request("http://localhost/api/inquiries", {
    method: "POST",
    headers: { origin: "http://localhost", "content-type": "application/json" },
    body: JSON.stringify(data),
  });
const env = {
  RESEND_API_KEY: "test-only",
  INQUIRY_FROM_EMAIL: "test@example.com",
  INQUIRY_TO_EMAIL: "operator@example.com",
};
test("unconfigured email fails explicitly instead of showing false success", async () => {
  const response = await loadRoute()(request(body()));
  assert.equal(response.status, 503);
});
test("delivery builds attachment and stable idempotency on retries", async () => {
  const sent = [];
  const post = loadRoute(env, async (url, options) => {
    sent.push(options);
    return new Response('{"id":"mock"}', { status: 200 });
  });
  const first = await post(request(body()));
  const second = await post(request(body()));
  assert.equal(first.status, 200);
  assert.deepEqual(await first.json(), await second.json());
  assert.equal(
    sent[0].headers["Idempotency-Key"],
    sent[1].headers["Idempotency-Key"],
  );
  assert.equal(sent[0].body, sent[1].body);
  const mail = JSON.parse(sent[0].body);
  assert.equal(mail.to[0], "operator@example.com");
  assert.equal(mail.reply_to, "qa@example.com");
  assert.ok(
    Buffer.from(mail.attachments[0].content, "base64")
      .toString()
      .includes("990,000원"),
  );
});
test("provider failures allow retry and repeated submissions are limited", async () => {
  const post = loadRoute(env, async () => new Response("{}", { status: 500 }));
  assert.equal((await post(request(body()))).status, 502);
  for (let i = 0; i < 4; i++) await post(request(body()));
  assert.equal((await post(request(body()))).status, 429);
});
