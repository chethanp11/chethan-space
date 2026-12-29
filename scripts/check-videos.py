"""Exercise a local production build without sending shares or creating YouTube views."""
import os
import sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base = sys.argv[1].rstrip("/")
assert urlparse(base).hostname in ("127.0.0.1", "localhost")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu"])
    for width in [390, 1366]:
        page = browser.new_page(reduced_motion="reduce", viewport={"width": width, "height": 920})
        page.context.grant_permissions(["clipboard-read", "clipboard-write"])
        page.route("https://**/*", lambda route: route.abort())
        page.add_init_script("Object.defineProperty(navigator,'share',{value:undefined, configurable:true})")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_default_timeout(6500)
        assert page.goto(base+"/videos").ok
        cards = page.locator(".film-grid .film")
        expect(cards).to_have_count(9)
        expect(page.locator(".player iframe")).to_have_count(0)
        entries = {}
        for card in cards.all():
            path = card.locator("h3 a").get_attribute("href")
            video = card.locator('a[href*="youtube.com/watch"]').get_attribute("href").split("v=")[1]
            poster = card.locator(".player img")
            poster.scroll_into_view_if_needed()
            expect(poster).to_have_js_property("naturalWidth", 960)
            entries[path] = (video, poster.get_attribute("src"))
            card.locator(".video-share > button").last.click()
            expect(card.locator(".video-share > button").last).to_contain_text("Copied!")
            copied = page.evaluate("navigator.clipboard.readText()")
            assert urlparse(copied).path == path
            card.locator(".video-share > button").first.click()
            dialog = card.get_by_role("dialog")
            expect(dialog).to_be_visible()
            expect(dialog.locator("input")).to_have_value(copied)
            assert dialog.locator("a").count() == 3
            page.keyboard.press("Escape")
            expect(dialog).not_to_be_visible()
        assert len(entries) == 9
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if os.getenv("VIDEO_SCREENSHOTS"):
            page.screenshot(path=f"videos-{width}.jpg", full_page=True)
        page.evaluate("""Object.defineProperty(navigator,'share',{configurable:true,
          value:async data => {window.shared=data}})""")
        cards.first.locator(".video-share > button").first.click()
        assert urlparse(page.evaluate("window.shared.url")).path == next(iter(entries))
        page.evaluate("""() => {navigator.clipboard.writeText=async()=>{throw new Error('denied')}}""")
        cards.first.locator(".video-share > button").last.click()
        expect(page.get_by_role("dialog")).to_be_visible()
        assert page.locator("dialog[open] input").evaluate("el => el.selectionEnd-el.selectionStart===el.value.length")
        print(width, "share, copy, clipboard denial and native share payload OK")
        for path, (video, poster) in entries.items():
            assert page.goto(base+path).ok
            expect(page.locator(".player img")).to_have_attribute("src", poster)
            assert urlparse(page.locator('link[rel="canonical"]').get_attribute('href')).path == path
            card = page.locator('meta[property="og:image"]').get_attribute('content')
            assert urlparse(card).path == poster.replace(".webp", "-card.jpg")
            assert page.locator('meta[name="twitter:image"]').get_attribute('content') == card
            expect(page.locator(".player iframe")).to_have_count(0)
            page.locator(".player button").press("Enter")
            expect(page.locator(".player iframe")).to_have_attribute("src",
                "https://www.youtube-nocookie.com/embed/"+video+"?autoplay=1&playsinline=1&rel=0")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        print(width, "nine watch pages, posters, canonical links, metadata and players OK")
        page.close()
    browser.close()
