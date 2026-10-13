#!/usr/bin/env python3
"""Render Ability Village's twelve remaining Start Here hub guides.

Outputs are 30-second, silent, 16:9 MP4 files with exact visual text frames,
matching WebVTT captions, and poster previews. Source media stays outside the
web project; only this small reproducible renderer and production plan are kept
with the project records.
"""

from __future__ import annotations

import json
import subprocess
import textwrap
from pathlib import Path

ROOT = Path("/home/ubuntu/webdev-static-assets/abilityvillage-start-here-expansion")
REFERENCES = ROOT / "references"
RENDERS = ROOT / "renders"
CAPTIONS = ROOT / "captions"
POSTERS = ROOT / "posters"
TEXT = ROOT / "source" / "text"
MANIFEST = ROOT / "source" / "render-manifest.json"

FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REGULAR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
DURATION = 30
FPS = 30
WIDTH = 1280
HEIGHT = 720

GUIDES = {
    "self-advocates": {
        "hub": "Self-Advocates Resource Hub",
        "intro": "Start with what matters to you.",
        "steps": [
            ("01", "Understand myself & my needs", "Name strengths, preferences and questions."),
            ("02", "Ask for support & accommodations", "Prepare a clear request."),
            ("03", "Plan adult life & find peers", "Connect goals with community."),
        ],
        "closing": "Choose one next step. Your voice belongs here.",
    },
    "foster-care": {
        "hub": "Foster Care Resource Hub",
        "intro": "Start with the child and family question today.",
        "steps": [
            ("01", "Prepare to foster", "Explore a family and home starting point."),
            ("02", "Support a child in care", "Connect school, health and everyday needs."),
            ("03", "Transition & adoption support", "Prepare for change with care."),
        ],
        "closing": "Choose one next step. Come back when needs change.",
    },
    "funding": {
        "hub": "Funding & Grants Resource Hub",
        "intro": "Start with the program question in front of you.",
        "steps": [
            ("01", "Find benefits in my country", "Begin with your location."),
            ("02", "Prepare an application or appeal", "Organize records and questions."),
            ("03", "Grants & future savings", "Explore options without promises."),
        ],
        "closing": "Choose one next step. Save the rest for later.",
    },
    "advocates": {
        "hub": "Rights & Advocacy Resource Hub",
        "intro": "Start by naming the issue.",
        "steps": [
            ("01", "Understand the issue & my rights", "Find plain-language information."),
            ("02", "Prepare a request or challenge", "Organize the facts and questions."),
            ("03", "Find an advocate or legal aid", "Choose the right kind of help."),
        ],
        "closing": "Choose one next step. General information is a starting point.",
    },
    "dentistry": {
        "hub": "Dentistry Resource Hub",
        "intro": "Start with a more accessible dental visit.",
        "steps": [
            ("01", "Prepare for a dental visit", "Plan communication and comfort questions."),
            ("02", "Find accessible dental care", "Search and confirm fit with the office."),
            ("03", "Dental costs & coverage", "Review funding and coverage questions."),
        ],
        "closing": "Choose one next step. Bring your questions with you.",
    },
    "womens-health": {
        "hub": "Women's Health Resource Hub",
        "intro": "Start with the health question that matters today.",
        "steps": [
            ("01", "Accessible & reproductive care", "Prepare for a confidential conversation."),
            ("02", "Pregnancy, postpartum & loss support", "Open the existing support guide."),
            ("03", "Mental wellbeing, safety & life stages", "Find the right support route."),
        ],
        "closing": "Choose one next step. Urgent needs remain separate.",
    },
    "mens-health": {
        "hub": "Men's Health Resource Hub",
        "intro": "Start with the health question in front of you.",
        "steps": [
            ("01", "Prepare for accessible care", "Plan your health visit."),
            ("02", "Mental wellbeing & connection", "Explore support for stress and isolation."),
            ("03", "Life stages & health questions", "Bring questions to a clinician when relevant."),
        ],
        "closing": "Choose one next step. You can return whenever you need.",
    },
    "medical-tourism": {
        "hub": "Care Travel Planning Resource Hub",
        "intro": "Start by defining the care-travel need.",
        "steps": [
            ("01", "Decide whether care travel fits", "Consider the need before arranging travel."),
            ("02", "Verify care, costs & accessibility", "Check details directly."),
            ("03", "Plan aftercare & the return home", "Prepare continuity before travel."),
        ],
        "closing": "Choose one next step. Urgent care follows local pathways.",
    },
    "housing": {
        "hub": "Housing Resource Hub",
        "intro": "Start with the person's housing goals.",
        "steps": [
            ("01", "Compare living options", "Begin with preferences and supports."),
            ("02", "Funding & housing waitlists", "Plan questions, not guarantees."),
            ("03", "Plan an accessible home", "Prepare access improvements."),
        ],
        "closing": "Choose one next step. Keep the person's goals at the center.",
    },
    "technology": {
        "hub": "Assistive Technology Resource Hub",
        "intro": "Start with an everyday task, not a product.",
        "steps": [
            ("01", "Find tools for an everyday task", "Name the task or access need."),
            ("02", "Try, compare & choose supports", "Plan a trial and questions."),
            ("03", "Funding & specialist help", "Explore support without a product promise."),
        ],
        "closing": "Choose one next step. The person using the support leads.",
    },
    "volunteers": {
        "hub": "Volunteers Resource Hub",
        "intro": "Start with the contribution that fits you.",
        "steps": [
            ("01", "Choose a role that fits", "Begin with interests and access needs."),
            ("02", "Find an opportunity", "Browse published openings."),
            ("03", "Apply & prepare safely", "Understand review and training steps."),
        ],
        "closing": "Choose one next step. A listing is not a placement.",
    },
    "history": {
        "hub": "History Resource Hub",
        "intro": "Start with a learning guide that fits today.",
        "steps": [
            ("01", "Choose a learning guide", "Start with accessible published content."),
            ("02", "Learn with a child or class", "Choose a practical activity."),
            ("03", "Stories, activities & books", "Explore free learning and optional products."),
        ],
        "closing": "Choose one next step. Learn together at your pace.",
    },
}


