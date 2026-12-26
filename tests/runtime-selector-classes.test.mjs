import { test } from "node:test";
import assert from "node:assert/strict";
import { runtimeSelectorClasses } from "../scripts/runtime-selector-classes.mjs";
const scan = (s) => runtimeSelectorClasses([{ path: "fixture.js", source: s }]);
test("runtime selector scan includes mutations and markup, not query-only selectors", () => {
  const names = scan(
    `document.querySelector('.unused');node.className='one two';node.classList.toggle('open',true);node.classList.add('a','b');node.classList.replace('old','new');node.innerHTML='<b class="new-child">hello</b>';node.setAttribute('class','explicit');`,
  );
  assert.deepEqual([...names].sort(), [
    "a",
    "b",
    "explicit",
    "new",
    "new-child",
    "old",
    "one",
    "open",
    "two",
  ]);
});
test("unsupported runtime class mutation fails closed", () => {
  assert.throws(
    () => scan("node.className=userInput"),
    /Unregistered runtime class mutation/,
  );
  assert.throws(
    () => scan("node.classList.add(dynamicName)"),
    /Unregistered runtime class mutation/,
  );
});
