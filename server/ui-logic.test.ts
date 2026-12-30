import assert from "node:assert/strict";
import { test } from "node:test";
import { agentCurl, selectedCall } from "../src/logic.ts";

test("the Try it command points at the site the user has open", () => {
  const command = agentCurl("https://deskwarden.example.com");
  assert.match(command, /^curl -X POST https:\/\/deskwarden\.example\.com\/api\/tool-calls /);
  assert.doesNotMatch(command, /127\.0\.0\.1|localhost|8787/);
  assert.match(command, /Bearer \$AGENT_KEY"/, "a placeholder until a key is generated");
  assert.match(agentCurl("https://x.co", "aok_new"), /Bearer aok_new"/);
});

test("a decision goes to the call the operator picked, never to the top one", () => {
  const queue = [{ id: 9 }, { id: 8 }, { id: 7 }];
  assert.equal(selectedCall(queue, 8)?.id, 8);
  assert.equal(selectedCall([{ id: 10 }, ...queue], 8)?.id, 8, "a new call on top does not move the selection");
  assert.equal(selectedCall([{ id: 9 }, { id: 7 }], 8), undefined, "a call that left the queue is not swapped for another");
  assert.equal(selectedCall(queue, null), undefined);
});
