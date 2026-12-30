#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph PNG for DREBUILDS."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "og-card.png"

W, H = 1200, 630
BG = (13, 13, 13)
AMBER = (212, 160, 18)
WHITE = (242, 242, 242)
MUTED = (160, 160, 160)
LINE = (42, 42, 42)
CARD = (26, 26, 26)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        f"/usr/share/fonts/truetype/jetbrains-mono/{name}",
        f"/usr/share/fonts/truetype/liberation/{name}",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if Path(path).exists() and name.split(".")[0].lower() in path.lower().replace("-", ""):
            return ImageFont.truetype(path, size)
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def main() -> None:
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    for x in range(0, W, 40):
        draw.line([(x, 0), (x, H)], fill=(18, 18, 18))
    for y in range(0, H, 40):
        draw.line([(0, y), (W, y)], fill=(18, 18, 18))

    draw.rectangle([36, 36, W - 36, H - 36], outline=LINE, width=2)
    draw.rectangle([37, 37, W - 37, 92], fill=CARD)
    draw.ellipse([58, 54, 74, 70], fill=(255, 95, 86))
    draw.ellipse([84, 54, 100, 70], fill=(255, 189, 46))
    draw.ellipse([110, 54, 126, 70], fill=(39, 201, 63))

    mono = font("JetBrainsMono-Regular.ttf", 22)
    mono_sm = font("JetBrainsMono-Regular.ttf", 18)
    title = font("LiberationSans-Bold.ttf", 58)
    body = font("LiberationSans-Regular.ttf", 26)

    draw.text((600, 64), "DREBUILDS", font=mono, fill=(90, 90, 90), anchor="mm")

    draw.text((80, 150), "> DREBUILDS", font=mono, fill=AMBER)
    draw.text((80, 210), "Put AI to work", font=title, fill=WHITE)
    draw.text((80, 278), "for local businesses.", font=title, fill=AMBER)
    draw.text(
        (80, 360),
        "Custom AI agents, AI integrations, and Grok Bot setup.",
        font=body,
        fill=MUTED,
    )
    draw.text((80, 404), "Fort Smith, Arkansas  ·  479-221-0524", font=body, fill=MUTED)

    pills = ["Custom AI Agents", "AI Integrations", "Grok Bot Setup"]
    x = 80
    y = 490
    for label in pills:
        bbox = draw.textbbox((0, 0), label, font=mono_sm)
        pw = bbox[2] - bbox[0] + 36
        draw.rounded_rectangle([x, y, x + pw, y + 44], radius=22, outline=AMBER, width=2)
        draw.text((x + pw / 2, y + 22), label, font=mono_sm, fill=WHITE, anchor="mm")
        x += pw + 14

    draw.text((1120, 560), "drebuilds.online", font=mono_sm, fill=AMBER, anchor="rm")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
