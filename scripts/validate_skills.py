"""Validate skill metadata, repository structure, links, and the generated index."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import unquote

from markdown_it import MarkdownIt
from markdown_it.token import Token

from generate_llm_txt import (
    INDEX_NAME,
    NAME_PATTERN,
    Skill,
    SkillFormatError,
    load_skills,
    render_index,
    skill_group,
)


ROOT = Path(__file__).resolve().parent.parent
MAX_DESCRIPTION_LENGTH = 500
CJK_PATTERN = re.compile(
    "[\u2e80-\u2fff\u3000-\u303f\u3040-\u30ff\u3100-\u312f"
    "\u31a0-\u31bf\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef]"
)
LEGACY_NAMES = (
    "app-design",
    "tob-ui-design",
    "toc-ui-design",
    "web-experience-design",
    "coding-standards",
    "delivery-workflow",
    "state-and-timing",
    "testing-and-verification",
)
LEGACY_NAME_PATTERN = re.compile(
    r"(?<![a-z0-9-])(?:" + "|".join(re.escape(name) for name in LEGACY_NAMES) + r")(?![a-z0-9-])"
)
RELATED_SKILLS_HEADING = re.compile(r"^## Related skills\s*$", re.MULTILINE)
EXTERNAL_PREFIXES = ("http://", "https://", "mailto:", "tel:", "data:")
REQUIRED_DOCUMENTS = ("README.md", "AGENTS.md", "CONTRIBUTING.md", "LICENSE", INDEX_NAME)
MARKDOWN = MarkdownIt("commonmark").enable("table")


def line_number(text: str, offset: int) -> int:
    return text.count("\n", 0, offset) + 1


def has_cjk(path: Path, relative_path: str, errors: list[str]) -> None:
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        errors.append(f"{relative_path}: not valid UTF-8")
        return
    match = CJK_PATTERN.search(text)
    if match:
        errors.append(
            f"{relative_path}:{line_number(text, match.start())}: "
            "CJK characters are not allowed in the English library"
        )


def collect_markdown_destinations(tokens: list[Token]) -> list[str]:
    destinations: list[str] = []
    for token in tokens:
        if token.type == "link_open":
            href = token.attrGet("href")
            if href is not None:
                destinations.append(href)
        elif token.type == "image":
            source = token.attrGet("src")
            if source is not None:
                destinations.append(source)
        if token.children:
            destinations.extend(collect_markdown_destinations(token.children))
    return destinations


def extract_markdown_destinations(text: str) -> list[str]:
    return collect_markdown_destinations(MARKDOWN.parse(text))


def validate_legacy_names(relative_path: str, text: str, errors: list[str]) -> None:
    for match in LEGACY_NAME_PATTERN.finditer(text):
        errors.append(
            f"{relative_path}:{line_number(text, match.start())}: "
            f"legacy skill name {match.group(0)!r} is still referenced"
        )


def validate_skill_tree(root: Path, skills: list[Skill], errors: list[str]) -> None:
    skills_dir = root / "skills"
    skill_dirs = {(root / skill.relative_path).parent.resolve() for skill in skills}
    names: dict[str, str] = {}

    for skill in skills:
        path = root / skill.relative_path
        if not NAME_PATTERN.fullmatch(skill.name) or len(skill.name) > 64:
            errors.append(
                f"{skill.relative_path}: name must be lowercase kebab-case starting with a letter "
                "and at most 64 characters"
            )
        if path.parent.name != skill.name:
            errors.append(
                f"{skill.relative_path}: name {skill.name!r} does not match directory {path.parent.name!r}"
            )
        if skill.name in names:
            errors.append(f"{skill.relative_path}: duplicate skill name also used by {names[skill.name]}")
        names[skill.name] = skill.relative_path
        if len(skill.description) > MAX_DESCRIPTION_LENGTH:
            errors.append(
                f"{skill.relative_path}: description is {len(skill.description)} characters; "
                f"the repository limit is {MAX_DESCRIPTION_LENGTH}"
            )
        try:
            skill_group(skill)
        except SkillFormatError as error:
            errors.append(str(error))
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            errors.append(f"{skill.relative_path}: not valid UTF-8")
            continue
        if not RELATED_SKILLS_HEADING.search(text):
            errors.append(f"{skill.relative_path}: missing required '## Related skills' section")
        validate_legacy_names(skill.relative_path, text, errors)

    for path in sorted(skills_dir.rglob("*")):
        if not path.is_file():
            continue
        relative_path = path.relative_to(root).as_posix()
        is_inside_skill = any(parent in skill_dirs for parent in path.resolve().parents)
        if not is_inside_skill:
            errors.append(f"{relative_path}: file is outside a skill directory")
        if path.suffix.lower() in {".md", ".txt", ".svg"}:
            has_cjk(path, relative_path, errors)


def validate_links(root: Path, errors: list[str]) -> int:
    checked_paths: list[Path] = []
    for name in ("README.md", "AGENTS.md", "CONTRIBUTING.md"):
        path = root / name
        if path.is_file():
            checked_paths.append(path)
    checked_paths.extend(sorted((root / "skills").rglob("*.md")))
    index_path = root / INDEX_NAME
    if index_path.is_file():
        checked_paths.append(index_path)

    resolved_root = root.resolve()
    checked_count = 0
    for path in checked_paths:
        relative_path = path.relative_to(root).as_posix()
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            errors.append(f"{relative_path}: not valid UTF-8")
            continue
        for raw_destination in extract_markdown_destinations(text):
            destination = raw_destination.strip()
            if (
                not destination
                or destination.startswith("#")
                or destination.lower().startswith(EXTERNAL_PREFIXES)
            ):
                continue
            local_path = unquote(destination.split("#", 1)[0].split("?", 1)[0])
            if not local_path:
                continue
            target = (
                (root / local_path.lstrip("/"))
                if local_path.startswith("/")
                else (path.parent / local_path)
            ).resolve()
            if not target.is_relative_to(resolved_root):
                errors.append(f"{relative_path}: link escapes the repository: {destination}")
                continue
            checked_count += 1
            if not target.exists():
                errors.append(f"{relative_path}: broken local link: {destination}")
    return checked_count


def validate_repository(root: Path) -> tuple[list[str], int]:
    errors: list[str] = []
    for name in REQUIRED_DOCUMENTS:
        path = root / name
        if not path.is_file() or path.stat().st_size == 0:
            errors.append(f"{name}: required document is missing or empty")
    for name in ("README.md", "AGENTS.md", "CONTRIBUTING.md", INDEX_NAME):
        path = root / name
        if path.is_file():
            has_cjk(path, name, errors)
            try:
                validate_legacy_names(name, path.read_text(encoding="utf-8"), errors)
            except UnicodeDecodeError:
                pass

    try:
        skills = load_skills(root)
    except SkillFormatError as error:
        errors.append(str(error))
        return errors, 0

    validate_skill_tree(root, skills, errors)
    try:
        expected_index = render_index(skills)
    except SkillFormatError as error:
        errors.append(str(error))
    else:
        index_path = root / INDEX_NAME
        if not index_path.is_file():
            errors.append(f"{INDEX_NAME}: generated index is missing; run python scripts/generate_llm_txt.py")
        else:
            try:
                actual_index = index_path.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                errors.append(f"{INDEX_NAME}: not valid UTF-8; run python scripts/generate_llm_txt.py")
            else:
                if actual_index != expected_index:
                    errors.append(f"{INDEX_NAME}: out of date; run python scripts/generate_llm_txt.py")

    checked_links = validate_links(root, errors)
    return errors, checked_links


def main() -> int:
    errors, checked_links = validate_repository(ROOT)
    if errors:
        print(f"Validation failed with {len(errors)} error(s):", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1
    skills = load_skills(ROOT)
    print(f"Validation passed: {len(skills)} skills, {checked_links} local links, {INDEX_NAME} is up to date.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
