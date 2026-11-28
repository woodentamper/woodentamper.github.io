#!/usr/bin/env python3
"""웹폰트 서브셋 생성기 — woodenTAMPER 대표사이트

사이트의 **모든 글자**(HTML 본문·속성, JS 문자열, CSS content)를 모아 세 서체의
서브셋을 만들고, 결과 폰트에 빠진 글자가 하나라도 있으면 실패로 끝난다.
빠진 글자는 브라우저가 시스템 폰트로 대체해 한 단어 안에서 서체가 섞이기 때문이다.

    python3 tools/subset-fonts.py            # 생성 + 검증
    python3 tools/subset-fonts.py --check    # 기존 폰트만 검증

원본 폰트(변수 폰트)는 저장소 밖 /workspace/assets/fonts 에 있으며, 없으면 생성을 건너뛴다.
"""
import argparse
import os
import pathlib
import re
import sys
import unicodedata

from fontTools import subset
from fontTools.ttLib import TTFont

SITE = pathlib.Path(__file__).resolve().parent.parent
SRC_DIRS = [SITE / "assets"]
SRC_FILES = [SITE / "index.html"]

# 사이트에 실제로 쓰이지 않아도 늘 넣어 두는 안전 글자: ASCII 전체 + 문장부호·기호
SAFETY = "".join(chr(c) for c in range(0x20, 0x7F)) + "·–—‘’“”…※→←↑↓↗↘〈〉《》『』【】©®™°×÷±₩％"

FONTS = [
    # (원본, 출력, 설명)
    ("NotoSansKR.ttf", "assets/fonts/notosanskr-subset.woff2", "Noto Sans KR — 본문"),
    ("NotoSerifKR.ttf", "assets/fonts/notoserifkr-subset.woff2", "Noto Serif KR — 제목·캡션"),
    ("Cormorant.ttf", "assets/fonts/cormorant-subset.woff2", "Cormorant Garamond — 라틴 디스플레이"),
]
SRC_DIR = pathlib.Path("/workspace/assets/fonts")


def site_text() -> str:
    """실제로 화면에 나올 수 있는 글자만 모은다 — 주석은 버린다."""
    chunks = []
    for f in SRC_FILES:
        if f.exists():
            chunks.append(strip_comments(f.read_text(encoding="utf-8")))
    for d in SRC_DIRS:
        for p in d.rglob("*"):
            if p.suffix.lower() in (".js", ".css", ".html", ".json", ".svg"):
                chunks.append(strip_comments(p.read_text(encoding="utf-8", errors="ignore")))
    return "".join(chunks)


def strip_comments(s: str) -> str:
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    return s


def char_set() -> set:
    return {c for c in set(site_text()) | set(SAFETY)
            if c not in "\r\n\t\x00" and unicodedata.category(c) not in ("Cc", "Cf", "Cs", "Co", "Cn")}


def cmap(path: pathlib.Path) -> set:
    t = TTFont(path)
    s = set()
    for tb in t["cmap"].tables:
        s |= set(tb.cmap.keys())
    return s


def build(chars: set, only: str | None = None):
    text = "".join(sorted(chars))
    for src_name, dst, desc in FONTS:
        if only and only not in dst:
            continue
        src = SRC_DIR / src_name
        if not src.exists():
            print(f"!! 원본 없음: {src} — {desc} 생성 건너뜀")
            continue
        out = SITE / dst
        subset.main([str(src), f"--text={text}", "--flavor=woff2",
                     "--layout-features=*", "--no-hinting", "--desubroutinize",
                     "--drop-tables+=DSIG", f"--output-file={out}"])
        print(f"   {desc}: {out.name} {out.stat().st_size/1024:.1f} KB")


def is_cjk(ch: str) -> bool:
    o = ord(ch)
    return (0x1100 <= o <= 0x11FF or 0x3130 <= o <= 0x318F or
            0xAC00 <= o <= 0xD7A3 or 0x4E00 <= o <= 0x9FFF)


def check(site_chars: set) -> int:
    bad = 0
    serif_kr = cmap(SITE / "assets/fonts/notoserifkr-subset.woff2") \
        if (SITE / "assets/fonts/notoserifkr-subset.woff2").exists() else set()
    for src_name, dst, desc in FONTS:
        p = SITE / dst
        if not p.exists():
            print(f"!! 없음: {dst}")
            bad += 1
            continue
        have = cmap(p)
        # 한글 서체 두 종은 사이트의 모든 글자를 담아야 한다(어느 요소에서든 대체가 일어나지 않도록).
        # Cormorant는 라틴 전용이라 한글은 담지 않는 것이 정상 — 한글은 스택 다음 순서인 Noto Serif KR이 맡는다.
        if "cormorant" in dst:
            need = {c for c in site_chars if not is_cjk(c)}
        else:
            need = set(site_chars)
        miss = sorted(c for c in need if ord(c) not in have)
        if "cormorant" in dst:
            miss = [c for c in miss if ord(c) not in serif_kr]
            warn = sorted(c for c in need if ord(c) not in have and ord(c) in serif_kr)
            if warn:
                print(f"   참고: {desc}에 없는 글자 {''.join(warn)} — 스택 다음 순서인 Noto Serif KR이 그립니다(대체 폰트 아님).")
        print(f"   {desc}: {p.stat().st_size/1024:.1f} KB · 글자 {len(have)} · 누락 {len(miss)}"
              + (" → " + "".join(miss[:40]) if miss else ""))
        bad += len(miss)
    return bad


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="생성하지 않고 검증만")
    ap.add_argument("--only", help="출력 파일명 일부로 한 서체만 생성")
    a = ap.parse_args()
    chars = char_set()
    site_chars = {c for c in set(site_text()) if c not in "\r\n\t\x00"}
    print(f"사이트 글자 {len(site_chars)}자 · 안전 글자 포함 {len(chars)}자")
    if not a.check:
        build(chars, a.only)
    bad = check(site_chars)
    if bad:
        print(f"실패: 빠진 글자 {bad}자 — 이 글자들은 시스템 폰트로 대체되어 서체가 섞입니다.")
        return 1
    print("통과: 세 서체 모두 맡은 글자를 모두 덮습니다.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
