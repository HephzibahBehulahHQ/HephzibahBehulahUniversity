"""Build the student-facing production catalogue from the ordered README."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / "README.md").read_text(encoding="utf-8-sig")
source = source.split("<!-- BEGIN HBU VIDEO PRODUCTION CATALOGUE -->", 1)[1].split("<!-- END HBU VIDEO PRODUCTION CATALOGUE -->", 1)[0]
faculty_ids = ["elektroniker", "trading", "ai", "evangelist", "politics"]
faculties = []
faculty = department = course = subject = None
seen_courses, seen_videos = set(), set()
for line in source.splitlines():
    match = re.match(r"^## ([1-5])\. (.+?) — (.+)$", line)
    if match:
        index = int(match[1]) - 1
        faculty = {"id": faculty_ids[index], "name": match[2], "title": match[3], "departments": []}
        faculties.append(faculty)
        continue
    match = re.match(r"^### (\d+)\.(\d+) (.+)$", line)
    if match:
        department = {"id": faculty["id"] + "-" + match[2], "name": match[3], "courses": []}
        faculty["departments"].append(department)
        continue
    match = re.match(r"^#### ([A-Z]+\d+) — (.+)$", line)
    if match:
        if match[1] in seen_courses:
            raise ValueError("Duplicate course " + match[1])
        seen_courses.add(match[1])
        course = {"id": match[1], "title": match[2], "subjects": []}
        department["courses"].append(course)
        continue
    match = re.match(r"^##### (\d+)\. (.+)$", line)
    if match:
        subject = {"id": course["id"] + "-S" + match[1], "title": match[2], "videos": []}
        course["subjects"].append(subject)
        continue
    match = re.match(r"^- \*\*([A-Z]+-V\d{4}) · (\d+) min · (.*?)\*\* — (.*)$", line)
    if match:
        if match[1] in seen_videos:
            raise ValueError("Duplicate video " + match[1])
        seen_videos.add(match[1])
        subject["videos"].append({"id": match[1], "minutes": int(match[2]), "title": match[3], "brief": match[4]})
    elif line.startswith("- **"):
        raise ValueError("Unrecognised video entry: " + line[:80])

departments = [d for f in faculties for d in f["departments"]]
courses = [c for d in departments for c in d["courses"]]
subjects = [s for c in courses for s in c["subjects"]]
assert (len(faculties), len(departments), len(courses), len(subjects), len(seen_videos)) == (5, 50, 100, 400, 5000)
assert all(len(f["departments"]) == 10 for f in faculties)
assert all(len(d["courses"]) == 2 for d in departments)
assert all(len(c["subjects"]) == 4 for c in courses)
assert all(len(s["videos"]) in (12, 13) for s in subjects)
output = "window.HBU_PRODUCTION = " + json.dumps(faculties, ensure_ascii=False, separators=(",", ":")) + ";\n"
(ROOT / "proposal/production-catalogue.js").write_text(output, encoding="utf-8")
print("Built 5 faculties, 50 departments, 100 courses, 400 subjects and 5,000 proposed video briefs.")
