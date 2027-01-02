import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  readdirSync,
  symlinkSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { manual } from "./manual-qa.mjs";
import { run } from "./qa-session.mjs";

function fresh(t) {
  const root = mkdtempSync(join(tmpdir(), "QA vault "));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

test("both command-line tools work from a linked workspace path", (t) => {
  const folder = join(fresh(t), "tools");
  symlinkSync(fileURLToPath(new URL("./", import.meta.url)), folder, "dir");
  for (const name of ["manual-qa.mjs", "qa-session.mjs"]) {
    const help = execFileSync(process.execPath, [join(folder, name), "--help"], { encoding: "utf8" });
    assert.ok(help.trim().length > 0, name);
  }
});

test("empty history needs no bootstrap files or writes", (t) => {
  const root = fresh(t);
  assert.deepEqual(manual(["history", "beta", "venue"], root).matches, []);
  assert.deepEqual(readdirSync(root), []);
  assert.throws(() => manual(["check"], root), /AGENTS.md/);
  assert.throws(() => manual(["resume", "--list", "record"], root));
});

test("the directory links to real reports and keeps other venues out", () => {
  const seats = manual(["find", "reserved seats", "1859-qa-cad"]);
  assert.equal(seats.records[0].record, "651814");
  assert.match(seats.lessons[0].playbook, /Playbooks\/04 /);
  const different = manual(["find", "seats", "other"]);
  assert.deepEqual(different.records, []);
  assert.ok(different.lessons.length);
  assert.deepEqual(manual(["find", "unlistedtopic"]).lessons, []);
});

test("fresh web lookups route manual checks to relevant playbooks and feature notes", () => {

  for (const [topic, expected] of [
    ["resale", "15"], ["payout", "16"], ["exchange", "08"], ["gift card", "07"], ["mailchimp", "19"],
  ]) {
    assert.ok(manual(["find", topic]).lessons.some(({ playbook }) => playbook.includes("/" + expected + " ")));
  }
  for (const [topic, expected] of [
    ["websites", "Websites"], ["branding", "Branding"], ["check-in", "Check-In"],
    ["customer network", "Customer Network"], ["login", "Authentication"],
  ]) {
    assert.ok(manual(["find", topic]).features.some(({ note }) => note.startsWith("03 Test Cases/" + expected + "/")));
  }
  assert.deepEqual(manual(["find", "admins"]).features, []);
});

test("invalid directory dates, duplicate records and missing evidence fail lookup", (t) => {
  const root = fresh(t);
  const books = join(root, "00 Start Here/Showpass QA Handbook/Playbooks");
  mkdirSync(books, { recursive: true });
  mkdirSync(join(root, "05 Tooling"));
  mkdirSync(join(root, "03 Test Cases"));
  const row =
    "| venue | event | 2026-02-28 | date | check | [Run](<../03 Test Cases/Report.md>) |";
  const find = (rows) => {
    writeFileSync(
      join(root, "05 Tooling/Manual QA directory.md"),
      "## Reusable records\n" +
        rows +
        "\n## Lessons by feature\n| date | 01 | verify |"
    );
    return manual(["find", "date"], root);
  };
  assert.throws(() => find(row), /Report.md/);
  writeFileSync(join(root, "03 Test Cases/Report.md"), "");
  assert.throws(() => find(row.replace("02-28", "02-30")), /directory row/);
  assert.throws(() => find(row + "\n" + row), /directory row/);
  assert.throws(() => find(row), /Lessons/);
  writeFileSync(join(books, "01 Dates.md"), "");
  mkdirSync(join(root, "01 Repositories"));
  writeFileSync(join(root, "01 Repositories/Frontend - showpass-frontend.md"),
    "## Product feature coverage inventory\n| `dates` | Public | [[03 Test Cases/Report]] |");
  assert.equal(find(row).records.length, 1);
});

test("handoffs stay scoped and read-only until acknowledged by the original context", (t) => {
  const root = fresh(t);
  const qa = (...args) => run(["example", ...args], root);
  const note = "03 Test Cases/Report.md#tc-01";
  mkdirSync(join(root, "03 Test Cases"));
  writeFileSync(join(root, "03 Test Cases/Report.md"), '<a id="tc-01"></a>');
  qa("start", "beta", "venue", "build", "Canada/Eastern");
  const buyer = () => qa("use", "buyer", "public", "buyer1", "in", "iab");
  buyer();
  qa("scope", "r1", "event", "edit", "draft", "granted");
  qa("result", "pr1", "event", "cart", "blocked", note);
  qa("fixture", "other", "package");
  const pause = (ref) => qa("pause", "event", "cart", "verify-login", ref);
  assert.throws(() => pause(note.replace("01", "02")));
  pause(note);
  assert.throws(() => pause(note));
  assert.throws(() => qa("close"));
  const history = (env, venue) => manual(["history", env, venue], root).matches;
  assert.equal(history("beta", "venue")[0].pending.length, 1);
  assert.equal(history("beta", "elsewhere").length, 0);
  assert.equal(history("other", "venue").length, 0);
  const read = () => manual(["resume", "example", "event"], root);
  assert.equal(read().checks[0].evidence.note, note);
  assert.equal(read().fixtures.length, 0);
  assert.ok(!JSON.stringify(read()).includes("granted"));
  assert.equal(read().pauses[0].next, "verify-login");
  qa("use", "organizer", "dashboard", "owner", "in", "iab");
  assert.throws(() => qa("resume", "event", "cart"));
  buyer();
  qa("resume", "event", "cart");
  assert.equal(read().pauses.length, 0);
  qa("close");
  assert.equal(read().closed, true);
});
