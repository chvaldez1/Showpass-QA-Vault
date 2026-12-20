import { z } from "zod";

const detail = z.string().trim().min(1).max(1500);

export const buildPlanSchema = z.object({
  scope: z.enum(["complete-build", "specific-configuration"]),
  configuration: z.array(z.object({
    screen: detail,
    values: detail,
    savedProof: detail,
  })).min(1).max(10),
  fieldDecisions: detail,
  journey: z.object({
    actor: detail,
    action: detail,
    expected: detail,
    comparison: detail,
  }),
  library: z.array(z.object({ reference: z.string().trim().startsWith("03 Test Cases/").includes("#").max(400), use: detail })).min(1).max(4),
});

export const buildQuantityGuidance = "Keep selling inventory, per-order limits, fulfillable capacity and test quantities separate. A test quantity sets inventory only when the assignment explicitly calls for that selling cap.";

export const buildPlanGuidance = `Every Organizer Builder assignment under /manage/ needs a buildPlan. Use scope complete-build for open-ended requests. Use specific-configuration only when the user explicitly limits the work to named settings or an exact test fixture. Start from the user's current screen and saved setup. Use the supplied vault cases to design the result, then copy the exact supplied note path and heading into library.reference. If no saved case fits, name what the closest feature note supports and the gap.
Use representative live offerings of the same type and scale to choose realistic buyer options, prices, capacity, access and fulfillment that the authorized venue can support. For an open-ended build, record the comparable example and what it informed in fieldDecisions. When no suitable example is available, record the assumption and what needs verification. When the assignment asks for a companion to a named offering, verify the current source options, prices, dates, limits and capacity. Map the relevant options and their entitlements, and explain any deliberate differences or exclusions. ${buildQuantityGuidance}
For a broad build, propose a complete offering for its theme and actually connect the settings that drive a specific buyer, staff or other downstream result. Choose applicable listing, options, timing, eligibility, form, fulfillment or operational fields and use concrete values. Give at least two meaningfully distinct outcomes that depend on the configuration. Different names, prices or quantities alone are insufficient. A schedule such as single-day and a status such as Draft set boundaries for the build. If access or compatibility blocks one branch, keep it visible, plan an in-scope alternative where possible, and report incomplete work as such. For an explicitly limited edit or fixture, stick to its authorized scope and compare a relevant before/after state, protected control or dependent outcome. Name a concrete evidence limit if its downstream action is outside scope.
Choose routine defaults for an authorized QA build. Put known values and bounded fallback choices into the plan. Verify capabilities in the approved preflight and reserve user questions for essential facts or decisions the Builder cannot establish. For a standalone Event, plan the first save as one step in completing and verifying the full setup.
List each owning screen, values to commit and fields, selections or links to reopen as saved proof. In fieldDecisions, account for applicable fields that will be inherited, intentionally empty, blocked or excluded and why. In journey, name the receiving actor, starting record or screen and exact next action, expected result and comparison. The downstream journey is a handoff, not permission for live purchase, admission, publication or shared changes.`;

export const buildPlanReviewGuidance = "Check the buildPlan against the user's scope and the relevant vault evidence. Accept it only if it identifies exact saved values and readback, field decisions, and a downstream action with a comparison that would fail if a setting or relationship were ignored. Return a bare initial setup, placeholder fields, unsupported links, or price-only differences for revision. For an open-ended build, verify the recorded comparable example and which settings it informed. When evidence is unavailable, check that the plan labels assumptions and provides a way to verify them. When a companion to a named offering is requested, check the option mapping and explain any differences. Return any test quantity used as the selling cap without an explicit request for that cap. In a complete Event plan, check that the venue fits, the listing matches the actual ticket choices, and each recurrence has its own saved schedule and ticket proof. For a deliberately scoped edit or fixture, require the relevant proof within that boundary. At execution, the Builder reports the actual saved proof per screen and carries any missing proof forward as incomplete.";

export function buildPlanDetails(plan: z.infer<typeof buildPlanSchema>) {
  const { actor, action, expected, comparison } = plan.journey;
  return {
    configuration: plan.configuration.map(({ screen, values, savedProof }) => `${screen}\nSet or preserve ${values}\nReopen to verify ${savedProof}`),
    journey: [`${actor} · ${action}`, `Expected · ${expected}`, `Comparison · ${comparison}`],
    references: plan.library.map(({ reference, use }) => `${reference} · ${use}`),
  };
}
