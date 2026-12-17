#!/usr/bin/env python3
"""Flag lines in a LinkedIn post that read as machine-written.

Usage:  python3 ai_tells.py linkedin/post-NN-name.json [more files...]

Reads the "text" of each post file (or a plain .txt file) and prints the
lines worth rereading, grouped by pattern. A flag means "look at this line",
not "this line is wrong": see references/humanizer.md for what to do with it.
Exit code is 0 either way, so it can be run on any draft.
"""
import json
import re
import sys

WORDS = """crucial pivotal robust seamless seamlessly leverage leveraging unlock unlocking
landscape journey transformative holistic delve delving foster fostering elevate
empower empowering streamline streamlining harness harnessing realm tapestry
testament underscore underscores vital comprehensive cutting-edge groundbreaking
invaluable paramount intricate nuanced multifaceted synergy ecosystem
game-changer gamechanger revolutionize revolutionise supercharge""".split()

PHRASES = [
    "game changer", "here's the thing", "here is the thing", "the truth is",
    "the truth:", "the reality is", "the reality:", "let's dive", "let us dive",
    "let's break", "let us break", "let me explain", "in today's", "fast-paced",
    "at the end of the day", "when it comes to", "it is important to note",
    "it's important to note", "it is worth noting", "it's worth noting",
    "in order to", "studies show", "experts say", "experts agree", "research shows",
    "serves as", "stands as", "acts as a", "plays a key role", "plays a crucial role",
    "plays a vital role", "more than just", "the bottom line", "in conclusion",
    "in summary", "ever-changing", "ever-evolving", "navigate the", "picture this",
    "imagine this", "the kicker", "spoiler", "plot twist", "let that sink in",
    "read that again", "hope this helps", "agree?", "thoughts?",
    "what do you think?",
]

# "It is not X. It is Y." / "X isn't about Y, it's about Z" / "not just X but Y"
CONTRASTS = [
    r"\b(is|are|was|were)\s+(not|rarely|never|seldom)\s+(just\s+|only\s+|about\s+)?[^.?!\n]{1,70}[.,;]\s+(it|this|that|they|here it)\s+(is|are|was|were)\b",
    r"\bthat is just\b[^.?!\n]{1,40}\.\s+[A-Z]",
    r",\s+not\s+(to\s+)?\w+[^.?!,\n]{0,40}[.!]",
    r"\.\s+But\s+the\s+\w+\s+is\s+already\b",
    r"\b(isn't|aren't|wasn't|weren't)\s+[^.?!\n]{1,70}[.,;]\s+(it's|it is|they're|they are|that's)\b",
    r"\bnot\s+(just|only|merely)\b[^.?!\n]{1,70}\bbut\b",
    r"\bnot about\b[^.?!\n]{1,60}[.,;]\s*(it's|it is|but)\s+about\b",
    r"\b[A-Z][^.?!\n]{1,40}\b(changes?|moves?|matters?)\.\s+[A-Z][^.?!\n]{1,40}\b(does|do|did)\s+not\b",
]

EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿⭐⬆✅❌]")


def load(path):
    raw = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        return json.loads(raw)["text"]
    return raw


def sentences(line):
    return [s.strip() for s in re.split(r"(?<=[.?!])\s+", line) if s.strip()]


def scan(text):
    found = {}

    def add(kind, line):
        found.setdefault(kind, [])
        if line not in found[kind]:
            found[kind].append(line)

    lines = [l.strip() for l in text.split("\n")]
    body = [l for l in lines if l and not l.startswith("#")]

    for line in body:
        low = line.lower()
        for w in WORDS:
            if re.search(r"\b" + re.escape(w) + r"\b", low):
                add("Inflated word (%s)" % w, line)
        for p in PHRASES:
            if p in low:
                add("Stock phrase (%s)" % p.strip(), line)
        for rx in CONTRASTS:
            if re.search(rx, line, flags=re.I):
                add("Contrast frame (not X, it is Y)", line)
                break
        if "—" in line or " – " in line:
            add("Dash used as punctuation", line)
        if EMOJI.search(line):
            add("Emoji", line)
        if re.search(r"\*\*.+?\*\*", line):
            add("Bold markup", line)
        if re.search(r",\s+(highlighting|underscoring|showcasing|ensuring|reflecting|emphasi[sz]ing|demonstrating|enabling|allowing|making it)\b", low):
            add("-ing tail", line)

        sents = sentences(line)
        # "The result? Nothing." : a short question answered in the same breath.
        for a, b in zip(sents, sents[1:]):
            if a.endswith("?") and len(a.split()) <= 4 and len(b.split()) <= 8:
                add("Staged reveal (short question, then the answer)", line)
        # A short label, a colon, then the point: "The truth: nobody checks."
        if re.match(r"^(The|Here|My|One|This)\b[^:.?!]{0,30}:\s+\S", line) and not re.search(r"https?:", line):
            if len(line.split(":")[0].split()) <= 4 and not line.rstrip().endswith(":"):
                add("Staged reveal (label, colon, point)", line)
        # Three or more very short sentences in a row.
        run = 0
        for s in sents:
            run = run + 1 if len(s.split()) <= 4 else 0
            if run >= 3:
                add("Stacked fragments", line)
                break

    # Short one-line paragraphs down the page.
    paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
    paras = [p for p in paras if not p.startswith("#")]
    short = [p for p in paras if "\n" not in p and len(p.split()) <= 9
             and not re.match(r"^(•|\d+\.)", p) and not p.endswith(":")]
    if len(paras) >= 6 and len(short) / len(paras) > 0.4:
        add("Many one-line paragraphs (%d of %d)" % (len(short), len(paras)), " / ".join(short[:4]))

    # Bullets that are all the same size.
    bullets = [l for l in lines if re.match(r"^(•|\d+\.)\s", l)]
    if len(bullets) >= 4:
        sizes = [len(b.split()) for b in bullets]
        if max(sizes) - min(sizes) <= 3:
            add("Bullets all the same length (%s words)" % "/".join(map(str, sizes)), bullets[0])

    # Lists of exactly three, counted rather than flagged one by one.
    triples = re.findall(r"\b\w+, \w+(?: \w+)?,? and \w+", text)
    if len(triples) >= 3:
        add("Lists of three (%d in one post)" % len(triples), "; ".join(triples[:4]))

    # A closing "Reference:" or "Source:" line is a footnote, not the ending.
    closing = [l for l in body if not re.match(r"^(Reference|Source|Sources)\s*:", l)]
    last = closing[-1] if closing else ""
    if last and not last.endswith("?"):
        add("Ends on a statement, not the question", last)

    return found


def main(paths):
    if not paths:
        print(__doc__)
        return
    for path in paths:
        text = load(path)
        found = scan(text)
        print("%s  (%d characters)" % (path, len(text)))
        if not found:
            print("  nothing flagged")
        for kind, hits in found.items():
            print("  " + kind)
            for h in hits:
                print("    > " + (h if len(h) <= 160 else h[:157] + "..."))
        print()


if __name__ == "__main__":
    main(sys.argv[1:])
