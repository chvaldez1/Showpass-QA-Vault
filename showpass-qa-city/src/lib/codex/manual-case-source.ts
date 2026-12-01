import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, realpath } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { promisify } from "node:util";
import { z } from "zod";
import { caseFieldLabel } from "../workspace/case-review";
import { manualCaseSchema, selectManualVariant, type CaseParameter, type ManualCaseRequest } from "../workspace/manual-case";

const savedParameter = z.object({ title: z.string().min(1), values: z.array(z.string().min(1)).min(1) });
const qaseCase = z.object({
  project: z.literal("SPT"),
  id: z.number().int().positive(),
  title: z.string().min(1),
  updated_at: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  preconditions: z.string().nullable().optional(),
  postconditions: z.string().nullable().optional(),
  params: z.unknown().optional(),
  parameters: z.unknown().optional(),
  steps: z.array(z.unknown()).min(1),
});

const runFile = promisify(execFile);

function savedGroups(parameters: unknown, legacy: unknown): CaseParameter[][] {
  if (Array.isArray(parameters) && parameters.length) {
    return parameters.map((entry) => {
      const parameter = z.object({ type: z.enum(["single", "group"]), item: savedParameter.optional(), items: z.array(savedParameter).optional() }).parse(entry);
      const group = parameter.type === "group" ? parameter.items : parameter.item && [parameter.item];
      if (!group?.length || group.some(({ values }) => values.length !== group[0].values.length)) {
        throw new Error("The saved Qase parameter combinations could not be read.");
      }
      return group.map(({ title, values }) => ({ name: title, values }));
    });
  }
  if (legacy == null || (Array.isArray(legacy) && !legacy.length)) return [];
  return Object.entries(z.record(z.string().min(1), z.array(z.string().min(1)).min(1)).parse(legacy))
    .map(([name, values]) => [{ name, values }]);
}

async function readQaseCase(vault: string, caseId: string, signal: AbortSignal) {
  let output: string;
  try {
    ({ stdout: output } = await runFile(process.execPath, [resolve(vault, "05 Tooling/scripts/create-or-update-qase-case.mjs"),
      "--read-case", caseId.slice(4), "--expected-project", "SPT"], {
      cwd: vault, signal, timeout: 20_000, maxBuffer: 512_000,
    }));
  } catch {
    throw new Error(`City couldn’t read ${caseId} from Qase. Confirm the vault’s SPT read access and retry the proposal.`);
  }
  const { id, title, updated_at, description, preconditions, postconditions, params, parameters, steps } = qaseCase.parse(JSON.parse(output));
  if (`SPT-${id}` !== caseId) throw new Error("Qase returned a different case.");
  const serializedSteps = JSON.stringify(steps, null, 2);
  if (serializedSteps.includes('"unexpanded_shared_step": true')) {
    throw new Error("The saved case has a shared step that Qase did not expand. Resolve it before planning the run.");
  }
  const groups = savedGroups(parameters, params);
  return {
    updated: updated_at,
    groups,
    fields: [
      `Title: ${title}`,
      `Description and Platform/View:\n${description ?? ""}`,
      `Preconditions:\n${preconditions ?? ""}`,
      `Saved parameters:\n${JSON.stringify(groups, null, 2)}`,
      `Steps in saved order (action, data, expected_result):\n${serializedSteps}`,
      `Postconditions:\n${postconditions ?? ""}`,
    ].join("\n\n"),
  };
}

