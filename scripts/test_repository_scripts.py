"""Focused checks for the repository's index generator and Markdown link checks."""

from __future__ import annotations

import io
import tempfile
import unittest
from contextlib import redirect_stderr
from pathlib import Path
from unittest.mock import patch

import generate_llm_txt
import validate_skills


def write_skill(root: Path, description: str, name: str = "example-skill") -> None:
    directory = root / "skills" / "design" / "ui" / name
    directory.mkdir(parents=True)
    text = (
        "---\n"
        f"name: {name}\n"
        f"description: {description}\n"
        "---\n\n"
        "# Example\n"
    )
    (directory / "SKILL.md").write_text(text, encoding="utf-8", newline="\n")


class ScalarParsingTests(unittest.TestCase):
    def test_double_quoted_json_scalars_are_parsed(self) -> None:
        self.assertEqual(generate_llm_txt.parse_scalar('"Use when reviewing UI."', "x", "description"), "Use when reviewing UI.")
        self.assertEqual(generate_llm_txt.parse_scalar('"Use \\"quoted\\" guidance."', "x", "description"), 'Use "quoted" guidance.')

    def test_plain_single_quoted_and_ambiguous_scalars_are_rejected(self) -> None:
        for raw in (
            "Use when reviewing UI.",
            "'Use when reviewing UI.'",
            "Use when reviewing interfaces: covers dialogs and forms.",
            "Use when reviewing interfaces. # editor note",
            "null",
            "true",
            "[Use when reviewing UI.]",
            "{key: value}",
            "'Good' junk'",
            "| block",
        ):
            with self.subTest(raw=raw), self.assertRaises(generate_llm_txt.SkillFormatError):
                generate_llm_txt.parse_scalar(raw, "x", "description")

    def test_plain_names_are_kebab_case_and_not_yaml_keywords(self) -> None:
        self.assertEqual(generate_llm_txt.parse_name("example-skill", "x"), "example-skill")
        for invalid in ("Example", "example_skill", "-example", "example-", "2024-01-01", "null", "true", "false"):
            with self.subTest(invalid=invalid), self.assertRaises(generate_llm_txt.SkillFormatError):
                generate_llm_txt.parse_name(invalid, "x")

    def test_escaped_line_separators_controls_and_surrogates_are_rejected(self) -> None:
        for escaped in (r"\n", r"\u2028", r"\u0085", r"\u0000", r"\ud800"):
            with self.subTest(escaped=escaped), self.assertRaises(generate_llm_txt.SkillFormatError):
                generate_llm_txt.parse_scalar(f'"Safe prefix {escaped} suffix"', "x", "description")


class GeneratorTests(unittest.TestCase):
    def test_invalid_skill_keeps_existing_index_intact(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            write_skill(root, r'"Bad \ud800 escape"')
            index_path = root / "llm.txt"
            previous = "previous index\n"
            index_path.write_text(previous, encoding="utf-8", newline="\n")
            with (
                patch.object(generate_llm_txt, "ROOT", root),
                redirect_stderr(io.StringIO()),
            ):
                result = generate_llm_txt.main()
            self.assertEqual(result, 1)
            self.assertEqual(index_path.read_text(encoding="utf-8"), previous)
            self.assertEqual(list(root.glob(".llm.txt.*")), [])

    def test_corrupt_index_is_replaced_and_no_temporary_file_remains(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            write_skill(root, '"Use when checking an example skill."')
            (root / "llm.txt").write_bytes(b"\xff\xfe")
            with patch.object(generate_llm_txt, "ROOT", root):
                result = generate_llm_txt.main()
            self.assertEqual(result, 0)
            generated = (root / "llm.txt").read_text(encoding="utf-8")
            self.assertIn("- [example-skill](skills/design/ui/example-skill/SKILL.md): Use when checking an example skill.", generated)
            self.assertEqual(list(root.glob(".llm.txt.*")), [])


class MarkdownLinkTests(unittest.TestCase):
    def destinations(self, text: str) -> list[str]:
        return validate_skills.extract_markdown_destinations(text)

    def test_code_blocks_and_comments_are_ignored(self) -> None:
        text = "\n".join(
            [
                "~~~markdown",
                "[Fenced broken](missing-fenced.md)",
                "~~~",
                "``Use `[Inline broken](missing-inline.md)` in prose``",
                "<!-- [Comment only](absent-in-comment.md) -->",
                "    [Indented code](absent-in-indented-code.md)",
                "",
                "[Real link](README.md)",
            ]
        )
        self.assertEqual(self.destinations(text), ["README.md"])

    def test_inline_destinations_and_references_are_resolved(self) -> None:
        text = "\n".join(
            [
                "[Guide with spaces](<guide folder/Guide (v1).md>)",
                "[Guide with parentheses](guide-folder/Guide-(v2).md)",
                "[Escaped destination](guide\\(v1\\).md)",
                "[Reference][guide]",
                "",
                "[guide]: <guide folder/Guide (v3).md>",
                "[multiline]:",
                "  guide-folder/Next-line.md",
                "",
                "[multiline]",
            ]
        )
        self.assertEqual(
            self.destinations(text),
            [
                "guide%20folder/Guide%20(v1).md",
                "guide-folder/Guide-(v2).md",
                "guide(v1).md",
                "guide%20folder/Guide%20(v3).md",
                "guide-folder/Next-line.md",
            ],
        )

    def test_nested_image_and_link_are_both_returned(self) -> None:
        self.assertEqual(
            self.destinations("[![Badge](absent-nested-image.png)](README.md)"),
            ["README.md", "absent-nested-image.png"],
        )

    def test_inline_code_comment_opener_does_not_hide_later_links(self) -> None:
        text = (
            "Use `<!--` to start an HTML comment.\n\n"
            "[Broken after](absent-after-inline-comment-token.md)\n\n"
            "Then `-->` closes the displayed example.\n\n"
            "[Still checked](README.md)"
        )
        self.assertEqual(
            self.destinations(text),
            ["absent-after-inline-comment-token.md", "README.md"],
        )

    def test_list_continuation_paragraph_is_not_treated_as_code(self) -> None:
        text = "- Item\n\n    [Broken in list paragraph](absent-list-paragraph.md)\n"
        self.assertEqual(self.destinations(text), ["absent-list-paragraph.md"])

    def test_reference_definitions_inside_containers_and_multiline_labels(self) -> None:
        text = (
            "> [quoted]: absent-quoted.md\n\n"
            "- [listed]: absent-list.md\n\n"
            "[line one\nline two]: absent-multiline.md\n\n"
            "[escaped\\]]: absent-escaped.md\n\n"
            "[quoted] [listed] [line one line two] [escaped\\]]\n"
        )
        self.assertEqual(
            self.destinations(text),
            [
                "absent-quoted.md",
                "absent-list.md",
                "absent-multiline.md",
                "absent-escaped.md",
            ],
        )

    def test_table_links_are_checked(self) -> None:
        text = "| Guide |\n| --- |\n| [Table link](absent-table.md) |\n"
        self.assertEqual(self.destinations(text), ["absent-table.md"])


class LegacyNameTests(unittest.TestCase):
    def test_legacy_names_are_whole_tokens_only(self) -> None:
        errors: list[str] = []
        validate_skills.validate_legacy_names(
            "example.md", "Use coding-standards in prose. The tool my-coding-standards-archive is unrelated.", errors
        )
        self.assertEqual(len(errors), 1)
        self.assertIn("coding-standards", errors[0])


if __name__ == "__main__":
    unittest.main()
