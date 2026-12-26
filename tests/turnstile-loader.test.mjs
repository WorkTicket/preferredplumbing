import { test } from "node:test";
import assert from "node:assert/strict";
import { createTurnstileLoader } from "../public/turnstile-loader.mjs";
function fixture(timeoutMs = 20) {
  const window = {};
  const scripts = [];
  const document = {
    createElement() {
      return {
        remove() {
          this.removed = true;
        },
      };
    },
    head: {
      append(s) {
        scripts.push(s);
      },
    },
  };
  return {
    window,
    scripts,
    load: createTurnstileLoader({ window, document, timeoutMs }),
  };
}
test("stalled script fails closed, removes element, and can retry", async () => {
  const { window, scripts, load } = fixture();
  const first = load();
  assert.equal(load(), first);
  assert.equal(scripts.length, 1);
  await assert.rejects(first, /timed out/);
  assert(scripts[0].removed);
  const next = load();
  assert.equal(scripts.length, 2);
  window.turnstile = { ready: (fn) => fn(), render() {} };
  scripts[1].onload();
  assert.equal(await next, window.turnstile);
  assert.equal(await load(), window.turnstile);
});
test("late ready callback cannot overwrite a timed-out attempt", async () => {
  const { window, load } = fixture();
  let late;
  const stale = { ready: (fn) => (late = fn), render() {} };
  window.turnstile = stale;
  await assert.rejects(load(), /timed out/);
  const current = { ready: (fn) => fn(), render() {} };
  window.turnstile = current;
  const retry = load();
  late();
  assert.equal(await retry, current);
  assert.equal(await load(), current);
});
test("script error removes failed script and resets loader", async () => {
  const { scripts, load } = fixture();
  const first = load();
  scripts[0].onerror();
  await assert.rejects(first, /unavailable/);
  assert(scripts[0].removed);
});
