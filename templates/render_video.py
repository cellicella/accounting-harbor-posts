"""Render an animated HTML (with window.setTime(t)) to MP4 scenes, or still frames.

Usage:
  python3 render_video.py page.html stills out_dir t1 t2 ...
  python3 render_video.py page.html scenes out_dir "s1:0:3.8" "s2:3.8:8" ...
"""
import sys, os, subprocess, pathlib
from playwright.sync_api import sync_playwright

W, H, FPS = 1080, 1920, 30
page_path = pathlib.Path(sys.argv[1]).resolve()
mode, out = sys.argv[2], pathlib.Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": W, "height": H})
    pg.goto(page_path.as_uri()); pg.wait_for_load_state("networkidle"); pg.evaluate("document.fonts.ready")
    if mode == "stills":
        for t in sys.argv[4:]:
            pg.evaluate(f"setTime({float(t)})")
            pg.screenshot(path=str(out / f"still_{float(t):05.2f}.jpg"), type="jpeg", quality=92)
    else:
        for spec in sys.argv[4:]:
            name, s, e = spec.split(":"); s, e = float(s), float(e)
            n = round((e - s) * FPS)
            tmp, final = out / f"{name}.tmp.mp4", out / f"{name}.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS),
                                   "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast",
                                   "-pix_fmt", "yuv420p", "-r", str(FPS), str(tmp)], stdin=subprocess.PIPE)
            for i in range(n):
                pg.evaluate(f"setTime({s + i / FPS})")
                ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            ff.stdin.close()
            if ff.wait() == 0:
                os.replace(tmp, final); print(final, n, "frames")
            else:
                sys.exit(f"ffmpeg failed on {name}")
    b.close()
