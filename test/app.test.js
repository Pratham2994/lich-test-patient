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

test("reads more browsers", () => {
  const safari = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15";
  const firefox = "Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0";
  assert.deepStrictEqual(app.browser(safari), { family: "Safari", major: "17", os: "Mac OS X" });
  assert.deepStrictEqual(app.browser(firefox), { family: "Firefox", major: "121", os: "Linux" });
  assert.deepStrictEqual(app.browser(""), { family: "Other", major: "0", os: "Other" });
});

test("labels visitors", () => {
  const iphone =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1";
  const bot = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
  assert.deepStrictEqual(app.visitor(iphone), { device: "iPhone", label: "Mobile Safari 17.2.0 / iOS 17.2.0" });
  assert.deepStrictEqual(app.visitor(bot), { device: "Spider", label: "Googlebot 2.1.0 / Other 0.0.0" });
});

test("makes unique ids", () => {
  assert.notStrictEqual(app.newId(), app.newId());
});

test("reads options", () => {
  assert.deepStrictEqual(app.options(["--dry", "--limit", "5", "file.txt"]), { _: ["file.txt"], dry: true, limit: 5 });
});
