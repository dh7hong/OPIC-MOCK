"""
Builds the beginner course's lesson data from the two Word editions of the
curriculum:

  curriculum-teacher-edition.docx  answers, listening scripts, model answers
  curriculum.docx                  the student's homework checklist

Writes lib/learn/data/course.json (the 36-lesson map) and one
lib/learn/data/lesson-NN.json per imported lesson. The .docx files are not
committed; re-run this after editing them.

    python scripts/import-curriculum.py            # lessons 1-3
    python scripts/import-curriculum.py --through 12

Standard library only.
"""

import argparse
import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "lib" / "learn" / "data"


def text_of(el):
    return "".join(t.text or "" for t in el.iter(W + "t")).strip()


def read_blocks(path):
    """The document body as a flat list of paragraphs and tables, in order."""
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    blocks = []
    for el in root.find(W + "body"):
        if el.tag == W + "p":
            t = text_of(el)
            if not t:
                continue
            st = el.find(f"{W}pPr/{W}pStyle")
            style = st.get(W + "val") if st is not None else ""
            blocks.append({"kind": "p", "style": style, "text": t})
        elif el.tag == W + "tbl":
            rows = []
            for tr in el.iter(W + "tr"):
                rows.append([" ".join(text_of(p) for p in tc.iter(W + "p")).strip() for tc in tr.iter(W + "tc")])
            blocks.append({"kind": "table", "rows": rows})
    return blocks


KICKER = re.compile(r"WEEK\s+(\d+)\s*/\s*LESSON\s+(\d+)\s*/\s*SECTION\s+([A-E])")


def split_lessons(blocks):
    """{lesson number: {section letter: [blocks]}}, plus the week of each lesson."""
    lessons, weeks = {}, {}
    current = None
    for b in blocks:
        if b["kind"] == "p" and b["style"] == "Kicker":
            m = KICKER.search(b["text"])
            if m:
                week, num, sec = int(m.group(1)), int(m.group(2)), m.group(3)
                weeks[num] = week
                current = lessons.setdefault(num, {}).setdefault(sec, [])
                continue
        # The progress chart after the last lesson is not part of it. (Mock
        # tests that follow Lesson 36 still are; they are handled when that
        # lesson is imported.)
        if b["kind"] == "p" and b["style"] == "Heading1" and b["text"].startswith("Progress check"):
            current = None
        if current is not None:
            current.append(b)
    return lessons, weeks


APPENDIX = re.compile(r"APPENDIX\s*/\s*MOCK\s+([A-Z])\s*/\s*(?:LESSON\s+(\d+)|ANSWER KEY)")


def mock_exams(blocks):
    """
    The mock exams in the appendix, keyed by the lesson that opens with them:
    {32: {"name": "Mock examination A — ...", "questions": [{id, question, model}]}}.
    """
    mocks, by_letter = {}, {}
    current, answering, pending = None, False, None
    for b in blocks:
        if b["kind"] == "p" and b["style"] == "Kicker":
            m = APPENDIX.search(b["text"])
            if m:
                letter, lesson = m.group(1), m.group(2)
                if lesson:
                    current = {"name": "", "questions": []}
                    mocks[int(lesson)] = current
                    by_letter[letter] = current
                    answering = False
                else:
                    current = by_letter.get(letter)
                    answering = True
                continue
        if current is None:
            continue
        if b["kind"] == "p" and b["style"] == "Heading1" and b["text"].startswith("Progress check"):
            break
        if b["kind"] == "p" and b["style"] == "Heading1" and not answering:
            current["name"] = b["text"]
        elif b["kind"] == "table" and not answering:
            for r in table_rows(b, 2):
                current["questions"].append({"id": r[0], "question": r[1], "model": ""})
        elif answering and b["kind"] == "p" and b["style"] == "Heading2":
            qid = b["text"].split("|")[0].strip()
            pending = next((q for q in current["questions"] if q["id"] == qid), None)
        elif answering and pending is not None and b["kind"] == "p" and b["style"] == "":
            pending["model"] = b["text"]
            pending = None
    for num, mock in mocks.items():
        if len(mock["questions"]) != 15 or not all(q["model"] for q in mock["questions"]):
            raise SystemExit(f"Mock exam for lesson {num} is incomplete.")
    return mocks


