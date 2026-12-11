import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { strona, TRENINGI } from "../src/index.js";

test("strona pokazuje każdy trening", () => {
  const html = strona(TRENINGI);
  assert.match(html, /2026-12-08 · bieg · 32 min/);
  assert.match(html, /2026-12-10 · rower · 55 min/);
});

test("strona pokazuje sumę minut pod listą", async () => {
  assert.match(strona(TRENINGI), /<\/ul><p id="suma">Suma: 87 min<\/p>/);
  assert.match(strona([{ data: "2026-12-11", rodzaj: "pływanie", minuty: 40 }]), /Suma: 40 min/);
  assert.match(strona([]), /Suma: 0 min/);
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/"));
  assert.equal(odpowiedz.status, 200);
  assert.match(await odpowiedz.text(), /Suma: 87 min/);
});

test("punkt zdrowia odpowiada ok", async () => {
  const odpowiedz = await worker.fetch(new Request("https://przyklad.invalid/zdrowie"));
  assert.equal(odpowiedz.status, 200);
  assert.equal(await odpowiedz.text(), "ok");
});
