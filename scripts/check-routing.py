"""Run with Python Playwright against a running production build or a deployed URL."""
import os
import re
import sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/")
article = "/insights/when-is-a-second-model-worth-it"
framework = "/frameworks/routing-decision-engine"
guide = "/projects/model-routing-toolkit"
pages = [article, framework, guide]
clips = {"economics": "pPp-ubfTNmI", "evaluation": "fV84oBQuaVo", "planner": "QmAGK52ahIE"}
retired = re.compile(r"RouteCostCheck|RoutePathOpt|Routing Path Optimizer|Routing Benefit Assessment|Routing Assessment Framework|Selective Routing Algorithm")
local = urlparse(base).hostname in ["localhost", "127.0.0.1"]


def visit(path):
    response = page.goto(base + path, wait_until="domcontentloaded", timeout=30000)
    if response is None:  # Moving to another fragment in the same document
        assert page.url == base + path
    else:
        assert response.ok, (path, response.status)
    page.wait_for_timeout(180)


def preview_tags():
    selector = 'head meta[property^="og:"], head meta[name^="twitter:"], head link[rel="canonical"]'
    return page.locator(selector).evaluate_all("tags => tags.map(t => t.outerHTML).sort()")


def check_page(index, path):
    visit(path)
    nav = page.locator(".route-pages")
    expect(nav.locator('[aria-current="page"]')).to_have_attribute("href", path)
    assert nav.locator("a").evaluate_all("a=>a.map(el=>el.pathname)") == pages
    assert not page.evaluate("document.documentElement.scrollWidth > innerWidth"), path
    assert not page.evaluate("""()=>[...document.links].filter(a=>a.pathname===location.pathname &&
      a.hash && !document.getElementById(a.hash.slice(1))).map(a=>a.hash)""")
    visible = page.locator("body").inner_text()
    assert not retired.search(visible)
    expect(page.locator(".inline-film")).to_have_count([3, 2, 2][index])
    if width >= 1024:
        # Keep the 48rem reading column centred within the wider page header.
        for selector, expected in [
            (".feature-banner", min(width, 1152) - 40),
            (".route-pages", min(width, 1152) - 40),
            (".detail-body > :is(.route-story,.route-guide)", 768),
        ]:
            bounds = page.locator(selector).bounding_box()
            assert bounds and abs(bounds["width"] - expected) < 2, (path, selector, bounds)
            assert abs(2 * bounds["x"] + bounds["width"] - width) < 3
    cover = page.locator(".feature-banner .cover")
    if index == 2:
        expect(cover.locator("svg")).to_be_visible()
    else:
        expect(cover.locator("img")).to_have_css("object-fit", "contain")
        expect(cover.locator("img")).to_have_js_property("complete", True)
        assert cover.locator("img").evaluate("img => img.naturalWidth > 0")
    expect(page.locator(".route-film")).to_have_count(0)
    expect(page.locator(".film iframe")).to_have_count(0)
    if index < 2:
        expect(page.locator(".route-chapter > h2")).to_have_count(6)
        expect(page.locator(".route-story details[open]:visible")).to_have_count(0)
        if index == 0:
            assert "$" not in page.locator(".route-story").inner_text()
        else:
            expect(page.locator(".de-panel")).to_have_count(3)
        next_step = page.locator(".route-next")
        expect(next_step).to_have_attribute("href", pages[index+1])
        expect(next_step).to_contain_text("Explore " + ("Routing Decision Engine" if not index else "Model Routing Toolkit"))
        next_step.press("Enter")
        expect(page.locator('.route-pages [aria-current]')).to_have_attribute('href',pages[index+1])
        visit(path)
    if index == 1:
        assert not re.search(r"Routing Optimizer|Routing Decider|RouteCostCheck|RoutePathOpt",page.content())
    if index == 2:
        expect(page.locator("#browser-experience")).to_be_visible()
        expect(page.locator(".route-guide")).to_contain_text("Both open-source Python packages")
        for slug in ("routing-optimizer", "routing-decider"):
            expect(page.locator('a[href="https://github.com/chethanp11/'+slug+'"]')).to_have_count(1)
        for image in page.locator(".route-guide img:visible").all():
            image.scroll_into_view_if_needed()
            expect(image).to_have_js_property("complete", True)
            assert image.evaluate("i=>i.naturalWidth") > 0
        for target in ["routing-optimizer","routing-decider"]:
            page.locator('.route-steps a[href="#'+target+'"]').click()
            expect(page).to_have_url(base+path+"#"+target)
    for other in pages:
        if other != path:
            nav.locator('a[href="'+other+'"]').click()
            expect(page.locator('.route-pages [aria-current]')).to_have_attribute('href',other)
            visit(path)


