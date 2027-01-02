import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { BuildPreset } from "./build-presets";

const testCasesFolder = "03 Test Cases";
const featureTerms: Record<string, string[]> = {
  "Box Office": ["boxoffice", "webboxoffice"],
  "Customer Accounts": ["my orders", "guest account"],
  "Customer Network": ["network management"],
  Customers: ["account credit", "venue customer"],
  "Custom Questions": ["order form", "guest questions", "attendee questions"],
  "Event Discovery": ["discovery", "public search"],
  Packages: ["ticket bundle", "weekend pass"],
  Reservations: ["guestlist"],
  Streaming: ["live stream", "livestream", "vimeo"],
  Workflows: ["event approval", "publish approval", "approval workflow"],
};
const alternateFolders = new Set(["Check-In", "Widgets"]);
const handbook = "00 Start Here/Showpass QA Handbook/13 Senior QA Integration Passes.md";
const libraryIndex = `${testCasesFolder}/Test Cases by Feature.md`;
const domainIndex = "02 Feature QA/Domain/Showpass Product Domain.md";
const handbookFolder = "00 Start Here/Showpass QA Handbook";
const sourceMap = "01 Repositories/Showpass QA Source Map.md";
const builderNotes: Record<BuildPreset, Record<string, string[]>> = {
  event: {
    "Events/00 Create and shared checks/Create event.md": ["SPT-764"],
    "Events/02 Manage/02 Tickets.md": ["SPT-5731", "SPT-5733", "SPT-5734"],
    "Events/02 Manage/05 Order form.md": ["SPT-3253"],
  },
  product: { "Products/inventory-qase-test-cases.md": ["SPT-4880", "SPT-5391", "SPT-5378"] },
  membership: {
    "Memberships/K-pop Club Monthly Membership - QA City.md": ["TC-04 Enrich the saved K-pop Draft", "TC-05 Publish the supporting Event and attach the Level benefit"],
    "Memberships/membership-benefit-seating-permissions-test-cases.md": [],
  },
  discount: {
    "Discounts/discount-creation-qase-gap-analysis.md": [],
    "Discounts/itemized-partial-apply-to-each-split-test-cases.md": [],
  },
  "ticket-credit": { "Ticket Credits/ticket-credits-page-qase-test-cases.md": [] },
  package: { "Packages/Packages QA Library.md": ["Setup and proof"], "Exchanges/Discounted Package Exchange Scenario.md": ["Follow one order through each decision"] },
  dashboard: {},
};

