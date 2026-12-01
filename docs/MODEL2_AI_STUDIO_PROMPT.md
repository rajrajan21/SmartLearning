# SharpStudy Model 2.0 — Google AI Studio Lesson Review & Authoring Kit

Use this prompt in **Google AI Studio** alongside any NCERT / TN Matric chapter PDF (and optionally our existing chapter JSON) to review, refine, or author new **10–20 minute real-teacher Model 2.0 lessons**.

---

## Files to Upload / Review for CBSE Class 6 Maths
All 10 generated chapters live in `content/model3/`:
1. `content/model3/cbse-6-maths-patterns-in-mathematics.json`
2. `content/model3/cbse-6-maths-lines-and-angles.json`
3. `content/model3/cbse-6-maths-number-play.json`
4. `content/model3/cbse-6-maths-data-handling-and-presentation.json`
5. `content/model3/cbse-6-maths-prime-time.json`
6. `content/model3/cbse-6-maths-perimeter-and-area.json`
7. `content/model3/cbse-6-maths-fractions.json`
8. `content/model3/cbse-6-maths-playing-with-constructions.json`
9. `content/model3/cbse-6-maths-symmetry.json`
10. `content/model3/cbse-6-maths-the-other-side-of-zero.json`

Master builder script: `tools/model3/build-cbse-class6-maths.mjs`

---

## Copy-Paste Prompt for Google AI Studio

```text
You are reviewing and upgrading a SharpStudy Model 2.0 interactive chalkboard lesson (JSON format) for Indian school students, modeled after our finalized gold-standard lesson (lesson 3.2.html).

GOAL:
Make this chapter feel like a warm, patient, real-time Indian classroom teacher taking 12 to 18 minutes to teach the complete NCERT textbook chapter clearly — never rushed, never robotic, and with every chalkboard animation synced beat-by-beat with the teacher's spoken words.

STRICT RULES:
1. Keep the exact JSON schema:
   - id, model: "3.0", board, classLevel, subject, chapter, title, textbookRef
   - levels: { "1": Step[], "2": Step[] }
   - Each Step has: id, pill, kind ("chalkboard" | "interactive-lab"), visual, textbookBox ({ ref, concept, example? }), tip?, beats ([{ en, speakEn }]), cues ([{ b, at, type: [id, text, ms], color }])
2. Pacing & Depth (12–18 minutes total):
   - Level 1: 7–9 steps (Hook -> Core Concepts with animated board-scene -> 2 NCERT Textbook Worked Examples step-by-step -> 1 Extra Real-Life Indian Example -> Common Exam Trap compare-table -> Interactive Lab).
   - Level 2: 4–5 steps (Deeper textbook concepts -> Challenge Worked Example -> Exam Shortcut -> Chapter Summary).
   - Each chalkboard step should have 3–4 calm spoken beats (20–30 words each).
3. Beat-Synced Animations (`visual.kind: "board-scene"`):
   - Canvas coordinate space is viewBox="0 0 720 210".
   - Use marks: rect, circle, line, polygon, label — each with `beat` (0, 1, 2, or 3) matching the EXACT beat where the teacher talks about that shape or equation!
   - Never dump all marks on beat 0; reveal them cleanly as the teacher speaks.
4. Spoken Audio (`speakEn`):
   - Write natural spoken English for our female teacher voice (Malar): expand symbols ("×" -> "times", "÷" -> "divided by", "²" -> "squared", "°" -> "degrees", "₹" -> "rupees", "cm" -> "centimetres").
5. Original Wording:
   - Follow NCERT textbook topics and examples accurately, written in warm original teacher wording (never copy textbook paragraphs verbatim).

TASK:
Review the attached chapter JSON against the NCERT textbook PDF. Fix any math inaccuracies, improve the beat-by-beat sync between `visual.marks[].beat` and `beats[]`, enrich any thin explanations, and return the complete valid JSON file.
```
