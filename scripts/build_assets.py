import os
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageOps
import cairosvg

UPLOAD_DIR = Path(
    "/data/user/0/ai.antigem/files/home/.gemini/antigravity-cli/brain/"
    "f79bc58f-889c-402e-9d2d-2c5e3434fc5e/.user_uploaded"
)
PUBLIC_DIR = Path(
    "/data/user/0/ai.antigem/files/home/projects/kurti-collection-7788/public"
)
IMG_DIR = PUBLIC_DIR / "images" / "kurtis"
RACK_DIR = PUBLIC_DIR / "images" / "rack"
VID_DIR = PUBLIC_DIR / "videos"
TMP_DIR = Path(os.environ.get("TMPDIR", "/data/user/0/ai.antigem/files/usr/tmp")) / "kurti_media"

for d in [IMG_DIR, RACK_DIR, VID_DIR, TMP_DIR]:
    d.mkdir(parents=True, exist_ok=True)

PHOTOS = {
    "pastel-pink-back": ("media_1797815324506_41e863a2.jpg", None),
    "black-front": ("media_1797815324573_da8c13a5.jpg", None),
    "black-detail": ("media_1797815324597_6781b37b.jpg", None),
    "crimson-sequin-front": ("media_1797815324617_291b6c5a.jpg", None),
    "rust-dupatta-front": ("media_1797815324678_b30e3966.jpg", None),
    "rani-pink-front": ("media_1797815324692_fc5fa8fe.jpg", None),
    "mustard-back": ("media_1797815324745_a0eb20e4.jpg", None),
    "wine-scallop-front": ("media_1797815324811_91025ae9.jpg", (0.02, 0.065, 0.90, 0.96)),
    "cobalt-detail": ("media_1797815324873_ab598c08.jpg", None),
    "lime-kurta-front": ("media_1797815324885_f54cd9b8.jpg", None),
    "violet-back": ("media_1797815324900_0495fa8a.jpg", None),
    "lavender-dupatta-front": ("media_1797815324960_4386c553.jpg", None),
    "crimson-sequin-back": ("media_1797815324977_8839f9cd.jpg", None),
    "black-back": ("media_1797815324986_d74402b8.jpg", None),
    "mustard-front": ("media_1797815325034_cafe7336.jpg", None),
    "rust-dupatta-back": ("media_1797815325092_ee58ca73.jpg", None),
}

def clean_and_save_photos():
    saved = {}
    for slug, (fname, crop_box) in PHOTOS.items():
        im = Image.open(UPLOAD_DIR / fname).convert("RGB")
        # Remove subtle white side borders present on some studio shots
        w, h = im.size
        if crop_box:
            l, t, r, b = crop_box
            im = im.crop((int(w * l), int(h * t), int(w * r), int(h * b)))
        else:
            # Trim 4% left/right if white margin exists
            im = im.crop((int(w * 0.045), 0, int(w * 0.955), h))
        # Resize to crisp 900x1200 portrait (3:4) cover
        fitted = ImageOps.fit(im, (900, 1200), Image.Resampling.LANCZOS, centering=(0.5, 0.25))
        out_path = IMG_DIR / f"{slug}.jpg"
        fitted.save(out_path, "JPEG", quality=88, optimize=True)
        saved[slug] = out_path
    print(f"Saved {len(saved)} cleaned studio photos.")
    return saved