function noteHeadings(markdown: string) {
  return [...markdown.matchAll(/^(#{1,6})[ \t]+([^\r\n]+)$/gm)];
}

function builderExcerpt(markdown: string, sections: string[]) {
  if (!sections.length) return markdown.slice(0, 4800);
  const headings = noteHeadings(markdown);
  const excerpts = sections.flatMap((section) => {
    const index = headings.findIndex((heading) => heading[2] === section || heading[2].startsWith(`${section}:`));
    if (index < 0) return [];
    const start = headings[index];
    const end = headings.slice(index + 1).find((heading) => heading[1].length <= start[1].length)?.index;
    return [markdown.slice(start.index, end).trim().slice(0, 5200)];
  });
  return excerpts.join("\n\n") || markdown.slice(0, 4800);
}

function searchable(text: string) {
  return ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\b([a-z]{4,})s\b/g, "$1").trim()} `;
}

function indexedNote(index: string, folder: string) {
  const lines = index.split(/\r?\n/);
  const heading = lines.indexOf(`- **${folder}**`);
  if (heading < 0) return "";
  const link = lines[heading + 1]?.match(/\[\[([^#|\]]+)/)?.[1];
  const folderPrefix = `${testCasesFolder}/${folder}/`;
  return link?.startsWith(folderPrefix) && !link.split("/").includes("..") ? `${link}.md` : "";
}

async function readNote(vault: string, note: string) {
  try {
    return await readFile(/* turbopackIgnore: true */ resolve(vault, note), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  }
}

async function readSection(vault: string, note: string, heading: string) {
  const lines = (await readNote(vault, note)).split(/\r?\n/);
  const start = lines.indexOf(heading);
  if (start === -1) return "";
  const end = lines.findIndex((line, index) => index > start && line.startsWith("#"));
  return lines.slice(start, end === -1 ? undefined : end).join("\n").trim();
}

async function readDomainChecks(vault: string, subject: string) {
  const index = await readSection(vault, domainIndex, "## Retrieval");
  const terms = searchable(subject);
  const candidates = [...index.matchAll(/^\| \[\[(02 Feature QA\/Domain\/[^\[\]|#]+)\]\] \| ([^|]+) \|$/gm)];
  const matches = candidates.filter(([, path, keywords]) =>
    !path.split("/").some((part) => part.startsWith(".") || part.includes("\\")) &&
    keywords.split(",").some((keyword) => keyword.trim() && terms.includes(searchable(keyword))),
  );
  const paths = [...new Set(matches.map(([, note]) => `${note}.md`))];
  return Promise.all(paths.map(async (path) => {
    const text = await readSection(vault, path, "## QA checks");
    return { path, text: text.length <= 1300 ? text : "" };
  }));
}

async function readMatchingFeatures(vault: string, subject: string, build: boolean) {
  if (!subject.trim()) return [];
  const terms = searchable(subject);
  const [folders, index] = await Promise.all([
    readdir(/* turbopackIgnore: true */ resolve(vault, testCasesFolder), { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return [];
      throw error;
    }),
    readSection(vault, libraryIndex, "## Feature Index"),
  ]);
  const matches = new Map<string, string>();
  for (const folder of folders.sort((a, b) => b.name.length - a.name.length)) {
    if (!folder.isDirectory() || alternateFolders.has(folder.name)) continue;
    const name = searchable(folder.name);
    const aliases = featureTerms[folder.name] ?? [];
    const subjectTerms = folder.name === "Orders" ? terms.replace(/\border form\b/g, " ") : terms;
    if (!matches.has(name) && [name, ...aliases.map(searchable)].some((term) => subjectTerms.includes(term))) {
      matches.set(name, folder.name);
    }
  }
  const entries = await Promise.all([...matches.values()].slice(0, 4).map(async (name) => {
    const path = `${testCasesFolder}/${name}`;
    const libraryNote = `${path}/${name} QA Library.md`;
    const library = await readNote(vault, libraryNote);
    const note = library ? libraryNote : indexedNote(index, name);
    const markdown = library || (note ? await readNote(vault, note) : "");
    if (!markdown) return [];
    const introduction = markdown.split(/^## Draft cases\s*$/m)[0].trim().slice(0, build ? 6500 : 1000);
    const drafts = markdown.match(/^### TC-\d+:.+$/gm)?.filter((heading) => !introduction.includes(heading)).slice(0, 5).join("\n") ?? "";
    return [{ path: note, text: [introduction, drafts].filter(Boolean).join("\n\n") }];
  }));
  return entries.flat();
}

export async function readScenarioKnowledge(vault: string, subject = "", build?: BuildPreset, purpose: "browser" | "draft" = "browser") {
  const technique = purpose === "draft"
    ? ["02 Early Risk Review and Test Design.md", "### Use risk combinations instead of every permutation"]
    : ["04 Manual and Exploratory Testing.md", "### Investigate one unexpected result"];
  const [handbookGuidance, journeys, matches, selected, buildStandard, domainChecks, testProof] = await Promise.all([
    build ? readSection(vault, handbook, "### Start with the setup and follow the records")
      : readSection(vault, `${handbookFolder}/${technique[0]}`, technique[1]),
    build ? readSection(vault, libraryIndex, "## Connected feature journeys") : "",
    readMatchingFeatures(vault, subject, Boolean(build)),
    Promise.all(Object.entries(build ? builderNotes[build] : {}).map(async ([name, sections]) => {
      const path = `${testCasesFolder}/${name}`;
      return { path, text: builderExcerpt(await readNote(vault, path), sections) };
    })),
    build ? readSection(vault, handbook, "### Build standard for /manage/") : "",
    readDomainChecks(vault, subject),
    build ? "" : readSection(vault, "00 Start Here/World-Class Software Quality Standard.md", "### Proof required for every test"),
  ]);
  const notes = new Map(matches.map(({ path, text }) => [path, text]));
  for (const { path, text } of selected) if (text) notes.set(path, text);
  if (build && !notes.size && journeys) notes.set(libraryIndex, journeys);
  const references = build ? [...new Set(Array.from(notes, ([path, text]) =>
    noteHeadings(text).map((heading) => `${path}#${heading[2].trim()}`)).flat())] : [];
  const domainGuidance = domainChecks.flatMap(({ path, text }) =>
    text ? [`${path}#QA checks\n${text}`] : [`No usable QA checks excerpt in ${path}. Verify the rule from current evidence.`]);
  const techniqueReference = build ? `${handbook}#Start with the setup and follow the records`
    : `${handbookFolder}/${technique[0]}#${technique[1].replace(/^#+ /, "")}`;
  const guidance = [
    testProof,
    handbookGuidance && `${techniqueReference}\n${handbookGuidance}`,
    buildStandard,
    ...domainGuidance,
    journeys,
    ...Array.from(notes, ([path, text]) => `${path}\n\n${text}`),
    references.length ? `Exact test library references for the build plan:\n${references.join("\n")}` : ""]
    .filter(Boolean).join("\n\n");
  return {
    context: `Start from the assignment and cite the selected handbook technique and business proof. Domain excerpts and historical cases are research leads. Establish expectations from the applicable requirement or public documentation. Use pinned source for implemented behavior and scoped browser evidence for observed behavior. Mark unresolved rules and combinations as unknown. See ${domainIndex} and ${sourceMap} for discovery and revisions.${guidance ? `\n\n${guidance}` : ""}`,
    references,
  };
}
