#!/usr/bin/env python3
"""Simple zero-dependency CI validator for the plumbing Obsidian vault."""

from __future__ import annotations

import collections
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IGNORED_DIRS = {".git", ".github", ".trash", "scripts"}
FORBIDDEN_OBSIDIAN_FILES = {
    "workspace.json",
    "workspace-mobile.json",
    "workspaces.json",
}
REQUIRED_FRONTMATTER_KEYS = ("type", "tags")

FENCED_CODE_RE = re.compile(r"```.*?```", re.DOTALL)
INLINE_CODE_RE = re.compile(r"`[^`]*`")
WIKI_LINK_RE = re.compile(r"!?\[\[([^\]]+)\]\]")
MD_LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")


def iter_markdown_files(root: Path) -> list[Path]:
    files: list[Path] = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d not in IGNORED_DIRS)
        for name in sorted(filenames):
            if name.endswith(".md"):
                files.append(Path(dirpath) / name)
    return files


def check_obsidian_configs(root: Path) -> list[str]:
    errors: list[str] = []
    obs_dir = root / ".obsidian"
    if not obs_dir.is_dir():
        return errors

    for path in sorted(obs_dir.iterdir()):
        if path.name in FORBIDDEN_OBSIDIAN_FILES:
            errors.append(
                f"{path.relative_to(root)}: device-specific Obsidian state file should not be tracked"
            )
            continue
        if path.suffix == ".json":
            try:
                json.loads(path.read_text(encoding="utf-8"))
            except json.JSONDecodeError as exc:
                errors.append(f"{path.relative_to(root)}: invalid JSON ({exc})")
    return errors


def check_frontmatter(rel: Path, text: str) -> list[str]:
    errors: list[str] = []
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return [f"{rel}: missing YAML frontmatter opening '---'"]

    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        return [f"{rel}: unclosed YAML frontmatter block"]

    fm_lines = lines[1:end_idx]
    present_keys: set[str] = set()
    for line in fm_lines:
        if not line.strip() or line.startswith((" ", "\t", "#", "-")):
            continue
        if ":" not in line:
            errors.append(f"{rel}: malformed frontmatter line: {line!r}")
            continue
        key = line.split(":", 1)[0].strip()
        present_keys.add(key)

    for required in REQUIRED_FRONTMATTER_KEYS:
        if required not in present_keys:
            errors.append(f"{rel}: frontmatter missing required key '{required}'")
    return errors


def strip_code(text: str) -> str:
    text = FENCED_CODE_RE.sub("", text)
    return INLINE_CODE_RE.sub("", text)


def main() -> int:
    errors: list[str] = []
    errors.extend(check_obsidian_configs(ROOT))

    md_files = iter_markdown_files(ROOT)
    if not md_files:
        print("FAIL: no markdown files found in repository", file=sys.stderr)
        return 1

    stems: dict[str, list[Path]] = collections.defaultdict(list)
    rel_no_ext: set[str] = set()
    all_rel_paths: set[str] = set()

    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in IGNORED_DIRS)
        for name in filenames:
            rel_str = (Path(dirpath) / name).relative_to(ROOT).as_posix()
            all_rel_paths.add(rel_str)

    for path in md_files:
        rel = path.relative_to(ROOT)
        stems[path.stem].append(rel)
        rel_no_ext.add(rel.with_suffix("").as_posix())

    for stem, paths in sorted(stems.items()):
        if len(paths) > 1:
            joined = ", ".join(p.as_posix() for p in paths)
            errors.append(f"Duplicate note name '{stem}': {joined}")

    wiki_link_count = 0
    for path in md_files:
        rel = path.relative_to(ROOT)
        text = path.read_text(encoding="utf-8")

        if rel.as_posix() != "README.md":
            errors.extend(check_frontmatter(rel, text))

        cleaned = strip_code(text)

        for match in WIKI_LINK_RE.finditer(cleaned):
            raw = match.group(1).strip()
            target = raw.split("|", 1)[0].split("#", 1)[0].strip()
            if not target or "{{" in target:
                continue
            wiki_link_count += 1
            if (
                target not in stems
                and target not in rel_no_ext
                and target not in all_rel_paths
            ):
                errors.append(f"{rel}: broken wiki-link [[{raw}]]")

        for match in MD_LINK_RE.finditer(cleaned):
            href = match.group(1).strip().split()[0]
            if (
                not href
                or href.startswith(("http://", "https://", "mailto:", "#"))
                or "{{" in href
            ):
                continue
            local_target = href.split("#", 1)[0]
            if not local_target:
                continue
            resolved = (path.parent / local_target).resolve()
            if not resolved.exists():
                errors.append(f"{rel}: broken relative link ({href})")

    if errors:
        print(f"Vault CI FAILED with {len(errors)} error(s):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(
        f"Vault CI PASSED: {len(md_files)} markdown files, "
        f"{wiki_link_count} wiki-links, and .obsidian configs verified."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