def write_text_file(path: Path, text: str) -> None:
    path.write_text(text + "\n", encoding="utf-8")


def timestamp(seconds: int) -> str:
    return f"00:{seconds:02d}.000"


def cue(start: int, end: int, text: str) -> str:
    return f"{timestamp(start)} --> {timestamp(end)}\n{text}\n"


def make_vtt(slug: str, guide: dict) -> Path:
    body = ["WEBVTT", ""]
    body.extend([cue(0, 6, f"{guide['hub']}\n{guide['intro']}")])
    for index, (_, title, description) in enumerate(guide["steps"], start=1):
        start = index * 6
        body.extend([cue(start, start + 6, f"{index}. {title}\n{description}")])
    body.extend([cue(24, 30, guide["closing"])])
    output = CAPTIONS / f"{slug}-start-here.vtt"
    output.write_text("\n".join(body), encoding="utf-8")
    return output


def build_text_assets(slug: str, guide: dict) -> list[Path]:
    folder = TEXT / slug
    folder.mkdir(parents=True, exist_ok=True)

    def screen_text(*parts: str) -> str:
        lines: list[str] = []
        for part in parts:
            lines.extend(textwrap.wrap(part, width=38, break_long_words=False, break_on_hyphens=False))
        return "\n".join(lines)

    screens = [screen_text(guide["hub"], guide["intro"])]
    screens.extend([screen_text(f"{number}  {title}", description) for number, title, description in guide["steps"]])
    screens.append(screen_text(guide["closing"]))
    paths = []
    for index, screen in enumerate(screens):
        path = folder / f"screen-{index + 1}.txt"
        write_text_file(path, screen)
        paths.append(path)
    return paths


def render(slug: str, guide: dict) -> dict:
    reference = REFERENCES / f"{slug}-planning-desk.png"
    if not reference.exists():
        raise FileNotFoundError(reference)
    text_paths = build_text_assets(slug, guide)
    vtt = make_vtt(slug, guide)
    output = RENDERS / f"{slug}-start-here.mp4"
    poster = POSTERS / f"{slug}-planning-desk.png"

    text_filters = []
    for index, text_path in enumerate(text_paths):
        start = index * 6
        end = start + 5.98
        font_size = 38 if index in (0, 4) else 34
        # Keep both lines above native mobile-video controls, which occupy the
        # lower edge of the player even before an intentional play action.
        y = "main_h-430" if index in (0, 4) else "main_h-420"
        text_filters.append(
            "drawtext="
            f"fontfile={FONT_BOLD}:textfile={text_path}:reload=0:fontcolor=white:fontsize={font_size}:"
            f"line_spacing=10:x=78:y={y}:enable='between(t,{start},{end})'"
        )

    # A slowly shifting crop creates motion without sensory-heavy movement.
    filters = [
        "scale=1344:756:force_original_aspect_ratio=increase",
        "crop=1280:720:x='32+12*sin(2*PI*t/30)':y='18+6*cos(2*PI*t/30)'",
        "drawbox=x=0:y=ih-450:w=iw:h=450:color=0x062f3fcc@0.91:t=fill",
        "drawbox=x=0:y=0:w=iw:h=8:color=0x0f766ecc:t=fill",
        *text_filters,
    ]

    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-loop", "1", "-framerate", str(FPS), "-i", str(reference),
        "-t", str(DURATION), "-vf", ",".join(filters),
        "-r", str(FPS), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "22",
        "-movflags", "+faststart", "-an", str(output),
    ]
    subprocess.run(cmd, check=True)
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", "1", "-i", str(output),
        "-frames:v", "1", "-q:v", "2", str(poster),
    ], check=True)

    return {
        "slug": slug,
        "hub": guide["hub"],
        "reference": str(reference),
        "video": str(output),
        "captions": str(vtt),
        "poster": str(poster),
        "duration_seconds": DURATION,
        "audio": False,
    }


def main() -> None:
    for directory in (RENDERS, CAPTIONS, POSTERS, TEXT):
        directory.mkdir(parents=True, exist_ok=True)
    manifest = [render(slug, guide) for slug, guide in GUIDES.items()]
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
