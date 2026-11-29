const test = require("node:test");
const assert = require("node:assert");
const app = require("../index.js");

test("finds links in text", () => {
  assert.deepStrictEqual(app.findLinks("see https://example.com and http://news.example.org/c?d=1 now"), [
    "https://example.com",
    "http://news.example.org/c?d=1",
  ]);
  assert.deepStrictEqual(app.findLinks("no links here"), []);
});

test("checks a single link", () => {
  assert.strictEqual(app.isLink("https://github.com/owner/repo"), true);
  assert.strictEqual(app.isLink("not a link"), false);
});

test("pads ticket ids", () => {
  assert.strictEqual(app.ticketId(42), "T-000042");
});

test("counts posts per author", () => {
  const posts = [{ author: "ana" }, { author: "ben" }, { author: "ana" }];
  assert.deepStrictEqual(app.summarise(posts), { ana: 2, ben: 1 });
});

test("says how old a date is", () => {
  assert.strictEqual(app.age("2026-01-01", "2026-03-01"), "2 months ago");
});

test("reads timeouts", () => {
  assert.strictEqual(app.timeout("2h"), 7200000);
});

test("reads a browser", () => {
  const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
  assert.deepStrictEqual(app.browser(ua), { family: "Chrome", major: "120", os: "Windows" });
});

test("makes unique ids", () => {
  assert.notStrictEqual(app.newId(), app.newId());
});

test("reads options", () => {
  assert.deepStrictEqual(app.options(["--dry", "--limit", "5", "file.txt"]), { _: ["file.txt"], dry: true, limit: 5 });
});
