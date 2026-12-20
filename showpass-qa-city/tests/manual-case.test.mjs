import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { manualCaseContext, manualCaseSchema, readManualCaseRequest, selectManualVariant } from "../src/lib/workspace/manual-case.ts";

// Next resolves these extensionless source imports. Let Node's test runner do the same.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (error) {
      if (error.code !== "ERR_MODULE_NOT_FOUND" || !specifier.startsWith(".")) throw error;
      return next(`${specifier}.ts`, context);
    }
  },
});
const { pinManualCase } = await import("../src/lib/codex/manual-case-source.ts");
const { handoffText } = await import("../src/lib/workspace/handoff.ts");
const { revisionSchema } = await import("../src/lib/workspace/qa-workflow.ts");
hooks.deregister();

const questionScope = [[{ name: "QuestionScope", values: ["PerOrder", "PerTicket"] }]];

test("a named transfer run pins the requested saved variant", () => {
  const request = readManualCaseRequest("SPT-6025 PerTicket");
  assert.equal(request.reference, "SPT-6025");
  assert.deepEqual(selectManualVariant(questionScope, request), [{ name: "QuestionScope", value: "PerTicket" }]);
  assert.throws(() => selectManualVariant(questionScope, readManualCaseRequest("SPT-6025")), /Choose one saved value/);
  assert.throws(() => selectManualVariant(questionScope, readManualCaseRequest("SPT-6025 Other")), /Choose one saved value/);
});

test("explicit named case and variant use a single Qase case or vault heading", () => {
  const explicit = readManualCaseRequest("Required question", "Case: https://app.qase.io/case/SPT-6025\nVariant: QuestionScope=PerOrder");
  assert.deepEqual(selectManualVariant(questionScope, explicit), [{ name: "QuestionScope", value: "PerOrder" }]);
  const local = readManualCaseRequest("Quote the Package", "Case: [[03 Test Cases/Exchanges/Case#TC-1: Quote the Package]]");
  assert.equal(local.reference, "03 Test Cases/Exchanges/Case#TC-1: Quote the Package");
  assert.deepEqual(selectManualVariant([], local), []);
  assert.throws(() => selectManualVariant([], readManualCaseRequest("SPT-6025 PerTicket")), /has no variant/);
  assert.equal(readManualCaseRequest("Inspect Package setup"), undefined);
  assert.throws(() => readManualCaseRequest("Run SPT-6025 and SPT-4702"), /Choose one exact case/);
  assert.throws(() => readManualCaseRequest("Inspect the quote", "Case: [[03 Test Cases/Exchanges/Case]]"), /exact case heading/);
});

test("grouped Qase parameters must match the same saved row", () => {
  const groups = [[{ name: "Platform", values: ["Dashboard", "WebPublic"] }, { name: "View", values: ["Desktop", "Mobile"] }]];
  assert.throws(() => selectManualVariant(groups, readManualCaseRequest("SPT-100", "Variant: Platform=Dashboard\nVariant: View=Mobile")), /saved combination/);
  assert.throws(() => selectManualVariant(groups, readManualCaseRequest("SPT-100", "Variant: Platform=Dashboard\nVariant: Platform=WebPublic")), /only once/);
  assert.deepEqual(selectManualVariant(groups, readManualCaseRequest("SPT-100", "Variant: Platform=WebPublic\nVariant: View=Mobile")), [
    { name: "Platform", value: "WebPublic" }, { name: "View", value: "Mobile" },
  ]);
});

test("pinned fields and variant survive a saved revision round trip into the handoff", () => {
  const snapshot = manualCaseSchema.parse(JSON.parse(JSON.stringify({
    reference: "SPT-6025", sourceRevision: "2026-11-23 · abc123",
    variant: [{ name: "QuestionScope", value: "PerTicket" }],
    fields: "Step 1: Open the transferred ticket.\nExpected: The guest question is blank.",
  })));
  assert.match(manualCaseContext(snapshot), /SPT-6025/);
  assert.match(manualCaseContext(snapshot), /2026-11-23 · abc123/);
  assert.match(manualCaseContext(snapshot), /QuestionScope=PerTicket/);
  assert.ok(manualCaseContext(snapshot).endsWith(snapshot.fields));
  const revision = revisionSchema.parse(JSON.parse(JSON.stringify({
    number: 1, workflow: "customer-tester", change: "", manualCase: snapshot,
    plan: {
      approach: "Verify the transfer acceptance", startingPoint: "Recipient claim", prerequisites: [],
      steps: [{ action: "Open the transferred ticket", proof: "The guest question is blank" }],
      changes: "None", cleanup: "Close the claim", stop: "Before acceptance", sources: [],
    },
  })));
  const handoff = handoffText({ id: "local-run", agentId: "customer-tester", title: "Named run", mode: "guide" }, revision);
  assert.match(handoff, /Quick QA.*Standard.*Deep/);
  assert.match(handoff, /Never treat local history as authorization/);
  assert.match(handoff, /guide me through the approved checks/);
  assert.match(handoff, /Stop: Before acceptance/);
  assert.match(handoff,
    /Pinned manual case: SPT-6025[\s\S]*Run variant: QuestionScope=PerTicket[\s\S]*Expected: The guest question is blank/);
});

test("a vault pin preserves prerequisite subheadings and stops at the case boundary", async () => {
  const vault = fileURLToPath(new URL("../../", import.meta.url));
  const note = "03 Test Cases/Group Sales and Transfers/spw-21449-required-ticket-transfer-question-test-cases";
  const request = readManualCaseRequest("Run transfer acceptance", `Case: [[${note}#TC-1: Required question on ticket transfer acceptance]]\nVariant: QuestionScope=PerTicket`);
  const snapshot = await pinManualCase(vault, request, new AbortController().signal);
  assert.deepEqual(snapshot.variant, [{ name: "QuestionScope", value: "PerTicket" }]);
  assert.match(snapshot.fields, /\*\*Environment and accounts\*\*/);
  assert.match(snapshot.fields, /\| Step Action \| Data \| Expected Result \|/);
  assert.doesNotMatch(snapshot.fields, /^### TC-2:/m);
  const scenario = readManualCaseRequest("Read Package setup", "Case: [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario#Reusable Beta setup for the $30 Package exchange]]");
  await assert.rejects(pinManualCase(vault, scenario, new AbortController().signal), /standalone vault case/);
  const group = readManualCaseRequest("Run case group", `Case: [[${note}#Manual case]]\nVariant: QuestionScope=PerTicket`);
  await assert.rejects(pinManualCase(vault, group, new AbortController().signal), /standalone vault case/);
  const singleCaseGroup = readManualCaseRequest("Run draft group", "Case: [[03 Test Cases/Exchanges/Discounted Package Exchange Scenario#Draft cases]]");
  await assert.rejects(pinManualCase(vault, singleCaseGroup, new AbortController().signal), /standalone vault case/);
});
