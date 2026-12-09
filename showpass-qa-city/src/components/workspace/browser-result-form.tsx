"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { browserFindingsSchema, type BrowserFinding } from "@/lib/workspace/browser-finding";
import { asBuilderWorkflow, browserOutcomeLabels, browserOutcomes, browserResultSchema } from "@/lib/workspace/qa-workflow";
import type { Run } from "@/lib/workspace/schema";
import { FindingFields } from "./browser-findings";
import type { QaJob } from "@/lib/workspace/job";

type Outcome = typeof browserOutcomes[number];
const outcomeOptions = browserOutcomes.map((value) => ({ value, label: browserOutcomeLabels[value] }));

const pilotFields = {
  purchase: [{ name: "orderReference", label: "Saved order reference" }, { name: "issued", label: "Tickets issued", count: true }],
  "send-transfer": [{ name: "transferReference", label: "Safe transfer reference" }, { name: "pending", label: "Tickets pending", count: true }, { name: "retained", label: "Tickets retained", count: true }],
  "accept-transfer": [{ name: "accepted", label: "Tickets accepted and found in Account", count: true }],
} satisfies Record<string, { name: string; label: string; count?: boolean }[]>;

export function BrowserResultForm({ result, workflow, eventPreview, pilotJob, pending, onSubmit }: {
  result: Run["browserResult"];
  workflow: NonNullable<Run["workflow"]>;
  eventPreview: boolean;
  pilotJob?: QaJob;
  pending: boolean;
  onSubmit: (outcome: Outcome, fields: FormData, findings: BrowserFinding[]) => void;
}) {
  const [outcome, setOutcome] = useState<Outcome | "">(result?.outcome ?? "");
  const [attempted, setAttempted] = useState(false);
  const [summaryError, setSummaryError] = useState("");
  const [findings, setFindings] = useState(result?.findings ?? []);
  const [checkFindings, setCheckFindings] = useState(false);
  const outcomeRef = useRef<HTMLButtonElement>(null);
  const summaryRef = useRef<HTMLTextAreaElement>(null);
  const evidenceRef = useRef<HTMLInputElement>(null);
  const [evidenceError, setEvidenceError] = useState("");
  const addFindingRef = useRef<HTMLButtonElement>(null);
  const newFindingId = useRef<string>(null);
  const builderWorkflow = asBuilderWorkflow(workflow);
  const parsedFindings = browserFindingsSchema.safeParse(findings);
  const findingErrors: Partial<Record<keyof BrowserFinding, string>>[] = [];
  if (checkFindings && !parsedFindings.success) {
    for (const { path: [index, key], message } of parsedFindings.error.issues) {
      if (typeof index === "number" && typeof key === "string") {
        (findingErrors[index] ??= {})[key as keyof BrowserFinding] = message;
      }
    }
  }

  useEffect(() => {
    outcomeRef.current?.focus();
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (!outcome) {
      setAttempted(true);
      outcomeRef.current?.focus();
      return;
    }
    const fields = new FormData(event.currentTarget);
    const summary = browserResultSchema.shape.summary.safeParse(fields.get("summary"));
    if (!summary.success) {
      setSummaryError(summary.error.issues[0].message);
      summaryRef.current?.focus();
      return;
    }
    if (outcome === "passed" && !String(fields.get("evidenceReference") ?? "").trim()) {
      setEvidenceError("Enter the report and check that show the approved outcome was verified.");
      evidenceRef.current?.focus();
      return;
    }
    if (!parsedFindings.success) {
      setCheckFindings(true);
      return;
    }
    onSubmit(outcome, fields, parsedFindings.data);
  }

  function addFinding() {
    const finding: BrowserFinding = {
      id: crypto.randomUUID(), kind: "suspected-bug", title: "", actual: "", expected: "", impact: "", evidence: "", followUp: "",
    };
    newFindingId.current = finding.id;
    setFindings((current) => [...current, finding]);
  }

  return (
    <form data-testid="run-browser-result-form" className="grid gap-2 border-t pt-3" onSubmit={submit}>
      <FormField testId="run-result-outcome" label="Outcome" error={attempted && !outcome ? "Choose an outcome." : undefined}>
        {(field) => (
          <Select
            {...field}
            ref={outcomeRef}
            value={outcome}
            onValueChange={setOutcome}
            options={outcomeOptions}
            placeholder="Choose an outcome"
            required
          />
        )}
      </FormField>
      <FormField testId="run-result-summary" label="What happened?" error={summaryError}>
        {(field) => <Textarea {...field} ref={summaryRef} name="summary" maxLength={browserResultSchema.shape.summary.maxLength ?? undefined} rows={3} defaultValue={result?.summary} onChange={() => setSummaryError("")} placeholder="Describe the approved result you observed or the exact check that stopped" required />}
      </FormField>
      <FormField testId="run-result-evidence" label="Evidence reference" error={outcome === "passed" ? evidenceError : undefined}>
        {(field) => <Input {...field} ref={evidenceRef} name="evidenceReference" maxLength={1000} defaultValue={result?.evidenceReference} onChange={() => setEvidenceError("")} placeholder="Vault report link and check ID, or a traceable evidence reference" />}
      </FormField>
      {eventPreview && (
        <FormField testId="run-result-preview" label="Beta Event Preview URL">
          {(field) => <Input {...field} name="preview" type="url" maxLength={1000} defaultValue={result?.preview} />}
        </FormField>
      )}
      {outcome === "passed" && pilotJob && pilotJob in pilotFields &&
        pilotFields[pilotJob as keyof typeof pilotFields].map(({ name, label, ...options }) => {
          const count = "count" in options && options.count;
          return (
            <FormField key={name} testId={`run-pilot-${name}`} label={label}>
              {(field) => <Input {...field} name={name} type={count ? "number" : "text"} min={count ? 0 : undefined} maxLength={count ? undefined : 80} required />}
            </FormField>
          );
        })
      }
      {builderWorkflow && (
        <FormField testId="run-result-records" label={builderWorkflow === "organizer-builder" ? "Saved Events, Products or Memberships (optional JSON)" : "Saved Showpass records (JSON)"}>
          {(field) => <Textarea {...field} name="records" rows={5} maxLength={24_000} defaultValue={result?.records ? JSON.stringify(result.records, null, 2) : ""} placeholder="Paste supported saved records returned by the builder in Codex." className="font-mono" />}
        </FormField>
      )}
      <section aria-label="Findings" data-testid="run-result-findings" className="grid min-w-0 gap-3 border-t py-3">
        <h4 className="font-medium">Findings</h4>
        {findings.map((finding, index) => (
          <FindingFields key={finding.id} finding={finding} index={index} errors={findingErrors[index]}
            titleRef={(input) => {
              if (input && newFindingId.current === finding.id) {
                newFindingId.current = null;
                input.focus();
              }
            }}
            onChange={(updated) => setFindings((current) => current.map((entry) => entry.id === finding.id ? updated : entry))}
            onRemove={() => {
              setFindings((current) => current.filter((entry) => entry.id !== finding.id));
              addFindingRef.current?.focus();
            }}
          />
        ))}
        <Button ref={addFindingRef} data-testid="run-add-finding" type="button" variant="outline" className="justify-self-start" disabled={pending} onClick={addFinding}>
          Add finding
        </Button>
      </section>
      <Button data-testid="run-result-save" type="submit" className="justify-self-start" disabled={pending}>
        {pending ? "Saving…" : "Save result"}
      </Button>
    </form>
  );
}