def render_wooden_hanger():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="420" height="165" viewBox="0 0 420 165">
      <defs>
        <linearGradient id="wood" x1="0%" y1="0%" x2="100%" y2="20%">
          <stop offset="0%" stop-color="#8A4B2A"/>
          <stop offset="45%" stop-color="#A8613B"/>
          <stop offset="75%" stop-color="#763D1F"/>
          <stop offset="100%" stop-color="#5C2D15"/>
        </linearGradient>
        <linearGradient id="chrome" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EFEFEF"/>
          <stop offset="50%" stop-color="#8E8E93"/>
          <stop offset="100%" stop-color="#4A4A4F"/>
        </linearGradient>
      </defs>
      <!-- Chrome hook -->
      <path d="M210 58 C210 40, 193 34, 193 20 C193 8, 206 4, 216 8 C225 12, 227 22, 221 29"
            fill="none" stroke="url(#chrome)" stroke-width="6.5" stroke-linecap="round"/>
      <rect x="205" y="54" width="10" height="16" rx="3" fill="url(#chrome)"/>
      <!-- Wooden shoulders -->
      <path d="M210 68 C178 68, 86 112, 24 134 C12 138, 12 152, 26 154 C42 156, 86 138, 152 114
               C182 103, 198 100, 210 100 C222 100, 238 103, 268 114 C334 138, 378 156, 394 154
               C408 152, 408 138, 396 134 C334 112, 242 68, 210 68 Z"
            fill="url(#wood)" stroke="#49220F" stroke-width="2"/>
      <!-- Subtle highlight -->
      <path d="M210 73 C180 73, 95 113, 35 135" fill="none" stroke="#C88459" stroke-width="2" stroke-opacity="0.55"/>
    </svg>'''
    png_bytes = cairosvg.svg2png(bytestring=svg.encode("utf-8"))
    from io import BytesIO
    return Image.open(BytesIO(png_bytes)).convert("RGBA")

def build_rack_hangers(saved_photos):
    hanger = render_wooden_hanger()
    # Tight pure-fabric & embroidery crops (no studio background wall!)
    rack_specs = {
        "crimson-sequin": ("crimson-sequin-back", (0.38, 0.24, 0.62, 0.74)),
        "midnight-black": ("black-detail", (0.24, 0.24, 0.76, 0.86)),
        "rani-scallop": ("rani-pink-front", (0.33, 0.34, 0.56, 0.84)),
        "mustard-gold": ("mustard-front", (0.36, 0.26, 0.60, 0.72)),
        "rust-heritage": ("rust-dupatta-front", (0.40, 0.28, 0.64, 0.72)),
        "lavender-mist": ("lavender-dupatta-front", (0.36, 0.26, 0.60, 0.70)),
        "wine-anarkali": ("wine-scallop-front", (0.33, 0.36, 0.57, 0.84)),
        "cobalt-artisan": ("cobalt-detail", (0.26, 0.26, 0.72, 0.70)),
        "meadow-lime": ("lime-kurta-front", (0.35, 0.44, 0.65, 0.88)),
        "blush-pastel": ("pastel-pink-back", (0.36, 0.22, 0.60, 0.74)),
    }

    W, H = 440, 700
    # Folded garment drape hanging cleanly from the middle bar/shoulders of the hanger
    mask = Image.new("L", (W, H), 0)
    mdraw = ImageDraw.Draw(mask)
    pts = [
        (106, 126),  # top left fold over wood
        (220, 118),  # top center dip
        (334, 126),  # top right fold over wood
        (356, 650),  # bottom right corner flare
        (220, 666),  # soft draped center hem
        (84, 650),   # bottom left corner flare
    ]
    mdraw.polygon(pts, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(1.5))

    # Rich vertical fabric fold shadows + top shadow under wooden bar
    import math
    shade = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shade)
    for x in range(84, 358):
        wave = math.sin((x - 220) / 21.0)
        if wave < 0:
            sdraw.line([(x, 116), (x, 668)], fill=(14, 6, 8, int(abs(wave) * 46)), width=1)
        else:
            sdraw.line([(x, 116), (x, 668)], fill=(255, 250, 244, int(wave * 22)), width=1)
    # Soft top fold shadow
    for y in range(118, 152):
        alpha = int((152 - y) * 2.2)
        sdraw.line([(100, y), (340, y)], fill=(20, 8, 10, alpha), width=1)

    for item_id, (slug, (l, t, r, b)) in rack_specs.items():
        src = Image.open(saved_photos[slug]).convert("RGB")
        sw, sh = src.size
        crop = src.crop((int(sw * l), int(sh * t), int(sw * r), int(sh * b)))
        garment = ImageOps.fit(crop, (W, H), Image.Resampling.LANCZOS).convert("RGBA")
        garment = Image.alpha_composite(garment, shade)

        shaped = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        shaped.paste(garment, (0, 0), mask)

        shadow_alpha = mask.point(lambda p: int(p * 0.28))
        shadow = Image.new("RGBA", (W, H), (22, 10, 14, 0))
        shadow.putalpha(shadow_alpha)
        shadow = shadow.filter(ImageFilter.GaussianBlur(12))

        canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        canvas.alpha_composite(shadow, (8, 12))
        canvas.alpha_composite(hanger, (10, 6))
        canvas.alpha_composite(shaped, (0, 0))
        # Keep chrome hook & top hanger arch cleanly above the textile fold
        hook_crop = hanger.crop((0, 0, 420, 124))
        canvas.alpha_composite(hook_crop, (10, 6))

        canvas.save(RACK_DIR / f"{item_id}.png", "PNG", optimize=True)
    print(f"Built {len(rack_specs)} hanger PNGs.")

def build_hero_poster(saved_photos):
    # Warm wide editorial triptych hero poster (1600x900)
    W, H = 1600, 900
    bg = Image.new("RGB", (W, H), (36, 14, 18))
    panels = ["crimson-sequin-front", "black-front", "mustard-front", "lavender-dupatta-front"]
    pw = W // len(panels)
    for i, slug in enumerate(panels):
        im = Image.open(saved_photos[slug]).convert("RGB")
        tile = ImageOps.fit(im, (pw + 20, H), Image.Resampling.LANCZOS, centering=(0.5, 0.2))
        tile = ImageEnhance.Brightness(tile).enhance(0.68)
        tile = ImageEnhance.Color(tile).enhance(1.08)
        bg.paste(tile, (i * pw, 0))
    # Soft warm maroon-dark vignette
    overlay = Image.new("RGBA", (W, H), (28, 10, 14, 115))
    final = Image.alpha_composite(bg.convert("RGBA"), overlay).convert("RGB")
    final.save(PUBLIC_DIR / "images" / "hero-poster.jpg", "JPEG", quality=86)
    print("Saved hero-poster.jpg")

def run_ffmpeg(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def build_videos(saved_photos):
    # 1. Hero Loop MP4 (1280x720, 12s smooth crossfades across 4 wide composite frames)
    hero_slides = []
    pairs = [
        ("crimson-sequin-front", "black-front", "rani-pink-front"),
        ("mustard-front", "rust-dupatta-front", "lavender-dupatta-front"),
        ("wine-scallop-front", "cobalt-detail", "black-detail"),
        ("crimson-sequin-back", "mustard-back", "pastel-pink-back"),
    ]
    for idx, trio in enumerate(pairs):
        canvas = Image.new("RGB", (1280, 720), (30, 12, 15))
        for j, slug in enumerate(trio):
            im = Image.open(saved_photos[slug]).convert("RGB")
            tile = ImageOps.fit(im, (430, 720), Image.Resampling.LANCZOS, centering=(0.5, 0.2))
            tile = ImageEnhance.Brightness(tile).enhance(0.72)
            canvas.paste(tile, (j * 426, 0))
        p = TMP_DIR / f"hero_{idx}.jpg"
        canvas.save(p, "JPEG", quality=90)
        hero_slides.append(p)

    # Concat with xfade transitions
    inputs = []
    for p in hero_slides:
        inputs.extend(["-loop", "1", "-t", "3.5", "-i", str(p)])
    filter_complex = (
        "[0:v]scale=1340:754,crop=1280:720:x='(iw-ow)*t/3.5':y='(ih-oh)/2',setsar=1[v0];"
        "[1:v]scale=1340:754,crop=1280:720:x='(iw-ow)*(1-t/3.5)':y='(ih-oh)/2',setsar=1[v1];"
        "[2:v]scale=1340:754,crop=1280:720:x='(iw-ow)*t/3.5':y='(ih-oh)/2',setsar=1[v2];"
        "[3:v]scale=1340:754,crop=1280:720:x='(iw-ow)*(1-t/3.5)':y='(ih-oh)/2',setsar=1[v3];"
        "[v0][v1]xfade=transition=fade:duration=0.7:offset=2.8[x1];"
        "[x1][v2]xfade=transition=fade:duration=0.7:offset=5.6[x2];"
        "[x2][v3]xfade=transition=fade:duration=0.7:offset=8.4,format=yuv420p[v]"
    )
    run_ffmpeg([
        "ffmpeg", "-y", *inputs,
        "-filter_complex", filter_complex, "-map", "[v]",
        "-r", "24", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-movflags", "+faststart",
        str(VID_DIR / "hero-loop.mp4")
    ])
    print("Built hero-loop.mp4")

    # 2. Muse Brand Film MP4 (1280x720, 16:9 diptych luxury film)
    film_pairs = [
        ("black-front", "black-detail"),
        ("crimson-sequin-front", "crimson-sequin-back"),
        ("rani-pink-front", "cobalt-detail"),
        ("mustard-front", "mustard-back"),
        ("lavender-dupatta-front", "rust-dupatta-front"),
    ]
    film_frames = []
    for idx, (left_s, right_s) in enumerate(film_pairs):
        canvas = Image.new("RGB", (1280, 720), (24, 14, 16))
        im_l = ImageOps.fit(Image.open(saved_photos[left_s]), (636, 720), Image.Resampling.LANCZOS, centering=(0.5, 0.22))
        im_r = ImageOps.fit(Image.open(saved_photos[right_s]), (636, 720), Image.Resampling.LANCZOS, centering=(0.5, 0.22))
        canvas.paste(im_l, (0, 0))
        canvas.paste(im_r, (644, 0))
        p = TMP_DIR / f"film_{idx}.jpg"
        canvas.save(p, "JPEG", quality=90)
        film_frames.append(p)

    f_inputs = []
    for p in film_frames:
        f_inputs.extend(["-loop", "1", "-t", "3.4", "-i", str(p)])
    f_filter = (
        "[0:v]scale=1340:754,crop=1280:720:x='(iw-ow)*t/3.4':y='(ih-oh)/2',setsar=1[v0];"
        "[1:v]scale=1340:754,crop=1280:720:x='(iw-ow)/2':y='(ih-oh)*t/3.4',setsar=1[v1];"
        "[2:v]scale=1340:754,crop=1280:720:x='(iw-ow)*(1-t/3.4)':y='(ih-oh)/2',setsar=1[v2];"
        "[3:v]scale=1340:754,crop=1280:720:x='(iw-ow)/2':y='(ih-oh)*(1-t/3.4)',setsar=1[v3];"
        "[4:v]scale=1340:754,crop=1280:720:x='(iw-ow)*t/3.4':y='(ih-oh)/2',setsar=1[v4];"
        "[v0][v1]xfade=transition=fade:duration=0.6:offset=2.8[x1];"
        "[x1][v2]xfade=transition=fade:duration=0.6:offset=5.6[x2];"
        "[x2][v3]xfade=transition=fade:duration=0.6:offset=8.4[x3];"
        "[x3][v4]xfade=transition=fade:duration=0.6:offset=11.2,format=yuv420p[v]"
    )
    run_ffmpeg([
        "ffmpeg", "-y", *f_inputs,
        "-filter_complex", f_filter, "-map", "[v]",
        "-r", "24", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-movflags", "+faststart",
        str(VID_DIR / "muse-film.mp4")
    ])
    print("Built muse-film.mp4")

    # 3. Five Vertical 9:16 Reels (540x960)
    reel_specs = [
        ("reel-01", "crimson-sequin-front", "crimson-sequin-back"),
        ("reel-02", "black-front", "black-detail"),
        ("reel-03", "rani-pink-front", "wine-scallop-front"),
        ("reel-04", "mustard-front", "mustard-back"),
        ("reel-05", "lavender-dupatta-front", "rust-dupatta-front"),
    ]
    for rname, s1, s2 in reel_specs:
        r1 = ImageOps.fit(Image.open(saved_photos[s1]), (540, 960), Image.Resampling.LANCZOS, centering=(0.5, 0.25))
        r2 = ImageOps.fit(Image.open(saved_photos[s2]), (540, 960), Image.Resampling.LANCZOS, centering=(0.5, 0.25))
        p1, p2 = TMP_DIR / f"{rname}_1.jpg", TMP_DIR / f"{rname}_2.jpg"
        r1.save(p1, "JPEG", quality=90)
        r2.save(p2, "JPEG", quality=90)
        r_filter = (
            "[0:v]scale=590:1048,crop=540:960:x='(iw-ow)/2':y='(ih-oh)*t/4.0',setsar=1[v0];"
            "[1:v]scale=590:1048,crop=540:960:x='(iw-ow)/2':y='(ih-oh)*(1-t/4.0)',setsar=1[v1];"
            "[v0][v1]xfade=transition=smoothleft:duration=0.6:offset=3.4,format=yuv420p[v]"
        )
        run_ffmpeg([
            "ffmpeg", "-y", "-loop", "1", "-t", "4.0", "-i", str(p1),
            "-loop", "1", "-t", "4.0", "-i", str(p2),
            "-filter_complex", r_filter, "-map", "[v]",
            "-r", "24", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-movflags", "+faststart",
            str(VID_DIR / f"{rname}.mp4")
        ])
    print("Built 5 vertical reels.")

if __name__ == "__main__":
    saved = clean_and_save_photos()
    build_rack_hangers(saved)
    build_hero_poster(saved)
    build_videos(saved)
    print("ALL MEDIA ASSETS COMPLETE")
