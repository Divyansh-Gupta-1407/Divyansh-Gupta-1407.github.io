import assert from "node:assert/strict";
import { test } from "node:test";
import { at, END, KEY_MOMENTS, LEASE, momentAt, REST } from "./scenario.ts";

const seconds = Array.from({ length: END + 1 }, (_, t) => t);

test("example times obey ForgeFlow's defaults", () => {
  assert.equal(at.renewA - at.claimA, 10);
  assert.equal(at.expire, at.renewA + LEASE);
  assert.ok(at.sweep - at.expire <= 10);
  const delay = at.due - at.sweep;
  assert.ok(delay >= 1 && delay <= 3);
  assert.equal(at.renewB - at.claimB, 10);
  assert.ok(at.doneB < at.claimB + LEASE);
});

test("the attempt number never goes down and rises only when a worker claims", () => {
  for (const t of seconds.slice(1)) {
    const before = momentAt(t - 1).row;
    const now = momentAt(t).row;
    assert.ok(now.attempt >= before.attempt);
    if (now.attempt > before.attempt) assert.deepEqual([now.status, t], ["running", at.claimB]);
  }
});

test("only a running job has a lease, and it is never negative", () => {
  for (const t of seconds) {
    const { status, lease, worker } = momentAt(t).row;
    assert.equal(lease !== "null", status === "running", `second ${t}`);
    if (status === "running") assert.notEqual(worker, "null");
    assert.doesNotMatch(lease, /-/);
  }
});

test("the late write changes nothing", () => {
  const before = momentAt(at.wakeA - 1).row;
  const after = momentAt(at.wakeA).row;
  assert.deepEqual({ ...after, lease: "" }, { ...before, lease: "" });
});

test("key moments are in order and end with success", () => {
  assert.deepEqual(KEY_MOMENTS, KEY_MOMENTS.toSorted((a, b) => a - b));
  assert.equal(momentAt(KEY_MOMENTS.at(-1)!).row.status, "succeeded");
  assert.equal(momentAt(REST).row.status, "succeeded");
});
