"""Generate the compact skill index at llm.txt from SKILL.md frontmatter."""

from __future__ import annotations

import json
import os
import re
import sys
import tempfile
import unicodedata
from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
INDEX_NAME = "llm.txt"
FRONTMATTER_FIELDS = ("name", "description")
GROUP_TITLES = {
    ("design", "ui"): ("Design", "UI"),
    ("design", "animate"): ("Design", "Motion and gesture"),
    ("coding", "rules"): ("Coding", "Rules"),
    ("coding", "test"): ("Coding", "Tests"),
}
GROUP_ORDER = tuple(GROUP_TITLES)
NAME_PATTERN = re.compile(r"^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
YAML_NON_STRING_NAMES = frozenset({"null", "true", "false", "yes", "no", "on", "off", "y", "n"})
UNSAFE_SCALAR_CATEGORIES = frozenset(("Cc", "Cs", "Zl", "Zp"))


class SkillFormatError(ValueError):
    """Raised when a skill file cannot be included in the index."""


@dataclass(frozen=True)
class Skill:
    name: str
    description: str
    relative_path: str


def parse_scalar(raw_value: str, relative_path: str, key: str) -> str:
    value = raw_value.strip()
    if not value:
        raise SkillFormatError(f"{relative_path}: frontmatter field {key!r} is empty")
    if value[0] != '"':
        raise SkillFormatError(
            f"{relative_path}: frontmatter field {key!r} must be a double-quoted JSON string"
        )
    try:
        decoded: object = json.loads(value)
    except json.JSONDecodeError as error:
        raise SkillFormatError(f"{relative_path}: invalid double-quoted JSON string for {key!r}") from error
    if not isinstance(decoded, str):
        raise SkillFormatError(f"{relative_path}: frontmatter field {key!r} must be a string")
    value = decoded
    if not value.strip():
        raise SkillFormatError(f"{relative_path}: frontmatter field {key!r} is empty")
    for character in value:
        if unicodedata.category(character) in UNSAFE_SCALAR_CATEGORIES:
            raise SkillFormatError(
                f"{relative_path}: frontmatter field {key!r} contains an unsafe control, "
                f"line-separator, or surrogate character U+{ord(character):04X}"
            )
    return value


def parse_name(raw_value: str, relative_path: str) -> str:
    name = raw_value.strip()
    if not name:
        raise SkillFormatError(f"{relative_path}: frontmatter field 'name' is empty")
    if not NAME_PATTERN.fullmatch(name) or name in YAML_NON_STRING_NAMES:
        raise SkillFormatError(
            f"{relative_path}: name must be an unquoted lowercase kebab-case identifier starting "
            "with a letter and must not be a YAML null or boolean keyword"
        )
    return name


def parse_skill_text(text: str, relative_path: str) -> tuple[str, str]:
    lines = text.splitlines()
    if not lines or lines[0] != "---":
        raise SkillFormatError(f"{relative_path}: frontmatter must start with ---")
    try:
        closing_index = lines.index("---", 1)
    except ValueError as error:
        raise SkillFormatError(f"{relative_path}: frontmatter is missing its closing ---") from error

    fields: dict[str, str] = {}
    for line in lines[1:closing_index]:
        key, separator, value = line.partition(":")
        if not separator or not key.isidentifier():
            raise SkillFormatError(f"{relative_path}: invalid frontmatter line: {line!r}")
        if key in fields:
            raise SkillFormatError(f"{relative_path}: duplicate frontmatter field {key!r}")
        fields[key] = parse_name(value, relative_path) if key == "name" else parse_scalar(value, relative_path, key)

    if tuple(fields) != FRONTMATTER_FIELDS:
        raise SkillFormatError(
            f"{relative_path}: frontmatter must contain only name and description in that order"
        )
    if not "\n".join(lines[closing_index + 1 :]).strip():
        raise SkillFormatError(f"{relative_path}: skill body is empty")
    return fields["name"], fields["description"]


def load_skills(root: Path) -> list[Skill]:
    skills_dir = root / "skills"
    if not skills_dir.is_dir():
        raise SkillFormatError(f"{skills_dir}: skills directory does not exist")

    paths = sorted(skills_dir.rglob("SKILL.md"), key=lambda path: path.relative_to(root).as_posix())
    skills: list[Skill] = []
    for path in paths:
        relative_path = path.relative_to(root).as_posix()
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError as error:
            raise SkillFormatError(f"{relative_path}: not valid UTF-8") from error
        name, description = parse_skill_text(text, relative_path)
        skills.append(Skill(name=name, description=description, relative_path=relative_path))
    if not skills:
        raise SkillFormatError(f"{skills_dir}: no SKILL.md files found")
    return skills


def skill_group(skill: Skill) -> tuple[str, str]:
    parts = Path(skill.relative_path).parts
    if len(parts) != 5 or parts[0] != "skills" or parts[-1] != "SKILL.md":
        raise SkillFormatError(
            f"{skill.relative_path}: skills must live at skills/<domain>/<group>/<name>/SKILL.md"
        )
    group = (parts[1], parts[2])
    if group not in GROUP_TITLES:
        raise SkillFormatError(
            f"{skill.relative_path}: no index section is defined for {parts[1]}/{parts[2]}"
        )
    return group


def render_index(skills: list[Skill]) -> str:
    grouped: dict[tuple[str, str], list[Skill]] = {group: [] for group in GROUP_ORDER}
    for skill in skills:
        grouped[skill_group(skill)].append(skill)

    lines = [
        "# USEAI Skills",
        "",
        "> A reusable library of English instructions for AI agents. Read only the skills needed for the task; task-based routes are in README.md.",
        "",
        "Generated from each skill's frontmatter by `scripts/generate_llm_txt.py`. Do not edit by hand; update the skill files and regenerate this index.",
    ]
    current_domain = ""
    for group in GROUP_ORDER:
        entries = grouped[group]
        if not entries:
            continue
        domain, branch = GROUP_TITLES[group]
        if domain != current_domain:
            lines.extend(["", f"## {domain}"])
            current_domain = domain
        lines.extend(["", f"### {branch}", ""])
        for skill in entries:
            lines.append(f"- [{skill.name}]({skill.relative_path}): {skill.description}")
    rendered = "\n".join(lines).rstrip() + "\n"
    try:
        rendered.encode("utf-8")
    except UnicodeEncodeError as error:
        raise SkillFormatError("the generated index cannot be encoded as UTF-8") from error
    return rendered


def read_existing_index(target: Path) -> str | None:
    if not target.exists():
        return None
    try:
        return target.read_bytes().decode("utf-8")
    except UnicodeDecodeError:
        return None


def write_index_atomically(target: Path, rendered: str) -> None:
    descriptor, temporary_name = tempfile.mkstemp(prefix=f".{INDEX_NAME}.", dir=target.parent)
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8", newline="\n") as stream:
            stream.write(rendered)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary_name, target)
    except BaseException:
        Path(temporary_name).unlink(missing_ok=True)
        raise


def main() -> int:
    try:
        skills = load_skills(ROOT)
        rendered = render_index(skills)
    except SkillFormatError as error:
        print(f"error: {error}", file=sys.stderr)
        return 1

    target = ROOT / INDEX_NAME
    existing = read_existing_index(target)
    if existing == rendered:
        print(f"{INDEX_NAME} is already up to date ({len(skills)} skills)")
        return 0
    try:
        write_index_atomically(target, rendered)
    except OSError as error:
        print(f"error: could not write {INDEX_NAME}: {error}", file=sys.stderr)
        return 1
    print(f"wrote {INDEX_NAME} ({len(skills)} skills)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