def table_rows(block, min_cols):
    """Data rows of a table, header dropped, padded to min_cols."""
    rows = block["rows"][1:]
    return [r + [""] * (min_cols - len(r)) for r in rows if r and r[0]]


def parse_lesson(num, week, sections, homework):
    a_blocks = sections.get("A", [])
    lesson = {
        "number": num,
        "week": week,
        "title": "",
        "titleKo": "",
        "objective": "",
        "objectiveKo": "",
        "grammarNote": "",
        "review": [],
        "board": [],
        "build": [],
        "a": [],
        "b": [],
        "listening": [],
        "conversation": [],
        "speaking": [],
        "mistakes": [],
        "homework": homework,
    }

    # ---- Section A: title, objective, review, board, A01-A10, build -------
    small_seen = 0
    after_board_say = False
    for b in a_blocks:
        if b["kind"] == "p":
            t, s = b["text"], b["style"]
            if s == "Heading1" and not lesson["title"]:
                lesson["title"] = t
            elif s == "Small":
                small_seen += 1
                if small_seen == 1 and "•" in t:
                    lesson["titleKo"] = t.split("•")[0].strip()
                elif small_seen == 2 and " / " in t:
                    en, ko = t.split(" / ", 1)
                    lesson["objective"], lesson["objectiveKo"] = en.strip(), ko.strip()
                elif t.startswith("Review:"):
                    for pair in t[len("Review:"):].split("  /  "):
                        if "→" in pair:
                            ko, en = pair.split("→", 1)
                            lesson["review"].append({"ko": ko.strip(), "en": en.strip()})
                elif after_board_say and not lesson["grammarNote"]:
                    # Mock-test lessons repeat the goal here instead of a grammar note.
                    if t.split(" / ")[0].strip() != lesson["objective"]:
                        lesson["grammarNote"] = t
                elif "→" in t and not lesson["build"] and lesson["a"]:
                    lesson["build"] = [part.strip() for part in t.split("→") if part.strip()]
            elif t.startswith("SAY:") and "칠판" in t:
                after_board_say = True
        elif b["kind"] == "table":
            header = b["rows"][0][0] if b["rows"] else ""
            if header.startswith("BOARD"):
                for r in table_rows(b, 3):
                    lesson["board"].append({"pattern": r[0], "ko": r[1], "en": r[2]})
                after_board_say = False
            elif header == "ID":
                for r in table_rows(b, 3):
                    lesson["a"].append({"id": r[0], "ko": r[1], "en": r[2]})

    # ---- Section B -------------------------------------------------------
    for b in sections.get("B", []):
        if b["kind"] == "table":
            for r in table_rows(b, 3):
                lesson["b"].append({"id": r[0], "ko": r[1], "en": r[2]})

    # ---- Section C: listening and conversation --------------------------
    for b in sections.get("C", []):
        if b["kind"] != "table" or not b["rows"]:
            continue
        head = " | ".join(b["rows"][0])
        if "Read aloud" in head:
            for r in table_rows(b, 3):
                lesson["listening"].append({"id": r[0], "en": r[1], "ko": r[2]})
        elif "Example response" in head:
            for r in table_rows(b, 3):
                lesson["conversation"].append({"id": r[0], "question": r[1], "example": r[2]})

    # ---- Section D: speaking questions and models ------------------------
    current = None
    want = None
    for b in sections.get("D", []):
        if b["kind"] != "p":
            continue
        t, s = b["text"], b["style"]
        m = re.match(r"(D\d\d)\s*\|", t)
        if s == "Heading2" and m:
            current = {"id": m.group(1), "question": "", "model": ""}
            lesson["speaking"].append(current)
            want = "question"
        elif s == "Heading2":
            current, want = None, None
        elif current is not None and s == "Kicker" and t.startswith("MODEL"):
            want = "model"
        elif current is not None and want and s == "" and not t.startswith("SAY:"):
            current[want] = t
            want = None

    # ---- Section E: mistakes ---------------------------------------------
    for b in sections.get("E", []):
        if b["kind"] == "table" and b["rows"] and "Incorrect" in " ".join(b["rows"][0]):
            for r in table_rows(b, 4):
                lesson["mistakes"].append({"id": r[0], "wrong": r[1], "correct": r[2], "explanation": r[3]})

    return lesson


