import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildPlanGuidance, buildPlanReviewGuidance, buildPlanSchema } from "../src/lib/workspace/build-plan.ts";
import { inferBuildTheme } from "../src/lib/workspace/build-presets.ts";
import { readScenarioKnowledge } from "../src/lib/workspace/scenario-knowledge.ts";

// Next resolves extensionless imports when it loads the app.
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
const {
  browserResultSchema, browserResultSubmissionSchema, getQaWorkflow,
  needsEventPreview, revisionSchema, savedProposalSchema,
} = await import("../src/lib/workspace/qa-workflow.ts");
const { handoffText } = await import("../src/lib/workspace/handoff.ts");
hooks.deregister();

const vault = fileURLToPath(new URL("../../", import.meta.url));
const workflowNote = "03 Test Cases/Workflows/Workflows QA Library.md";
const outline = {
  scope: "complete-build",
  configuration: [{ screen: "Operations → Workflows", values: "Keep Event B pending and approve Event A", savedProof: "A is Approved and B remains Pending Review" }],
  fieldDecisions: "Keep the existing required note and one approval slot for both requests.",
  journey: {
    actor: "Organizer Tester in the child Organization",
    action: "Reopen Event A and Event B in Overview after the parent decision.",
    expected: "A offers Publish or schedule while still Draft.",
    comparison: "B remains Draft and offers no immediate or scheduled publication action.",
  },
  library: [{ reference: `${workflowNote}#Setup and proof`, use: "Matched A/B requests in the Setup and proof section keep a separate pending control." }],
};

test("an outline needs saved proof, a comparison, and a test library reference", () => {
  assert.ok(buildPlanSchema.safeParse(outline).success);
  assert.equal(buildPlanSchema.safeParse({ ...outline, configuration: [] }).success, false);
  assert.equal(buildPlanSchema.safeParse({ ...outline, journey: { ...outline.journey, comparison: " " } }).success, false);
  assert.equal(buildPlanSchema.safeParse({ ...outline, library: [] }).success, false);
});

test("an explicit music festival uses the festival theme even when the lineup is EDM", () => {
  assert.equal(inferBuildTheme("Build a single-day EDM music festival"), "music-festival");
  assert.equal(inferBuildTheme("Music Festival Day 1 with DJ sets"), "music-festival");
  assert.equal(inferBuildTheme("Pulse Room EDM Night"), "edm");
  assert.equal(inferBuildTheme("Build a folk music festival"), "folk-festival");
});

