import sys, pathlib
from playwright.sync_api import sync_playwright
src=pathlib.Path(sys.argv[1]).resolve(); prefix=sys.argv[2]; n=int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":1080,"height":1350})
    pg.goto(src.as_uri()); pg.wait_for_load_state("networkidle"); pg.evaluate("document.fonts.ready")
    for i in range(1,n+1):
        pg.locator(f"#sl{i}").screenshot(path=f"{prefix}-{i}.png")
        print(f"{prefix}-{i}.png")
    b.close()
