#!/usr/bin/env node
// Local evidence index only. Never opens a browser, authorizes a run or contacts a service.
import {
  appendFileSync,
  existsSync,
  lstatSync,
  readdirSync,
  realpathSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const vault = fileURLToPath(new URL("../../", import.meta.url));
const forms = {
  start: "environment venue candidate timezone",
  use: "actor surface session login route",
  fixture: "record capability",
  scope: "revision record action limit decision",
  result: "pr record assertion outcome note",
  watch: "record assertion deadline",
  finish: "record assertion",
  pause: "record assertion next note",
  resume: "record assertion",
  handoff: "record assertion stop",
  status: "",
  brief: "record",
  close: "",
};
const allowed = {
  login: ["in", "out", "unknown"],
  route: ["iab", "playwright", "physical", "guided"],
  decision: ["granted", "declined", "revoked", "pending"],
  outcome: ["passed", "failed", "blocked", "inconclusive", "unrun"],
};
function check(ok, message) {
  if (!ok) throw new Error(message);
}
function label(value) {
  check(
    /^[a-z0-9][a-z0-9_.-]{0,63}$/i.test(value) &&
      !/(password|secret|token|cookie|bearer|authorization|api[-_]?key)/i.test(
        value
      ),
    "Use short, non-sensitive labels only. Never supply links, credentials, names or contact details."
  );
}
function proof(root, note) {
  const [path, anchor, extra] = note.split("#");
  const target = resolve(root, path);
  check(
    extra === undefined &&
      anchor &&
      /^[\w-]+$/.test(anchor) &&
      path.startsWith("03 Test Cases/") &&
      !path.includes("..") &&
      !/[\r\n?@:\\]/.test(path) &&
      path.endsWith(".md") &&
      statSync(target, { throwIfNoEntry: false })?.isFile(),
    "Provide an existing vault run note with #TC-xx or a stable anchor."
  );
  check(
    realpathSync(target).startsWith(realpathSync(root) + "/03 Test Cases/"),
    "Proof must stay in this vault."
  );
  check(
    readFileSync(target, "utf8")
      .split(/\r?\n/)
      .some((line) => {
        const text = line.replace(/^>\s*/, "").trim();
        return (
          text === '<a id="' + anchor + '"></a>' ||
          text === "<a id='" + anchor + "'></a>" ||
          (/^#{1,6}\s+/.test(text) &&
            text.replace(/^#{1,6}\s+/, "").toLowerCase() === anchor)
        );
      }),
    "Evidence reference missing from the run note."
  );
}
const scopeKey = (context, record, assertion) =>
  JSON.stringify([
    context.actor,
    context.surface,
    context.session,
    context.login,
    context.route,
    record,
    assertion,
  ]);
function summarize(events, now) {
  const [start] = events;
  const results = new Map(),
    pauses = new Map(),
    watches = new Map(),
    fixtures = new Map(),
    decisions = new Map();
  let context;
  for (const e of events) {
    if (e.op === "use") context = e;
    if (!context) continue;
    const key = scopeKey(context, e.record, e.assertion);
    if (e.op === "pause") pauses.set(key, { ...e, context });
    if (e.op === "resume") pauses.delete(key);
    if (e.op === "fixture")
      fixtures.set(scopeKey(context, e.record, e.capability), {
        hint: [e.record, e.capability].join("/"),
        at: e.at,
        context,
      });
    if (e.op === "scope")
      decisions.set(JSON.stringify([key, e.revision, e.action, e.limit]), {
        ...e,
        context,
      });
    if (e.op === "watch") watches.set(key, { ...e, context, recorded: false });
    if (e.op === "finish") watches.delete(key);
    if (e.op !== "result") continue;
    if (watches.has(key)) watches.get(key).recorded = true;
    const row = results.get(key) ?? {
      context,
      record: e.record,
      assertion: e.assertion,
      history: [],
    };
    row.history.push({ pr: e.pr, outcome: e.outcome, note: e.note, at: e.at });
    // A missed retry can't erase observed behavior. Keep every attempt, including failures.
    row.resolvedGap ||=
      e.outcome === "passed" && !row.lastObserved && row.history.length > 1;
    row.hasRetryPass ||=
      e.outcome === "passed" && row.lastObserved === "failed";
    if (["passed", "failed"].includes(e.outcome)) row.lastObserved = e.outcome;
    row.latest = e.outcome;
    row.hadFailure ||= e.outcome === "failed";
    results.set(key, row);
  }
  return {
    warning:
      "Historical observations only. Verify current scope, identity, route, venue and fixture. No authorization or release decision.",
    start,
    context,
    closed: events.at(-1)?.op === "close",
    fixtures: [...fixtures.values()],
    pauses: [...pauses.values()],
    decisions: [...decisions.values()],
    watches: [...watches.values()]
      .sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline))
      .map((w) => ({
        ...w,
        secondsUntilCheck: Math.max(
          0,
          Math.ceil((Date.parse(w.deadline) - now) / 1000)
        ),
      })),
    results: [...results.values()],
  };
}
export function run(args, root = vault, now = Date.now()) {
  const [id, op, ...values] = args;
  const dir = resolve(root, ".qa-sessions");
  const folder = lstatSync(dir, { throwIfNoEntry: false });
  check(
    !folder || folder.isDirectory(),
    "Expected a private session directory."
  );
  if (id === "--list") {
    if (!folder) return [];
    return readdirSync(dir)
      .filter((name) => /^[a-z0-9][a-z0-9_.-]{0,63}\.jsonl$/i.test(name))
      .map((name) => {
        const runId = name.slice(0, -6);
        const { start, closed, watches, pauses } = run(
          [runId, "status"],
          root,
          now
        );
        return {
          runId,
          ...start,
          closed,
          pending: watches.length,
          paused: pauses.length,
        };
      });
  }
  if (!id || id === "--help")
    return [
      "--list",
      ...Object.entries(forms).map(
        ([cmd, fields]) => "RUN " + cmd + " " + fields
      ),
    ].join("\n");
  label(id);
  check(Object.hasOwn(forms, op), "Unknown operation. Use --help.");
  const fields = forms[op].split(" ").filter(Boolean);
  check(
    values.length === fields.length,
    "Expected RUN " + op + " " + forms[op]
  );
  const file = resolve(dir, id + ".jsonl");
  const info = lstatSync(file, { throwIfNoEntry: false });
  check(!info || info.isFile(), "Expected a regular session file.");
  const events = existsSync(file)
    ? readFileSync(file, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line))
    : [];
  check(
    op === "start" ? !events.length : events.length,
    op === "start" ? "Run already exists." : "Start a named run first."
  );
  const state = summarize(events, now);
  if (op === "status") return state;
  if (op === "brief") {
    label(values[0]);
    const record = values[0];
    const match = (e) => e.record === record;
    return {
      ...state,
      fixtures: state.fixtures.filter((f) => f.hint.startsWith(record + "/")),
      results: state.results.filter(match),
      decisions: state.decisions.filter(match),
      pauses: state.pauses.filter(match),
      watches: state.watches.filter(match),
    };
  }
  check(!state.closed, "Run closed. Start a new run.");
  const e = { op, at: new Date(now).toISOString() };
  fields.forEach((name, i) => {
    const v = values[i];
    if (name === "note") proof(root, v);
    else if (name === "timezone")
      new Intl.DateTimeFormat("en", { timeZone: v });
    else if (name === "deadline") {
      check(
        /^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?(Z|[+-]\d\d:\d\d)$/.test(v) &&
          Number.isFinite(Date.parse(v)),
        "Deadline needs an ISO time with an explicit UTC offset."
      );
    } else label(v);
    if (allowed[name])
      check(
        allowed[name].includes(v),
        "Expected " + allowed[name].join(" or ")
      );
    e[name] = v;
  });
  if (!["start", "use", "close"].includes(op))
    check(state.context, "Set the verified actor and session with use first.");
  if (op === "handoff")
    check(
      state.start.environment === "beta",
      "This handoff supports Beta only."
    );
  const key = (w) => scopeKey(w.context, w.record, w.assertion);
  if (op === "pause" || op === "resume") {
    const current = scopeKey(state.context, e.record, e.assertion);
    const paused = state.pauses.some((p) => key(p) === current);
    check(
      op === "pause" ? !paused : paused,
      paused
        ? "Already paused in this context."
        : "No matching pause in this context."
    );
  }
  if (op === "finish") {
    const current = scopeKey(state.context, e.record, e.assertion);
    const pending = state.watches.find((w) => key(w) === current);
    check(pending, "No matching pending check.");
    check(
      pending.recorded,
      "Record the outcome or blocker before finishing this check."
    );
  }
  if (op === "close")
    check(
      !state.watches.length && !state.pauses.length,
      "Resolve or record outstanding checks before closing."
    );
  if (op === "handoff") {
    const { environment, venue, candidate, timezone } = state.start;
    const current = scopeKey(state.context, e.record, e.assertion);
    const matches = (item) => key(item) === current;
    return {
      environment,
      venue,
      candidate,
      timezone,
      context: state.context,
      record: e.record,
      assertion: e.assertion,
      stop: e.stop,
      fixtures: state.fixtures.filter(
        (f) =>
          f.hint.startsWith(e.record + "/") &&
          scopeKey(f.context, e.record, e.assertion) === current
      ),
      evidence: state.results.filter(matches),
      pending: state.watches.filter(matches),
      warning: state.warning,
      instructions:
        "Confirm route permission and exact plan. Use visible disposable contexts and the project Cloudflare helper on Beta. Verify the destination and saved state. Close disposable contexts. Return results, limits and evidence to the owner.",
    };
  }
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  appendFileSync(file, JSON.stringify(e) + "\n", {
    mode: 0o600,
    flag: op === "start" ? "wx" : "a",
  });
  return e;
}
if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    const result = run(process.argv.slice(2));
    console.log(
      typeof result === "string" ? result : JSON.stringify(result, null, 2)
    );
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
