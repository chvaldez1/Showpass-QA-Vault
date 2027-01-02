#!/usr/bin/env node
// Read-only startup for manual QA. Uses only vault files and local checkout markers.
import { existsSync, readFileSync, readdirSync, statSync, realpathSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { run } from "./qa-session.mjs";

const vault = fileURLToPath(new URL("../../", import.meta.url));
const catalog = "05 Tooling/Manual QA directory.md";
const featureInventory = "01 Repositories/Frontend - showpass-frontend.md";
const books = "00 Start Here/Showpass QA Handbook/Playbooks";
const roles = ["organizer", "public", "customer", "box-office", "qa"];
const core = [
  "AGENTS.md",
  featureInventory,
  "00 Start Here/Start Here.md",
  "00 Start Here/QA Operating Workflow.md",
  "00 Start Here/World-Class Software Quality Standard.md",
  "00 Start Here/Showpass QA City.md",
  "00 Start Here/Showpass QA Handbook/00 Index.md",
  "01 Repositories/Showpass QA Source Map.md",
  "02 Feature QA/Domain/Showpass Product Domain.md",
  "03 Test Cases/Browser Test Report Template.md",
  "05 Tooling/Manual QA sessions.md",
  "06 Prompts/Interactive Browser Release Testing.md",
  "06 Prompts/Showpass Release Engineering Handoff.md",
  ...[
    ...roles.map((role) => role + "-tester"),
    "qa-lead",
    "beef-up-event",
    "bug-drafter",
    "release-engineer",
    "frontend-master",
    "backend-master",
  ].map((skill) => ".agents/skills/showpass-" + skill + "/SKILL.md"),
];
const optional = [
  ["web-app", "manage.py"],
  ["showpass-frontend", "packages/core/package.json"],
  ["showpass-test-automation", "playwright/docs/agent-workflows/playwright-team.md"],
];
const usage = [
  'node "05 Tooling/scripts/manual-qa.mjs" check',
  'node "05 Tooling/scripts/manual-qa.mjs" find TOPIC [BETA-VENUE]',
  'node "05 Tooling/scripts/manual-qa.mjs" history ENVIRONMENT VENUE',
  'node "05 Tooling/scripts/manual-qa.mjs" resume RUN RECORD',
].join("\n");
function requireFile(root, path) {
  const full = resolve(root, path);
  if (
    !statSync(full, { throwIfNoEntry: false })?.isFile() ||
    !realpathSync(full).startsWith(realpathSync(root) + sep)
  )
    throw new Error("Restore the vault file " + path);
}
function directory(root) {
  requireFile(root, catalog);
  const records = [],
    lessons = [],
    seen = new Set();
  const names = readdirSync(join(root, books));
  let section;
  for (const line of readFileSync(join(root, catalog), "utf8").split(/\r?\n/)) {
    if (line.startsWith("## ")) section = line;
    if (!line.startsWith("|") || /^\| (Venue |Search terms |---)/.test(line))
      continue;
    const cols = line
      .slice(1, -1)
      .split("|")
      .map((v) => v.trim());
    const invalid = () => {
      throw new Error("Check the directory row under " + section);
    };
    if (!line.endsWith("|") || cols.some((v) => !v)) invalid();
    if (section === "## Reusable records") {
      const [venue, record, observed, topics, check, link] = cols;
      const proof = link?.match(
        /^\[Run\]\(<\.\.\/(03 Test Cases\/[^<>]+\.md)>\)$/
      )?.[1];
      const id = venue + "/" + record;
      if (
        cols.length !== 6 ||
        !proof ||
        proof.includes("..") ||
        seen.has(id) ||
        !/^[\w.-]+\/[\w.-]+$/.test(id) ||
        !/^\d{4}-\d\d-\d\d$/.test(observed) ||
        !Number.isFinite(Date.parse(observed)) ||
        new Date(observed).toISOString().slice(0, 10) !== observed
      )
        invalid();
      seen.add(id);
      requireFile(root, proof);
      records.push({ venue, record, observed, topics, check, proof });
    } else if (section === "## Lessons by feature") {
      const [topics, number, check] = cols;
      const matches = names.filter(
        (name) => name.startsWith(number + " ") && name.endsWith(".md")
      );
      if (cols.length !== 3 || matches.length !== 1) invalid();
      const playbook = books + "/" + matches[0];
      requireFile(root, playbook);
      lessons.push({ topics, check, playbook });
    } else invalid();
  }
  if (!records.length || !lessons.length)
    throw new Error("Restore records and lessons in " + catalog);
  return { records, lessons };
}

function webFeatures(root) {
  requireFile(root, featureInventory);
  const entries = [];
  let inInventory = false;
  for (const line of readFileSync(join(root, featureInventory), "utf8").split(/\r?\n/)) {
    if (line.startsWith("## ")) inInventory = line === "## Product feature coverage inventory";
    if (!inInventory || !line.startsWith("| `")) continue;
    const cells = line.slice(1, -1).split("|").map((cell) => cell.trim());
    const target = cells[2]?.match(/\[\[(03 Test Cases\/[^#\]]+)(#[^\]]+)?\]\]/);
    if (!target || target[1].startsWith("03 Test Cases/Admin Actions/")) continue;
    const note = target[1] + ".md";
    requireFile(root, note);
    entries.push({ topics: cells[0].replaceAll("`", ""), surfaces: cells[1], note, heading: target[2]?.slice(1) });
  }
  if (!entries.length) throw new Error("Restore the product feature coverage inventory in " + featureInventory);
  return entries;
}

const reminder =
  "Historical leads only. Verify the live venue, role, record and current authorization. Never replay a save from history.";
export function manual(args, root = vault) {
  const [op = "check", value, scope] = args;
  if (op === "--help") return usage;
  if (args.length > 3) throw new Error(usage);
  if (op === "history" && value && scope) {
    const matches = run(["--list"], root)
      .filter((r) => r.environment === value && r.venue === scope)
      .sort((a, b) => b.at.localeCompare(a.at))
      .map(({ runId, candidate, closed }) => {
        const { fixtures, results, pauses, watches } = run(
          [runId, "status"],
          root
        );
        const records = new Set(
          [...pauses, ...watches, ...results].map((e) => e.record)
        );
        for (const f of fixtures) records.add(f.hint.split("/")[0]);
        return {
          runId,
          candidate,
          closed,
          records: [...records],
          pending: [...pauses, ...watches].map(
            ({ record, assertion, context }) => [
              record,
              assertion,
              context.actor,
              context.surface,
            ]
          ),
        };
      });
    return {
      reminder,
      matches,
      next: matches.length
        ? "Use resume RUN RECORD for the matching candidate."
        : "No matching local history. Start fresh with the directory and handbook.",
    };
  }
  if (op === "resume" && value && !value.startsWith("-") && scope) {
    const { start, closed, fixtures, results, pauses, watches } = run(
      [value, "brief", scope],
      root
    );
    return {
      reminder,
      start,
      closed,
      fixtures,
      pauses,
      watches,
      checks: results.map(
        ({
          context,
          assertion,
          latest,
          lastObserved,
          hadFailure,
          hasRetryPass,
          history,
        }) => ({
          context,
          assertion,
          latest,
          lastObserved,
          hadFailure,
          hasRetryPass,
          evidence: history.at(-1),
        })
      ),
      next: closed
        ? "Closed run. Start a new run for new work."
        : "Match the actor and surface. Read the note and recheck saved state before continuing.",
    };
  }
  if (op === "check" && !value) {
    for (const path of core) requireFile(root, path);
    const { records, lessons } = directory(root);
    const repos = optional.map(([name, marker]) =>
      statSync(join(root, "..", name, marker), {
        throwIfNoEntry: false,
      })?.isFile()
        ? name + " found"
        : name +
          " optional. Clone beside the vault or supply its location when needed."
    );
    let runs;
    try {
      runs = run(["--list"], root);
    } catch {
      throw new Error(
        "Check the private .qa-sessions index with qa-session.mjs --list. Keep the files for recovery."
      );
    }
    return {
      vault: "Ready for offline planning",
      node: process.version,
      records: records.length,
      lessons: lessons.length,
      webFeatureGroups: webFeatures(root).length,
      repos,
      localRuns: runs.length,
      open: runs.filter((r) => !r.closed).length,
      next: runs.some((r) => !r.closed)
        ? "Resume only a matching run. Otherwise start fresh."
        : "No open sessions. Start fresh with find or the handbook. No import needed.",
      reminder,
      live: "Browser, sign-in, integrations and permissions have not been checked.",
    };
  }
  if (op !== "find" || !value?.trim()) throw new Error(usage);
  const terms = [...new Set(value.toLowerCase().match(/[a-z0-9]+/g))];
  if (!terms.length) throw new Error(usage);
  const { records, lessons } = directory(root);
  function rank(rows) {
    return rows
      .map((row) => {
        const words = (row.topics + " " + (row.record ?? ""))
          .toLowerCase()
          .split(/\W+/);
        return {
          row,
          score: terms.filter(
            (t) =>
              words.includes(t) ||
              words.includes(t + "s") ||
              (t.endsWith("s") && words.includes(t.slice(0, -1)))
          ).length,
        };
      })
      .filter((x) => x.score)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.row);
  }
  const hits = rank(records.filter((r) => !scope || r.venue === scope));
  const related = rank(lessons);
  const features = rank(webFeatures(root));
  return {
    reminder,
    environment: "beta",
    records: hits,
    lessons: related,
    features,
    next: hits.length
      ? "Open the matching note and verify the fixture before reuse."
      : related.length || features.length
        ? "Open the matching feature note or playbook. Verify a current fixture in the selected venue."
        : "Open Manual QA sessions → Plan a pass across the web app, then use the Dashboard menu guide or feature index.",
  };
}
if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    const result = manual(process.argv.slice(2));
    console.log(
      typeof result === "string" ? result : JSON.stringify(result, null, 2)
    );
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