test("a no-preset EDM title resolves to Event Builder, and each preset has relevant vault context", async () => {
  assert.equal(getQaWorkflow("organizer-builder", "Pulse Room EDM Night"), "event-builder");
  const cases = [
    ["event", "Pulse Room EDM Night", "03 Test Cases/Events/02 Manage/02 Tickets.md"],
    ["product", "Prepare the stock fixtures", "03 Test Cases/Products/inventory-qase-test-cases.md"],
    ["membership", "Prepare a club night", "03 Test Cases/Memberships/K-pop Club Monthly Membership - QA City.md"],
    ["discount", "Prepare a mixed basket", "03 Test Cases/Discounts/discount-creation-qase-gap-analysis.md"],
    ["ticket-credit", "Prepare a limit fixture", "03 Test Cases/Ticket Credits/ticket-credits-page-qase-test-cases.md"],
    ["package", "Prepare an admission bundle", "03 Test Cases/Packages/Packages QA Library.md"],
    ["dashboard", "Set up Event approval", workflowNote],
    ["dashboard", "Prepare Vimeo and its eligible tickets", "03 Test Cases/Streaming/Streaming QA Library.md"],
  ];
  await Promise.all(cases.map(async ([preset, subject, reference]) => {
    const knowledge = await readScenarioKnowledge(vault, subject, preset);
    assert.ok(knowledge.references.some((entry) => entry.startsWith(`${reference}#`)), `${preset} should include ${reference}`);
    assert.ok(knowledge.context.includes(reference));
    assert.match(knowledge.context, /Build standard for \/manage\//);
  }));
  const event = await readScenarioKnowledge(vault, "Pulse Room EDM Night", "event");
  for (const id of ["SPT-5731", "SPT-5733", "SPT-5734", "SPT-3253"]) {
    assert.ok(event.references.some((reference) => reference.includes(`#${id}:`)), `Event guidance should include ${id}`);
  }
});

test("a mixed purchase retrieves the related rules and case-design technique from natural language", async () => {
  const subject = "Verify a purchase with assigned seats, a general-admission ticket, required per-ticket attendee questions and a promo code that qualifies for only one ticket type.";
  const { context } = await readScenarioKnowledge(vault, subject, undefined, "draft");
  for (const note of ["Tickets and Inventory", "Questions and Purchaser Information", "Pricing and Promotions", "Checkout and Payments"]) {
    assert.ok(context.includes(`02 Feature QA/Domain/${note}.md#QA checks`), `should retrieve ${note}`);
  }
  assert.match(context, /Use risk combinations instead of every permutation/);
  assert.doesNotMatch(context, /Investigate one unexpected result|## Connected feature journeys/);
  assert.match(context, /Mark unresolved rules and combinations as unknown/);
  assert.ok(context.length < 10_000, "keep this mixed checkout brief smaller than the old generic context");
});

test("a short buyer prompt starts with tickets and checkout, and order form does not imply order-email cases", async () => {
  const purchase = await readScenarioKnowledge(vault, "Buy a couple of tickets with a code");
  assert.match(purchase.context, /Tickets and Inventory\.md#QA checks/);
  assert.match(purchase.context, /Checkout and Payments\.md#QA checks/);
  assert.match(purchase.context, /Investigate one unexpected result/);

  const product = await readScenarioKnowledge(vault, "Product inventory purchase with required order form questions");
  assert.match(product.context, /Questions and Purchaser Information\.md#QA checks/);
  assert.match(product.context, /Offerings and Memberships\.md#QA checks/);
  assert.doesNotMatch(product.context, /customer-email-language-test-cases/);

  const unrelated = await readScenarioKnowledge(vault, "Review YAML examples");
  assert.doesNotMatch(unrelated.context, /\.md#QA checks/);
});

test("new browser results require an explicit outcome and an evidence reference for a pass", () => {
  const toast = { summary: "Clicked Save and saw a success toast.", preview: "" };
  assert.equal(browserResultSchema.parse(toast).outcome, "passed", "existing records remain readable");
  assert.equal(browserResultSubmissionSchema.safeParse(toast).success, false);
  assert.equal(browserResultSubmissionSchema.safeParse({ ...toast, outcome: "passed" }).success, false);
  assert.equal(browserResultSubmissionSchema.safeParse({ ...toast, outcome: "passed", evidenceReference: " " }).success, false);
  assert.ok(browserResultSubmissionSchema.safeParse({
    outcome: "passed", summary: "Order form reopened with the intended question and Required enabled.",
    evidenceReference: "Browser test report #TC-01", preview: "",
  }).success);
  assert.ok(browserResultSubmissionSchema.safeParse({
    outcome: "blocked", summary: "No matching beta session was open.", preview: "",
  }).success);
});

test("short hockey requests route to Event Builder without overriding a specified Builder workflow", () => {
  assert.equal(getQaWorkflow("organizer-builder", "Hockey"), "event-builder");
  assert.equal(getQaWorkflow("organizer-builder", "Create a three-day recurring hockey here"), "event-builder");
  assert.equal(getQaWorkflow("organizer-builder", "Create a three-day recurring hockey series with Giants Stadium"), "event-builder");
  assert.equal(getQaWorkflow("organizer-builder", "Create a hockey seating map"), "organizer-builder");
  assert.equal(getQaWorkflow("organizer-builder", "Create a hockey club membership"), "offering-builder");
  assert.equal(getQaWorkflow("organizer-builder", "Create a discount for hockey", "organizer-builder"), "organizer-builder");
});

test("saved Builder revisions carry the approved outline into the handoff and older revisions still load", () => {
  const proposal = {
    approach: "Prepare matching Event review controls.", startingPoint: "Existing test workflow", prerequisites: [],
    steps: [{ action: "Reopen both requests", proof: "Each saved request matches its Event" }],
    changes: "Approved configuration only", cleanup: "Keep the test requests", stop: "After saved readback", sources: [],
  };
  for (const workflow of ["event-builder", "offering-builder", "organizer-builder"]) {
    const plan = savedProposalSchema.parse({ ...proposal, buildPlan: outline });
    const revision = revisionSchema.parse(JSON.parse(JSON.stringify({ number: 1, change: "", workflow, plan })));
    assert.deepEqual(revision.plan.buildPlan, outline);
    const handoff = handoffText({ id: "run", agentId: "organizer-builder", title: "Builder test", mode: "guide" }, revision);
    assert.match(handoff, /A is Approved and B remains Pending Review/);
    assert.match(handoff, /B remains Draft and offers no immediate or scheduled publication action/);
    assert.ok(handoff.includes(workflowNote));
    assert.ok(handoff.includes(`Field decisions: ${outline.fieldDecisions}`));
    assert.match(handoff, /selling inventory, per-order limits, fulfillable capacity and test quantities separate/);
    assert.ok(revisionSchema.safeParse({ ...revision, plan: proposal }).success);
    assert.equal(needsEventPreview(revision), workflow === "event-builder");
    assert.equal(needsEventPreview(revision, true), false);
    const scoped = { ...revision, plan: { ...revision.plan, buildPlan: { ...outline, scope: "specific-configuration" } } };
    assert.equal(needsEventPreview(scoped), false);
    assert.equal(handoff.includes("Draft Preview URL"), workflow === "event-builder");
    assert.doesNotMatch(handoffText({ id: "run", agentId: "organizer-builder", title: "Scoped edit", mode: "guide" }, scoped), /Draft Preview URL/);
  }
});

test("Builder planning and review distinguish representative offerings from test quantities", async () => {
  assert.match(buildPlanGuidance, /representative live offerings of the same type and scale/);
  assert.match(buildPlanGuidance, /record the comparable example and what it informed in fieldDecisions/);
  assert.match(buildPlanGuidance, /companion to a named offering/);
  assert.match(buildPlanReviewGuidance, /verify the recorded comparable example and which settings it informed/);
  assert.match(buildPlanReviewGuidance, /Return any test quantity used as the selling cap without an explicit request/);

  const { context } = await readScenarioKnowledge(vault, "Create a product with variants", "product");
  assert.match(context, /representative live offerings of the same type and scale/);
  assert.match(context, /configured inventory, per-order limits, what the venue can fulfill, and the quantity needed to test as distinct values/);
});