def student_homework(student_sections):
    """The □ checklist under each lesson's homework heading."""
    items = []
    seen_heading = False
    for b in student_sections.get("E", []):
        if b["kind"] != "p":
            continue
        if b["style"] == "Heading2" and "Homework" in b["text"]:
            seen_heading = True
        elif seen_heading and "□" in b["text"]:
            items = [i.strip() for i in b["text"].split("□") if i.strip()]
            break
    return items


def course_map(blocks):
    for b in blocks:
        if b["kind"] == "table" and b["rows"] and b["rows"][0][:2] == ["Week", "Lessons"]:
            weeks = []
            for r in b["rows"][1:]:
                week = int(r[0])
                first = int(r[1].split("–")[0])
                titles = [t.strip() for t in r[2].split(" / ")]
                weeks.append(
                    {
                        "week": week,
                        "lessons": [{"number": first + i, "title": t} for i, t in enumerate(titles)],
                    }
                )
            return weeks
    raise SystemExit("Course map table not found in the teacher's edition.")


def check(lesson):
    """Fails loudly when a lesson does not have the shape the app expects."""
    problems = []
    expect = {"a": 10, "b": 30, "listening": 5, "conversation": 10, "speaking": 2, "mistakes": 8}
    for key, n in expect.items():
        if len(lesson[key]) != n:
            problems.append(f"{key}: expected {n}, found {len(lesson[key])}")
    for key in ("title", "titleKo", "objective"):
        if not lesson[key]:
            problems.append(f"{key} is empty")
    if not lesson["board"]:
        problems.append("board is empty")
    if not lesson["homework"]:
        problems.append("homework is empty")
    for group in ("a", "b"):
        for item in lesson[group]:
            if not item["en"] or not item["ko"]:
                problems.append(f"{item['id']} is missing text")
    for item in lesson["speaking"]:
        if not item["question"] or not item["model"]:
            problems.append(f"{item['id']} is missing its question or model")
    if problems:
        raise SystemExit(f"Lesson {lesson['number']}: " + "; ".join(problems))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--teacher", default=str(ROOT / "curriculum-teacher-edition.docx"))
    ap.add_argument("--student", default=str(ROOT / "curriculum.docx"))
    ap.add_argument("--through", type=int, default=3, help="import lessons 1..N (default 3)")
    args = ap.parse_args()

    teacher = read_blocks(args.teacher)
    student = read_blocks(args.student)
    t_lessons, weeks = split_lessons(teacher)
    s_lessons, _ = split_lessons(student)

    OUT.mkdir(parents=True, exist_ok=True)
    weeks_map = course_map(teacher)
    imported = list(range(1, args.through + 1))
    for wk in weeks_map:
        for l in wk["lessons"]:
            l["available"] = l["number"] in imported
    (OUT / "course.json").write_text(json.dumps(weeks_map, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    mocks = mock_exams(teacher)
    for num in imported:
        if num not in t_lessons:
            raise SystemExit(f"Lesson {num} not found in the teacher's edition.")
        lesson = parse_lesson(num, weeks[num], t_lessons[num], student_homework(s_lessons.get(num, {})))
        if num in mocks:
            lesson["mock"] = mocks[num]
        check(lesson)
        (OUT / f"lesson-{num:02d}.json").write_text(
            json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print(f"lesson {num:02d}: {lesson['title']} — {len(lesson['board'])} patterns, "
              f"{len(lesson['b'])} translations, {len(lesson['mistakes'])} mistakes")

    # Static imports, so the bundler ships exactly these files to the server.
    lines = ["// Generated by scripts/import-curriculum.py. Do not edit.", ""]
    lines += [f'import lesson{n:02d} from "./lesson-{n:02d}.json";' for n in imported]
    lines += ['import course from "./course.json";', "", "export const LESSON_DATA = {"]
    lines += [f"  {n}: lesson{n:02d}," for n in imported]
    lines += ["} as const;", "", "export const COURSE_DATA = course;", ""]
    (OUT / "index.ts").write_text("\n".join(lines), encoding="utf-8")
    for stale in OUT.glob("lesson-*.json"):
        if int(stale.stem.split("-")[1]) not in imported:
            stale.unlink()


if __name__ == "__main__":
    main()