def article_tests():
    visit(article)
    for index, expected in [(1, "breakdown"), (2, "omits"), (0, "correctly")]:
        page.locator(".mr-route button").nth(index).click()
        expect(page.locator(".mr-route [aria-live]")).to_contain_text(expected)
    grid = page.locator("#combinations")
    expect(grid.locator("output strong")).to_have_text("243")
    for i in [0, 7, 13, 14]:
        grid.locator("button").nth(i).press("Enter")
        count = (i % 3 + 1) ** (i // 3 + 1)
        expect(grid.locator("output strong")).to_have_text(str(count))
        expect(grid.locator('circle[fill="#58e0c3"]')).to_have_count(count)
    page.locator(".mr-practice > summary").click()
    page.locator("#calculator > summary").click()
    result = page.locator("#calcView")
    for label in ("$8,542","$8,142","Month 12"):
        expect(result).to_contain_text(label)
    page.locator("#rates").get_by_text("Medium halved",exact=True).click()
    expect(result).to_contain_text("−$400")
    page.locator("#rates button").first.press("Enter")
    expect(result).to_contain_text("$8,142")
    page.locator("#calculator .other > summary").click()
    page.locator("#months").fill("9")
    expect(result).to_contain_text("−$1,200")
    page.locator("#months").fill("")
    expect(result).not_to_contain_text("$8,142")
    page.locator("#rates button").first.click()
    page.locator("#simulator > summary").click()
    lab = page.frame_locator('iframe[src="/portfolio-routing.html"]')
    expect(lab.locator("#results")).to_contain_text("8,542")
    for target in ["Trace a request", "Plan tests", "Compare costs"]:
        lab.get_by_role("button", name=target,exact=True).click()
    lab.locator("#preset").select_option("Medium half-price")
    expect(lab.locator("#results")).to_contain_text("400")
    lab.locator("#reset").click()
    for anchor, code in clips.items():
        film = page.locator("#video-"+anchor)
        expect(film.locator('a[href="https://www.youtube.com/watch?v='+code+'"]')).to_have_count(1)
        poster=film.locator(".player img")
        expect(film.locator(".duration")).to_have_css("color","rgb(255, 255, 255)")
        poster.scroll_into_view_if_needed()
        expect(poster).to_have_js_property("complete",True)
        assert poster.evaluate("i=>i.naturalWidth") > 0
        film.locator(".player button").press("Enter")
        expect(film.locator(".player iframe")).to_have_attribute("src", re.compile("/embed/"+code+r"\?autoplay=1"))


def toolkit_tests():
    visit(guide)
    expect(page.locator(".feature-banner .banner")).to_contain_text("Two Python packages to help you find the most cost-efficient model combination for your AI application and determine whether it is worth implementing.")
    expect(page.locator(".route-guide input, .tk-panel")).to_have_count(0)
    for name, code, starts in [("optimizer", "HqZQ2F7dX2U", [74,119,159]), ("decider", "Qk4TWjEOcrw", [108,143,179])]:
        film = page.locator("#video-"+name)
        url = "https://www.youtube.com/watch?v="+code
        expect(film.locator(f'a[href="{url}"]')).to_have_count(1)
        for start in starts:
            expect(film.locator(f'a[href="{url}&t={start}s"]')).to_be_visible()
        film.locator(".player button").press("Enter")
        expect(film.locator("iframe")).to_have_attribute("src", re.compile("/embed/"+code+r"\?autoplay=1"))
        expect(page.locator(".studio-code")).to_contain_text("routing-"+name+" studio")
    if local:
        page.context.grant_permissions(["clipboard-write", "clipboard-read"])
        page.locator(".studio-code button").first.click()
        assert (page.evaluate("navigator.clipboard.readText()")).startswith("python -m pip install git+")
    stages=page.get_by_role("group",name="Inspect a workflow stage")
    stages.get_by_text("Lookup").click()
    expect(page.locator(".studio-map").first).to_contain_text("retrieves the portfolio")
    stages.get_by_text("Review").press("Enter")
    expect(page.locator(".studio-map").first).to_contain_text("same rule")
    for i, expected in enumerate(["Mini","Mini","Nano"]):
        page.locator(".studio-modes button").nth(i).click()
        expect(page.locator(".studio-pair b").first).to_have_text("GPT-5.4 "+expected)
        expect(page.locator(".studio-pair b").last).to_have_text("GPT-5.4 Mini")
    expect(page.locator(".route-guide img, .studio-shot, .route-guide dialog")).to_have_count(0)
    diagrams=page.locator(".studio-visual")
    expect(diagrams).to_have_count(7)
    for diagram in diagrams.all():
        expect(diagram).to_be_visible()
        expect(diagram.locator("figcaption")).not_to_be_empty()
        assert diagram.evaluate("el=>el.scrollWidth<=el.clientWidth")
    expect(page.locator(".sv-grades .miss")).to_contain_text("Failed")
    expect(page.locator(".sv-revision")).to_contain_text("Retain current")
    assert not page.evaluate("document.documentElement.scrollWidth > innerWidth")


def framework_video_tests():
    visit(framework)
    for section, slot, code, starts in [
        ("matched-quality", "optimization", "GORks4lszJc", [103, 154]),
        ("payback", "decision", "MbH34zoLi98", [21, 98, 120]),
    ]:
        film = page.locator(f"#{section} #video-{slot}")
        url = f"https://www.youtube.com/watch?v={code}"
        expect(film.locator(f'a[href="{url}"]')).to_have_count(1)
        expect(film.locator(".duration")).to_have_text("3:01")
        poster = film.locator(".player img")
        poster.scroll_into_view_if_needed()
        expect(poster).to_have_js_property("naturalWidth", 960)
        expect(film.locator(".chap a")).to_have_count(len(starts))
        for start in starts:
            expect(film.locator(f'.chap a[href="{url}&t={start}s"]')).to_be_visible()
        expect(film.locator("iframe")).to_have_count(0)
        film.locator(".player button").press("Enter")
        expect(film.locator("iframe")).to_have_attribute("src", re.compile("/embed/" + code + r"\?autoplay=1"))
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def framework_tests():
    visit(framework)
    expect(page.locator(".de-panel")).to_have_count(3)
    expect(page.locator(".de-scope")).to_contain_text("user acceptance testing")
    expect(page.locator(".de-chart")).to_contain_text("−$4,800")
    expect(page.locator(".de-totals")).to_contain_text("Month 12")
    expect(page.locator("#compare")).to_contain_text("78 → 62")
    verdict=page.locator("#assessmentResult")
    expect(verdict).to_contain_text("Proceed with a controlled pilot")
    page.locator("#de-routine").fill("90")
    expect(page.locator(".de-pair").last).to_contain_text("96.5%")
    expect(page.locator("#quality")).to_contain_text("fails the quality check")
    expect(page.locator("#economics")).to_contain_text("$756.25")
    page.locator("#de-summary").fill("90")
    expect(verdict).to_contain_text("Retain the simpler approach")
    expect(page.locator(".de-chart")).to_have_count(0)
    page.locator("#de-floor").fill("98")
    expect(verdict).to_contain_text("Gather additional evidence")
    page.locator("#quality button").first.click()
    page.locator("#exclude-model").select_option("B")
    expect(page.locator("#compare")).to_contain_text("Excluded")
    expect(page.locator(".de-totals")).to_have_count(0)
    page.locator("#exclude-model").select_option("")
    page.locator("#path-comparison summary").first.click()
    page.locator("#path-comparison details select").nth(1).select_option("C")
    expect(verdict).to_contain_text("no recorded comparison")
    page.locator("#path-comparison button").first.click()
    page.locator("#de-support").fill("")
    expect(page.locator(".de-totals")).to_have_count(0)
    expect(verdict).to_contain_text("Gather additional evidence")
    page.locator("#design button").first.click()
    for name,expected in [("Model prices fall","−$9,600"), ("Volume doubles","$29,040"),("More evaluations","−$2,400"),("Higher build cost","−$2,400"),("Retire early","−$1,200")]:
        page.get_by_role("button",name=name,exact=True).click()
        expect(page.locator(".de-totals")).to_contain_text(expected)
    expect(verdict).to_contain_text("Retain the simpler approach")
    page.locator("#design button").first.press("Enter")
    expect(page.locator(".de-totals")).to_contain_text("$4,800")
    expect(verdict).to_contain_text("Proceed with a controlled pilot")
    assert not page.evaluate("document.documentElement.scrollWidth > innerWidth")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu"])
    errors = []
    for width in [390, 1366]:
        page = browser.new_page(reduced_motion="reduce", viewport={"width":width,"height":920})
        page.on("pageerror",lambda error: errors.append(str(error)))
        page.set_default_timeout(7500)
        if local:
            page.route("**/_vercel/insights/*", lambda route:route.abort())
        # Exercise poster and player creation without recording views on YouTube.
        page.route("https://www.youtube-nocookie.com/**",lambda route:route.abort())
        for i,path in enumerate(pages):
            check_page(i,path)
            print(width, path, "OK", flush=True)
        article_tests()
        toolkit_tests()
        framework_tests()
        framework_video_tests()
        visit("/")
        expect(page.locator(".route-film")).to_have_count(0)
        expect(page.locator(".film-grid .film")).to_have_count(9)
        for code in clips.values():
            expect(page.locator('.film a[href="https://www.youtube.com/watch?v='+code+'"]')).to_have_count(1)
        print(width, "controls, players and home catalogue OK",flush=True)
    for origin,dest in [("/frameworks/routecostcheck",framework+"#design"),
                        ("/frameworks/routing-assessment-framework",framework+"#matched-quality"),
                        ("/projects/selective-routing-algorithm",framework+"#combinations"),
                        ("/projects/routepathopt",guide+"#github"),
                        ("/projects/routepathopt",framework+"#path-comparison"),
                        ("/frameworks/routecostcheck",guide+"#routing-decider")]+[
                        ("/frameworks/routecostcheck",article+"#video-"+v) for v in clips]:
        fragment = dest.split("#")[1]
        historic={"path-comparison":"compare","routing-decider":"implementation"}.get(fragment,fragment)
        visit(origin+"#"+historic)
        page.wait_for_url(base+dest)
        expect(page.locator("#"+fragment)).to_be_visible()
    for fragment, control in [("calculator","#rates"),("simulator",".lab iframe"),("replay","#video-planner")]:
        visit(article+"#"+fragment)
        expect(page.locator(control)).to_be_visible()
    for path in pages:
        visit(path)
        url=page.locator('meta[property="og:image"]').get_attribute("content")
        assert page.locator('meta[name="twitter:image"]').get_attribute("content") == url
        original = "/share/" + path.split("/")[-1]
        assert re.fullmatch(original + r"-[a-f0-9]{12}[.]jpg", urlparse(url).path)
        assert not urlparse(url).query
        current = page.request.get(base + urlparse(url).path, max_redirects=0)
        assert current.status == 200 and current.headers["content-type"] == "image/jpeg"
        legacy = page.request.get(base + original, max_redirects=0)
        assert legacy.status == 200 and legacy.body() == current.body()
        if path == article:
            old_card = page.request.get(base + original + "-000000000000.jpg", max_redirects=0)
            assert old_card.status == 200 and old_card.body() == current.body()
            clean = preview_tags()
            canonical = urlparse(page.locator('link[rel="canonical"]').get_attribute('href'))
            assert canonical.path == article and not canonical.query
            visit(article + "?v14")
            assert preview_tags() == clean
        assert page.locator('meta[name="twitter:site"]').get_attribute("content") == "@chethanp1109"
        assert page.locator('meta[property="og:image:alt"]').get_attribute("content") == page.locator('meta[name="twitter:image:alt"]').get_attribute("content")
        size, ink = page.evaluate("""async src => {
            const img = new Image();
            img.src = src;
            await img.decode();
            // A valid 1200 x 630 image can still have an empty illustration panel.
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = 80;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 660, 65, 500, 500, 0, 0, 80, 80);
            const pixels = ctx.getImageData(0, 0, 80, 80).data;
            return [[img.naturalWidth, img.naturalHeight],
                pixels.filter((c, i) => i % 4 === 0 && c < 150).length];
        }""", urlparse(url).path)
        assert size == [1200, 630] and ink > 100, (path, size, ink)
    data=page.request.get(base+"/images/routing/cards-v1.zip")
    assert data.status == 404
    assert not errors,errors
    print("Redirects, share cards and retired archive OK")
    browser.close()
