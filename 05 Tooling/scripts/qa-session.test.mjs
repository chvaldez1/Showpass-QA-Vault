import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  statSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { run } from "./qa-session.mjs";

const now = Date.parse("2026-12-19T20:46:00-05:00");
const note = "03 Test Cases/Hold.md#TC-04";
const later = "03 Test Cases/Link.md#TC-03";
function setup(t) {
  const root = mkdtempSync(join(tmpdir(), "qa-session-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "03 Test Cases"));
  for (const ref of [note, later]) {
    const [path, anchor] = ref.split("#");
    writeFileSync(
      join(root, path),
      '> <a id="' + anchor + '"></a>\n## ' + anchor + " · Hold\nMention TC-07"
    );
  }
  const qa = (...args) => run(["dec19", ...args], root, now);
  qa("start", "beta", "1859-qa-cad", "candidate-1", "Canada/Eastern");
  qa("use", "buyer", "public", "buyer1", "in", "iab");
  return { qa, root };
}

test("same hold and assertion combine across PRs without erasing the original blocker", (t) => {
  const { qa } = setup(t);
  qa("result", "web-13062", "hold-1", "expiry", "blocked", note);
  qa("result", "frontend-8382", "hold-1", "expiry", "passed", later);
  qa("result", "web-13062", "hold-1", "job-status", "unrun", note);
  const [buyer, job] = qa("status").results;
  assert.equal(buyer.resolvedGap, true);
  assert.equal(buyer.hasRetryPass, false);
  assert.deepEqual(
    buyer.history.map((x) => x.note),
    [note, later]
  );
  assert.equal(buyer.latest, "passed");
  assert.equal(job.latest, "unrun");
  assert.equal(job.lastObserved, undefined);
});
test("preserve failures and distinguish unexecuted retries", (t) => {
  const { qa } = setup(t);
  for (const outcome of ["failed", "passed", "blocked"])
    qa("result", "pr", "one", "price", outcome, note);
  const [row] = qa("status").results;
  assert.equal(row.hadFailure, true);
  assert.equal(row.hasRetryPass, true);
  assert.equal(row.latest, "blocked");
  assert.equal(row.lastObserved, "passed");
});
test("session, route, actor, login state, surface and record stay distinct", (t) => {
  const { qa, root } = setup(t);
  for (const context of [
    "buyer public a in iab",
    "seller public a in iab",
    "buyer widget a in iab",
    "buyer public b in iab",
    "buyer public a out iab",
    "buyer public a in playwright",
  ]) {
    qa("use", ...context.split(" "));
    qa("result", "pr", "one", "expiry", "passed", note);
  }
  qa("result", "pr", "two", "expiry", "failed", note);
  assert.equal(qa("brief", "one").results.length, 6);
  assert.equal(qa("status").results.length, 7);
  assert.throws(() => qa("start", "demo", "other", "rev", "UTC"));
  run(["other", "start", "demo", "venue", "candidate-2", "UTC"], root);
  assert.equal(run(["other", "status"], root).results.length, 0);
  assert.equal(run(["--list"], root).length, 2);
});
test("expiry orders checks by instant, never records a pass and requires disposition", (t) => {
  const { qa, root } = setup(t);
  qa("watch", "hold", "stock", "2026-12-19T20:50:00-05:00");
  qa("watch", "hold", "link", "2026-12-20T01:47:00Z");
  assert.deepEqual(
    qa("status").watches.map((w) => w.secondsUntilCheck),
    [60, 240]
  );
  assert.throws(() => qa("watch", "hold", "invalid", "2026-12-19T20:47"));
  assert.throws(() => qa("finish", "hold", "link"));
  const due = run(["dec19", "status"], root, now + 120000);
  assert.equal(due.watches[0].secondsUntilCheck, 0);
  assert.equal(due.results.length, 0);
  qa("result", "pr", "hold", "link", "blocked", note);
  qa("finish", "hold", "link");
  assert.throws(() => qa("close"));
  qa("result", "pr", "hold", "stock", "passed", note);
  qa("finish", "hold", "stock");
  qa("close");
  assert.equal(qa("status").closed, true);
  assert.throws(() => qa("fixture", "one", "GA"));
});
test("decisions stay local, revocation supersedes matching scope, handoff is scoped", (t) => {
  const { qa, root } = setup(t);
  qa("fixture", "comedy", "package-ga-2x");
  qa("fixture", "other", "seating");
  for (const d of ["granted", "revoked"])
    qa("scope", "r1", "comedy", "edit", "draft-only", d);
  assert.deepEqual(
    qa("status").decisions.map((x) => x.decision),
    ["revoked"]
  );
  qa("watch", "comedy", "different", "2026-12-20T02:00:00Z");
  qa("use", "seller", "box-office", "session2", "in", "iab");
  qa("watch", "comedy", "package", "2026-12-20T02:00:00Z");
  qa("fixture", "comedy", "seller-only");
  qa("fixture", "comedy", "package-ga-2x");
  assert.deepEqual(
    qa("brief", "comedy").fixtures
      .filter((f) => f.hint === "comedy/package-ga-2x")
      .map((f) => f.context.actor),
    ["buyer", "seller"]
  );
  qa("result", "pr", "comedy", "package", "passed", note);
  qa("use", "buyer", "public", "buyer1", "in", "iab");
  const packet = qa("handoff", "comedy", "package", "before-save");
  assert.deepEqual(
    packet.fixtures.map((x) => x.hint),
    ["comedy/package-ga-2x"]
  );
  assert.deepEqual(packet.pending, []);
  assert.deepEqual(packet.evidence, []);
  assert.equal(packet.decisions, undefined);
  assert.match(packet.warning, /No authorization/);
  assert.equal(
    statSync(join(root, ".qa-sessions/dec19.jsonl")).mode & 0o777,
    0o600
  );
});
test("reject URLs, path escapes, bad references, symlinks and unknown statuses", (t) => {
  const { qa, root } = setup(t);
  for (const v of [
    "../a",
    "secret",
    "u@example.com",
    "https://beta.showpass.com/",
  ])
    assert.throws(() => qa("fixture", "one", v));
  for (const ref of [
    "03 Test Cases/../file.md#TC-04",
    "03 Test Cases/Hold.md#TC-0",
    "03 Test Cases/Hold.md#TC-07",
    "missing",
  ])
    assert.throws(() => qa("result", "pr", "one", "read", "passed", ref));
  assert.throws(() => qa("result", "pr", "one", "read", "maybe", note));
  assert.throws(() => run(["../escape", "status"], root));
  symlinkSync(
    join(root, "03 Test Cases/Hold.md"),
    join(root, ".qa-sessions/redirect.jsonl")
  );
  assert.throws(() => run(["redirect", "status"], root));
});