async function readVaultCase(vault: string, reference: string) {
  const [note, heading] = reference.split("#");
  const library = await realpath(resolve(vault, "03 Test Cases"));
  let file: string;
  try {
    file = await realpath(resolve(vault, note.endsWith(".md") ? note : `${note}.md`));
  } catch {
    throw new Error("City couldn’t open the pinned case note under 03 Test Cases.");
  }
  const inside = relative(library, file);
  if (!inside || inside === ".." || inside.startsWith(`..${sep}`) || isAbsolute(inside) || !file.endsWith(".md")) {
    throw new Error("Pin a Markdown case under 03 Test Cases.");
  }
  const markdown = (await readFile(/* turbopackIgnore: true */ file, "utf8")).replace(/\r\n/g, "\n");
  const headings = [...markdown.matchAll(/^(#{1,6})[ \t]+([^\n]+)$/gm)];
  const matches = headings.filter((entry) => entry[2].trim() === heading);
  if (matches.length !== 1) throw new Error("Use the exact unique case heading in the selected note.");
  const [section] = matches;
  const end = headings.find((entry) => entry.index > section.index && entry[1].length <= section[1].length)?.index;
  const fields = markdown.slice(section.index + section[0].length, end).trim();
  const lines = fields.split("\n");
  const titles = lines.flatMap((line, index) => /^\*\*Title:\*\*[ \t]*\S/.test(line) ? [index] : []);
  const firstChildHeading = lines.findIndex((line) => /^#{1,6}[ \t]+\S/.test(line));
  const actionTable = lines.findIndex((line) => /^\|\s*Step Action\s*\|\s*Data\s*\|\s*Expected Result\s*\|\s*$/.test(line));
  const afterHeader = lines.slice(actionTable + 2);
  const afterTable = afterHeader.findIndex((line) => !line.startsWith("|"));
  const steps = afterHeader.slice(0, afterTable < 0 ? undefined : afterTable);
  const beforeSteps = lines.slice(0, actionTable);
  const preconditionsStart = beforeSteps.findIndex((line) => line.startsWith("**Preconditions:**"));
  const preconditionLines = beforeSteps.slice(preconditionsStart + 1);
  const nextLabel = preconditionLines.findIndex((line) => caseFieldLabel.test(line));
  const preconditions = [beforeSteps[preconditionsStart]?.slice("**Preconditions:**".length),
    ...preconditionLines.slice(0, nextLabel < 0 ? undefined : nextLabel)].join("\n").trim();
  if (titles.length !== 1 || (firstChildHeading >= 0 && firstChildHeading < titles[0]) ||
    preconditionsStart < 0 || !preconditions || actionTable < 0 ||
    !steps.length || steps.some((line) => !/^\|[^|]*\S[^|]*\|[^|]*\|[^|]*\S[^|]*\|\s*$/.test(line))) {
    throw new Error("Pin a standalone vault case with a Title, Preconditions, and a populated Step Action / Data / Expected Result table.");
  }
  const parameterHeading = lines.findIndex((line) => line.trim() === "**Parameters:**");
  const nextField = lines.findIndex((line, index) => index > parameterHeading && (caseFieldLabel.test(line) || index === actionTable));
  const parameterLines = parameterHeading < 0 ? [] : lines.slice(parameterHeading + 1, nextField < 0 ? undefined : nextField);
  const groups = parameterLines.map((line) => line.trim()).filter(Boolean).map((line) => {
    const match = line.match(/^([^:]+):\s*(.+)$/);
    if (!match?.[1] || !match[2]) throw new Error("Use Name: Value, Value lines for vault case parameters.");
    const values = match[2].split(",").map((value) => value.trim()).filter(Boolean);
    if (!values.length) throw new Error("The pinned vault case has an empty parameter.");
    return [{ name: match[1].trim(), values }];
  });
  return { fields, groups, updated: undefined };
}

export async function pinManualCase(vault: string, request: ManualCaseRequest, signal: AbortSignal) {
  const source = request.reference.startsWith("SPT-")
    ? await readQaseCase(vault, request.reference, signal)
    : await readVaultCase(vault, request.reference);
  const digest = createHash("sha256").update(JSON.stringify({ fields: source.fields, groups: source.groups })).digest("hex");
  return manualCaseSchema.parse({
    reference: request.reference,
    sourceRevision: source.updated ? `${source.updated} · ${digest}` : digest,
    variant: selectManualVariant(source.groups, request),
    fields: source.fields,
  });
}
