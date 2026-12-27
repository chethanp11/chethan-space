"""Run with Python Playwright against a running production build or a deployed URL."""
import io
import os
import re
import sys
import zipfile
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
    expect(page.locator(".inline-film")).to_have_count(0 if index else 3)
    cards = page.locator(".route-film")
    expect(cards).to_have_count(0 if not index else 2)
    expect(cards.locator("a,button,iframe,img,video")).to_have_count(0)
    if index:
        assert "VideoObject" not in page.content()
        for label in cards.all_inner_texts():
            assert ("Concept" if index == 1 else "Screen walkthrough").lower() in label.lower()
        assert "youtube-nocookie.com/embed/" not in page.content()
    if index < 2:
        expect(page.locator(".route-chapter > h2")).to_have_count(6)
        expect(page.locator(".route-story details[open]:visible")).to_have_count(0)
        assert "$" not in page.locator(".route-story").inner_text()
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
        expect(page.locator(".route-guide")).to_contain_text("Planned browser workflow")
        for slug in ("routepathopt", "routecostcheck"):
            expect(page.locator('a[href="https://github.com/chethanp11/'+slug+'"]')).to_have_count(1)
        for image in page.locator(".route-guide img").all():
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


def framework_tests():
    visit(framework)
    page.locator("#practice > summary").click()
    assert not page.evaluate("document.documentElement.scrollWidth > innerWidth"), "Expanded exercises overflow"
    result = page.locator("#compare")
    expect(result).to_contain_text("$8,142")
    page.locator("#presets").get_by_text("Medium half-price").click()
    expect(result).to_contain_text("−$400")
    page.locator("#apply").click()
    for selector in ["#testPolicy","#runPolicy"]:
        expect(page.locator(selector)).to_contain_text("Trial B")
    page.locator("#request").select_option("variance")
    expect(page.locator("#runView")).to_contain_text("Medium")
    page.locator("#change").select_option("initial")
    expect(page.locator("#evalView")).not_to_be_empty()
    page.locator("details:has(#floor) > summary").last.click()
    page.locator("#floor").fill("100")
    expect(result).to_contain_text("Hold for review")
    expect(page.locator("#apply")).to_be_disabled()
    page.locator("#m10").fill("")
    expect(result).to_contain_text("Check the assignment inputs")
    expect(page.locator("#evalView")).to_contain_text("Check the assignment inputs")
    page.locator("#reset").press("Enter")
    expect(result).to_contain_text("$8,142")
    page.locator("#analysis-variation > summary").click()
    variation=page.locator(".rpo")
    expect(variation.locator(".rpo-fork small").first).to_have_css("color","rgb(255, 255, 255)")
    for label in ["$240","$80","$160","3,334"]:
        expect(variation).to_contain_text(label)
    variation.get_by_text("2,000",exact=True).click()
    expect(variation).to_contain_text("$32")
    variation.get_by_role("button",name="Reset").click()
    expect(variation).to_contain_text("$160")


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
        framework_tests()
        visit("/")
        expect(page.locator(".route-film")).to_have_count(0)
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
        size=page.evaluate("""p=>new Promise((ok,fail)=>{let i=new Image();i.onload=()=>ok([i.width,i.height]);
        i.onerror=fail;i.src=p})""",urlparse(url).path)
        assert size==[1200,630],(path,size)
    data=page.request.get(base+"/images/routing/cards-v1.zip")
    assert data.ok and zipfile.ZipFile(io.BytesIO(data.body())).testzip() is None
    assert not errors,errors
    print("Redirects, share cards and archive OK")
    browser.close()
