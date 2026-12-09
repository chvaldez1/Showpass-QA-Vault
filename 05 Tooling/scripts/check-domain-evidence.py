"""Check the Showpass domain index and its cited local Git paths."""

import argparse
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys

DOMAIN_FOLDER = "02 Feature QA/Domain"
DOMAIN_INDEX = f"{DOMAIN_FOLDER}/Showpass Product Domain.md"
SOURCE_MAP = "01 Repositories/Showpass QA Source Map.md"
REPOSITORIES = ("web-app", "showpass-frontend", "showpass-playwright")


def git(repo, *arguments, stdin=None):
    return subprocess.run(
        ["git", "--no-optional-locks", "-C", str(repo), *arguments],
        input=stdin, capture_output=True, text=True, check=True,
    ).stdout


def section(text, heading):
    match = re.search(rf"^{re.escape(heading)}\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    return match[1].strip() if match else ""


def relative_path(text):
    path = PurePosixPath(text)
    return bool(text and not path.is_absolute() and "\\" not in text and
                all(part not in {"", ".", ".."} for part in text.split("/")))


def check(vault, repositories):
    problems = []
    notes = sorted((vault / DOMAIN_FOLDER).glob("*.md"))
    records = {note for note in notes if note != vault / DOMAIN_INDEX}
    index = (vault / DOMAIN_INDEX).read_text(encoding="utf-8")
    rows = re.findall(r"^\| \[\[([^\[\]|#]+)\]\] \| ([^|]+) \|$", section(index, "## Retrieval"), re.M)
    targets = [vault / f"{note}.md" for note, _ in rows]
    if not records or sorted(targets) != sorted(records):
        problems.append("The retrieval table must point to every domain record exactly once.")

    source_map = (vault / SOURCE_MAP).read_text(encoding="utf-8")
    pins = dict(re.findall(r"^\| ([\w-]+) \| [^|]+ \| `([0-9a-f]{40})` \|$", source_map, re.M))
    ids = {}
    citations = {name: set() for name in REPOSITORIES}
    for record in sorted(records):
        text = record.read_text(encoding="utf-8")
        frontmatter = re.match(r"\A---\n(.*?)\n---\n", text, re.S)
        key = re.search(r"^domain_id: (SP-[A-Z0-9]+(?:-[A-Z0-9]+)*)$", frontmatter[1], re.M) if frontmatter else None
        if not key:
            problems.append(f"{record.name}: missing or invalid domain_id")
        elif key[1] in ids:
            problems.append(f"{record.name}: duplicate {key[1]} (also in {ids[key[1]]})")
        else:
            ids[key[1]] = record.name

        checks = section(text, "## QA checks")
        if not checks or len(checks) + len("## QA checks\n\n") > 1300:
            problems.append(f"{record.name}: expected a QA checks excerpt of 1–1300 characters including its heading")

        cited = set()
        source = section(text, "## Source evidence")
        for line in source.splitlines():
            if not line.startswith("- ") or " | " not in line:
                continue
            repo, path, *locator = line[2:].split(" | ", 2)
            if repo not in citations or not relative_path(path) or not locator or not locator[0].strip():
                problems.append(f"{record.name}: invalid source row: {line}")
                continue
            cited.add(repo)
            citations[repo].add(path)
        if not {"web-app", "showpass-frontend"} <= cited:
            problems.append(f"{record.name}: add backend and frontend source references")

    for note in notes:
        for link in re.findall(r"\[\[([^\[\]|#]+)(?:[#|][^\]]*)?\]\]", note.read_text(encoding="utf-8")):
            target = link.rstrip("\\")
            if "/" in target and (not relative_path(target) or not (vault / f"{target}.md").is_file()):
                problems.append(f"{note.name}: unresolved note {target}")

    for name, paths in citations.items():
        if not paths:
            continue
        revision = pins.get(name)
        repo = repositories / name
        if not revision:
            problems.append(f"{name}: no pinned commit in {SOURCE_MAP}")
            continue
        try:
            git(repo, "cat-file", "-e", f"{revision}^{{commit}}")
            result = git(repo, "cat-file", "--batch-check",
                         stdin="".join(f"{revision}:{path}\n" for path in sorted(paths)))
            for path, entry in zip(sorted(paths), result.splitlines(), strict=True):
                if not re.fullmatch(r"[a-f0-9]+ blob \d+", entry):
                    problems.append(f"{name}: {path} is unavailable at {revision[:12]}")
            committed = git(repo, "diff", "--name-only", revision, "HEAD", "--", *sorted(paths)).splitlines()
            modified = git(repo, "diff", "--name-only", "HEAD", "--", *sorted(paths)).splitlines()
            for path in sorted(set(committed + modified)):
                problems.append(f"{name}: refresh the citation for {path}; current source differs from {revision[:12]}")
        except (subprocess.CalledProcessError, FileNotFoundError):
            problems.append(f"{name}: cannot read pinned local Git evidence at {repo} ({revision[:12]})")

    for problem in problems:
        print(problem, file=sys.stderr)
    if problems:
        return 1
    print(f"Checked {len(records)} domain records and {sum(map(len, citations.values()))} unique source paths at local pinned commits.")
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--vault", type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument("--repos-dir", type=Path, help="Directory containing the source checkouts, defaults to the vault's parent.")
    args = parser.parse_args()
    try:
        sys.exit(check(args.vault.resolve(), (args.repos_dir or args.vault.resolve().parent).resolve()))
    except (OSError, ValueError) as error:
        parser.exit(1, f"Cannot check the domain evidence: {error}\n")
