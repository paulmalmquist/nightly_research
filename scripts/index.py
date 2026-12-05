"""Regenerate the Markdown navigation for Paul's research archive. Requires Python 3.9+."""

import argparse
import re
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import quote


@dataclass
class Brief:
    date: str
    path: Path
    ideas: list


# The source briefs use both Markdown headings and numbered, bold titles.
HEADING = re.compile(r"^(?:#{1,6} +|\*\*(?=\d)|(?=\d[.)] +\*\*))([1-9]\d*)[.)] +(.+)")
SERIES = {"briefs": "Nightly research", "scout": "Paul OS App Scout"}
TOPICS = {
    "Creative technology and citizen science": r"creativ|music|citizen science|game |film",
    "Technical leadership and learning": r"leadership|communication|technical learning|education|teaching|study|learning science",
    "Planning, supply chain and finance": r"planning|supply chain|procurement|schedul|finops|finance|cost engineering",
    "Manufacturing and quality": r"manufactur|quality|metrology|inspection|materials",
    "Knowledge and retrieval": r"retrieval|knowledge|search",
    "Applied ML and statistics": r"machine learning|applied (ml|ai|statistics)|causal|forecast",
    "Aerospace, telemetry and test": r"aerospace|aeronaut|telemetry|test|propulsion|space operations",
    "Data engineering and architecture": r"data (engineering|architect|model)|analytics engineering|storage|database",
    "Analytics and visualization": r"analytics|visualization|report|dashboard|business intelligence",
    "Platform reliability and access": r"reliability|platform|security|observability|authorization|infrastructure|identity",
    "Engineering productivity and internal products": r"engineering productivity|developer|product|workflow|software",
}


def topic(label):
    # Keep the domain separate from the suggested action (e.g. "manufacturing / study").
    domain = re.split(r" (?:/|·|—) ", label, maxsplit=1)[0]
    matches = []
    for name, pattern in TOPICS.items():
        match = re.search(pattern, domain, re.I)
        if match:
            matches.append((match.start(), name))
    return min(matches)[1] if matches else "Other research"


def nightly_ideas(text, filename):
    lines = text.splitlines()
    ideas = []
    for i, line in enumerate(lines):
        match = HEADING.match(line.strip())
        if not match:
            continue
        if int(match[1]) != len(ideas) + 1:
            break
        title = match[2].replace("*", "").strip()
        following = next((s.strip() for s in lines[i + 1:i + 4] if s.strip()), "")
        if re.match(r"^\*\*Category/type:", following, re.I):
            category = following.partition(":")[2].strip("* ")
        elif following.startswith("*") and not following.startswith("**"):
            category = following.strip("* ")
        else:
            # Embedded category/type appears after a spaced em dash or middle dot.
            split = re.split(r" (?:—|·) ", title, maxsplit=1)
            title, category = split if len(split) == 2 else (title, "")
        ideas.append((title, topic(category)))
    if not ideas:
        raise ValueError(f"No numbered recommendation headings found in {filename}")
    return ideas


def collect(root):
    records = []
    for series in SERIES:
        for path in sorted((root / series).glob("[0-9][0-9][0-9][0-9]/*.md")):
            match = re.search(r"\d{4}-\d{2}-\d{2}", path.name)
            if not match:
                raise ValueError(f"Missing date in {path.name}")
            if series == "briefs":
                ideas = nightly_ideas(path.read_text(encoding="utf-8-sig"), path.name)
            else:
                slug = path.stem[match.end():].lstrip("-")
                slug = re.sub(r"^paulos-", "", slug)
                ideas = [(slug.replace("-", " ").title(), "Paul OS App Scout")]
            records.append(Brief(match[0], path.relative_to(root), ideas))
    return sorted(records, key=lambda brief: brief.date, reverse=True)


def link(label, path):
    label = label.replace("[", r"\[").replace("]", r"\]")
    return f"[{label}]({quote(path.as_posix(), safe='/')})"


def write(root, filename, lines):
    (root / filename).write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")


def generate(root):
    records = collect(root)
    nightly = [b for b in records if b.path.parts[0] == "briefs"]
    scouts = [b for b in records if b.path.parts[0] == "scout"]
    ideas = sum(len(b.ideas) for b in nightly)
    readme = [
        "# Paul’s research archive", "",
        f"{len(nightly)} nightly briefs with {ideas} recommendations, plus {len(scouts)} earlier Paul OS App Scout proposals. Open a brief to read the recommendation, sources and research notes.", "",
        "[Browse by topic](TOPICS.md) · [Browse every brief by date and series](DATES.md)", "",
        "## Latest nightly briefs", "",
    ]
    for b in nightly[:5]:
        readme.append(f"- **{b.date}** · {link(b.ideas[0][0], b.path)}")
    reports = sorted(p.relative_to(root) for p in (root / "reports").rglob("*") if p.is_file())
    if reports:
        readme.extend(["", "## Research reports", ""])
        readme.extend(f"- {link(p.name, p)}" for p in reports)
    readme.extend(["", "## Adding a brief", "",
                   "Keep the dated Markdown file in `briefs/YYYY/` for nightly research or `scout/YYYY/` for the original App Scout series. Run `python3 scripts/index.py` from the repository root, then commit the new brief and refreshed indexes."])
    write(root, "README.md", readme)

    dates = ["# Research by date", "", "[Home](README.md) · [Topic index](TOPICS.md)", ""]
    for series, group in [(SERIES["briefs"], nightly), (SERIES["scout"], scouts)]:
        dates.extend([f"## {series}", ""])
        prev_month = None
        for b in group:
            if b.date[:7] != prev_month:
                dates.extend(["", f"### {b.date[:7]}", ""])
                prev_month = b.date[:7]
            dates.append(f"- {b.date} · {link(b.ideas[0][0], b.path)}")
        dates.append("")
    write(root, "DATES.md", dates)

    by_topic = defaultdict(list)
    for b in records:
        for number, (title, category) in enumerate(b.ideas, start=1):
            position = f" · #{number}" if b.path.parts[0] == "briefs" else ""
            by_topic[category].append(f"- {b.date}{position} · {link(title, b.path)}")
    topics = ["# Research by topic", "", "[Home](README.md) · [Date index](DATES.md)", "",
              "Each link opens the original brief. The number identifies the idea within it.", ""]
    for name in sorted(by_topic):
        anchor = re.sub(r"[^\w -]", "", name.lower()).replace(" ", "-")
        topics.append(f"- [{name}](#{anchor}) ({len(by_topic[name])})")
    for name in sorted(by_topic):
        topics.extend(["", f"## {name}", ""])
        topics.extend(by_topic[name])
    write(root, "TOPICS.md", topics)
    print(f"Indexed {len(nightly)} nightly briefs, {ideas} ideas and {len(scouts)} scouts.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=".", type=Path, help="Repository root (default: current directory)")
    generate(parser.parse_args().root.resolve())
