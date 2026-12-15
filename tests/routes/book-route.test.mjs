// Route check for /book (R-2): served with 200 and a /book canonical, with or
// without a non-default search param. Needs a production build first
// (npm run build), then: npm run test:routes
import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const port = 4300 + Math.floor(Math.random() * 500);
const base = `http://127.0.0.1:${port}`;
/** @type {import("node:child_process").ChildProcess | undefined} */
let server;

before(async () => {
  assert.ok(existsSync(".vercel/output"), "run npm run build first (.vercel/output is missing)");
  server = spawn(
    "node_modules/.bin/vite",
    ["preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"],
    {
      stdio: "ignore",
    },
  );
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(base + "/");
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error("vite preview did not start");
});

after(() => server?.kill());

for (const path of ["/book", "/book?vehicle=small"]) {
  test(`${path} returns 200 with the /book canonical`, async () => {
    const res = await fetch(base + path, { redirect: "manual" });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/glossrow\.zighresume\.com\/book"\/?>/,
    );
  });
}
