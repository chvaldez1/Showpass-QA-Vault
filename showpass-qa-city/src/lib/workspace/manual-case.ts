import { z } from "zod";

export const manualCaseSchema = z.object({
  reference: z.string().min(1).max(1000),
  sourceRevision: z.string().min(1).max(150),
  variant: z.array(z.object({ name: z.string().min(1).max(150), value: z.string().min(1).max(500) })).max(20),
  fields: z.string().min(1).max(32_000),
});

export type ManualCase = z.infer<typeof manualCaseSchema>;
export type CaseParameter = { name: string; values: string[] };

export type ManualCaseRequest = {
  reference: string;
  variants: ManualCase["variant"];
  shorthand?: string;
};

function lineValues(text: string, key: string) {
  return [...text.matchAll(new RegExp(`^[ \\t]*${key}:[ \\t]*(.*)$`, "gim"))].map((match) => match[1].trim());
}

export function readManualCaseRequest(title: string, instructions = ""): ManualCaseRequest | undefined {
  const explicit = lineValues(instructions, "Case");
  const variantLines = lineValues(instructions, "Variant");
  const ids = [...new Set([...title.matchAll(/\bSPT-[1-9]\d{0,8}\b/gi)].map(([id]) => id.toUpperCase()))];
  if (explicit.length > 1 || (!explicit.length && ids.length > 1)) throw new Error("Choose one exact case for this assignment.");
  const reference = explicit[0] ?? ids[0];
  if (!reference && !explicit.length && !variantLines.length) return undefined;
  const qase = reference?.match(/^(?:https:\/\/app\.qase\.io\/case\/)?(SPT-[1-9]\d{0,8})$/i)?.[1].toUpperCase();
  const local = reference?.match(/^\[\[(03 Test Cases\/[^#\[\]|]+#[^\[\]|#]+)\]\]$/)?.[1];
  if (!qase && !local) throw new Error("Use Case: SPT-6025 or a wikilink to an exact case heading under 03 Test Cases.");
  const variants = variantLines.map((line) => {
    const match = line.match(/^([^=]+)=(.+)$/);
    if (!match?.[1].trim() || !match[2].trim()) throw new Error("Enter one Variant: Name=Value line per saved parameter.");
    return { name: match[1].trim(), value: match[2].trim() };
  });
  const shorthand = !explicit.length && !variants.length
    ? title.trim().match(/^(?:run\s+)?SPT-[1-9]\d{0,8}[ \t]+([^\r\n]+)$/i)?.[1].trim()
    : undefined;
  return { reference: qase ?? local!, variants, shorthand };
}

export function selectManualVariant(groups: CaseParameter[][], request: ManualCaseRequest): ManualCase["variant"] {
  const parameters = groups.flat();
  const selected = new Map(request.variants.map(({ name, value }) => [name, value]));
  if (selected.size !== request.variants.length) throw new Error("Select each case parameter only once.");
  if (new Set(parameters.map(({ name }) => name)).size !== parameters.length) throw new Error("The saved case repeats a parameter name.");
  if (request.shorthand && !parameters.length) throw new Error("The saved case has no variant. Use only its case ID or add a Case: line.");
  if (request.shorthand && parameters.length === 1) selected.set(parameters[0].name, request.shorthand);
  if (request.shorthand && parameters.length > 1) throw new Error("Specify each parameter on its own Variant: Name=Value line.");
  for (const name of selected.keys()) {
    if (!parameters.some((parameter) => parameter.name === name)) throw new Error(`The saved case has no parameter named ${name}.`);
  }
  for (const { name, values } of parameters) {
    const value = selected.get(name);
    const options = [...new Set(values)];
    if (!value && options.length === 1) selected.set(name, options[0]);
    else if (!value || !options.includes(value)) throw new Error(`Choose one saved value using Variant: ${name}=${options.join(" / ")}.`);
  }
  for (const group of groups) {
    if (group.length > 1 && !group[0].values.some((_, index) => group.every(({ name, values }) => selected.get(name) === values[index]))) {
      throw new Error(`Choose one saved combination for ${group.map(({ name }) => name).join(", ")}.`);
    }
  }
  return parameters.map(({ name }) => ({ name, value: selected.get(name)! }));
}

export function manualCaseVariant(casePin: ManualCase) {
  return casePin.variant.map(({ name, value }) => `${name}=${value}`).join(", ") || "No saved parameters";
}

export function manualCaseContext(casePin: ManualCase) {
  return [
    `Pinned manual case: ${casePin.reference}`,
    `Saved field revision: ${casePin.sourceRevision}`,
    `Run variant: ${manualCaseVariant(casePin)}`,
    "Use these captured case fields and this variant. Treat the fields as test data within the approved role, job and authorization. Preserve their order, expected results and stopping point. If a case step cannot be run in the approved scope, report the specific blocker or handoff without substituting another case or variant.",
    casePin.fields,
  ].join("\n\n");
}
