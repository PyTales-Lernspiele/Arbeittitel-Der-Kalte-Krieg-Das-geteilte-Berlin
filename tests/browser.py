"""Alle 96 Familienwege im Browser spielen. Aufruf: python tests/browser.py [URL]."""

import argparse
import asyncio
import os
import shutil
from collections import Counter
from itertools import product

from playwright.async_api import async_playwright


async def play(page, url, kiosk, memory, route, promise, reply, arrival, width, use_list):
    name = "Lene & Frieda"
    main = page.get_by_role("main")
    status = page.get_by_role("status")
    heading = main.get_by_role("heading", level=1)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)

    async def press(label):
        await page.get_by_role("button", name=label).press("Enter")
        assert await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, label)

    async def illustration(motif, year=None):
        # Auch am Handy soll der ganze Bildausschnitt bis zu den Schuhen sichtbar sein.
        plate = page.locator(".story-art > img")
        filename = f"{motif}-{year}" if year else motif
        assert await plate.get_attribute("src") == f"bilder/{filename}.webp"
        assert await plate.get_attribute("alt")
        visible = await plate.evaluate("""async img => {
            await img.decode();
            const frame = img.clientWidth / img.clientHeight;
            const picture = img.naturalWidth / img.naturalHeight;
            return Math.min(frame / picture, picture / frame);
        }""")
        assert visible > 0.99, (filename, width, visible)

    async def map_step(chapter, place, action):
        view = page.get_by_role("button", name="Liste" if use_list else "Karte", exact=True)
        if chapter == 0 and place == "kiosk":
            await view.press("Enter")
        else:
            assert await view.get_attribute("aria-pressed") == "true", "Kartenansicht wurde zurückgesetzt"
        group = ".map-row" if use_list else ".map-pin"
        if place == "permit":
            await page.locator(f'{group}[data-place="bridge"]').press("Enter")
            assert not await page.locator(".map-actions .map-primary").count(), "Freier Übergang im Dezember"
            control = page.locator(".map-permit")
        else:
            control = page.locator(f'{group}[data-place="{place}"]')
        if use_list:
            await control.press("Enter")
        else:
            await control.click()
        if chapter:
            await page.get_by_label("Kartenstand").select_option("0")
            assert await page.locator(".map-actions button").all_text_contents() == ["Zum Spieltag zurück"]
            await press("Zum Spieltag zurück")
        if chapter == 2 and place == "bridge":
            assert "23. August" in await page.locator(".map-description").inner_text()
            assert await page.locator(".map-actions button").all_text_contents() == [action]
        await press(action)

    await page.goto(url)
    field = page.get_by_role("textbox")
    assert await field.input_value() == "Käthe"
    await field.fill(name)
    await field.press("Enter")
    assert name in await main.inner_text()

    await illustration("paeckchen")
    await press("Päckchen in die Manteltasche")
    await map_step(0, "kiosk", "Zum Kiosk gehen")
    await illustration("strasse", 1948)
    await press("Die Tasse für Ruth" if kiosk == "tasse" else "Die wacklige Kiste")
    await map_step(0, "bridge", "Über die Brücke zu Minna gehen")
    await illustration("treppe")
    entry = "Das Päckchen auf Minnas Tisch"
    for step in (1, 2):
        await press(f"Stufe {step}")
        assert not await page.get_by_role("button", name=entry).is_visible()
    await press("Stufe 3")
    await press(entry)
    await illustration("kueche", 1948)
    await press("Bis zum Anschlag einsetzen")
    assert "nicht richtig" in await status.inner_text()
    for action in ["Neue Nadel drehen", "Bis zum Anschlag einsetzen", "Klemmschraube anziehen",
                   "Probelappen unterlegen", "Handrad langsam drehen", "Minna die Probe reichen"]:
        await press(action)
    await press("Eine schräge Tasche" if memory == "tasche" else "Einen doppelten Saum")
    await press("Tuch herausziehen" if memory == "tasche" else "Saum aufklappen")
    await press("Tuch einstecken" if memory == "tasche" else "Saum zurückfalten")
    people = route == "menschen"
    await press("Lotte und Ruth Zeit" if people else "Mit Minna das Schnittheft")

    await press("Den vertrauten Weg")
    await map_step(1, "kiosk", "Zum Kiosk gehen")
    await illustration("strasse", 1957)
    before_reload = await heading.inner_text()
    await page.reload()
    await press("Spiel fortsetzen")
    assert await heading.inner_text() == before_reload
    assert await heading.evaluate("heading => heading === document.activeElement")
    kiosk_detail = "Henkel nach links" if kiosk == "tasse" else "Pappstück"
    assert kiosk_detail in await main.inner_text()
    if people:
        await press("Lottes Lied" if promise == "lied" else "Ruths Rezept")
    else:
        await press("Bänder und Packpapier")
    await map_step(1, "bridge", "Über die Brücke zu Minna gehen")
    await illustration("kueche", 1957)
    if people:
        await press("Das gefaltete Blatt")
    else:
        await press("Mit einer geknoteten" if promise == "band" else "Die Handgriffe als Pfeile")

    await press("Erinnerungen")
    assert name in await page.get_by_role("dialog").inner_text()
    await page.keyboard.press("Escape")
    assert not await page.get_by_role("dialog").is_visible()
    await press("Den Brief zum Kiosk")
    await map_step(2, "kiosk", "Zum Kiosk gehen")
    await illustration("strasse", 1961)
    await press("Am Kiosk auf die Wegkarte")
    await map_step(2, "bridge", "Auf der Kreuzberger Seite schreiben")
    await illustration("kueche", 1961)
    assert name in await main.inner_text()
    seam, pocket = "An die zu kurz gewordene Jacke", "An Ruths Griff zum Taschentuch"
    await press(seam if memory == "tasche" else pocket)
    assert "Du denkst" in await status.inner_text()
    await press(pocket if memory == "tasche" else seam)
    assert f"Deine {name}" in await main.inner_text()
    await press("Meine Zeilen auf den Antwortbogen")
    await press("Den Antwortbrief in Neukölln" if reply == "post" else "Jeden Samstag")
    await illustration("brief")

    await press("Mit Ausweis und Passierschein")
    await map_step(3, "kiosk", "Zum Kiosk gehen")
    await illustration("strasse", 1963)
    await press("Den Weg für heute prüfen")
    if arrival != "brief":
        await map_step(3, "permit", "Am eingetragenen Übergang die Papiere zeigen")
        stairs = "Auf der dritten Stufe grüßen"
        assert not await page.get_by_role("button", name=stairs).is_visible()
        if arrival == "knarren":
            await press("Stufe 3")
            await press(stairs)
        else:
            await press("Mit Minnas Schlüssel aufschließen")
        await illustration("kueche", 1963)
        assert name in await main.inner_text()
        await press("Am selben Abend")
        await map_step(3, "permit", "Über den Übergang nach Hause gehen")
        title = "Zwei Stimmen für Lotte" if people else "Zwei Sätze Schnittblätter"
    else:
        await map_step(3, "permit", "Hierbleiben und Minna schreiben")
        assert name in await main.inner_text()
        await press("Den Weihnachtsbrief")
        title = "Vier Handschriften an einem Tisch" if people else "Ein Schnitt passt in einen Umschlag"
    assert await heading.inner_text() == title
    await illustration("brief" if arrival == "brief" else "umschlag")
    save = await page.evaluate("JSON.parse(localStorage.getItem('pytales:minnas-tuer:3'))")
    assert save["edition"] == 4 and save["name"] == name
    assert reply in save["picks"]
    if arrival == "brief":
        assert save["picks"][-2:] == ["stay", "umschlag"]
    else:
        assert save["picks"][-4:] == ["kitchen", arrival, "rueckweg", "home"]

    await press("Mein Familienalbum ansehen")
    change = page.get_by_role("button", name="Wahl ändern").last
    await change.press("Enter")
    assert await page.get_by_role("button", name="Zurück zum Album").evaluate("btn => btn === document.activeElement")
    await page.keyboard.press("Enter")
    assert await change.evaluate("btn => btn === document.activeElement")
    assert save == await page.evaluate("JSON.parse(localStorage.getItem('pytales:minnas-tuer:3'))")
    await change.press("Enter")
    await press("Hier neu entscheiden")
    earlier = await page.evaluate("JSON.parse(localStorage.getItem('pytales:minnas-tuer:3'))")
    assert earlier["picks"] == save["picks"][:(-2 if arrival == "brief" else -3)]
    assert await heading.inner_text() == ("Eine Grenze auf dem Familienweg" if arrival == "brief" else "Fünfzehn Jahre später")
    assert not errors, errors
    return title


async def run(url, chromium):
    widths = [320, 390, 768, 1280]
    slots = asyncio.Semaphore(4)
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(executable_path=chromium)
        async def run_path(number, path):
            async with slots:
                width = widths[(number + number // 4) % len(widths)]
                use_list = number.bit_count() % 2 == 0
                context = await browser.new_context(viewport={"width": width, "height": 750}, reduced_motion="reduce")
                try:
                    page = await context.new_page()
                    page.set_default_timeout(7000)
                    return await play(page, url, *path, width, use_list)
                except Exception as error:
                    raise RuntimeError(f"Familienweg {path}, {width}px, Liste={use_list}") from error
                finally:
                    await context.close()

        paths = []
        for kiosk, memory, route in product(["tasse", "kiste"], ["saum", "tasche"], ["menschen", "arbeit"]):
            promises = ["lied", "rezept"] if route == "menschen" else ["band", "pfeil"]
            for promise, reply, arrival in product(promises, ["post", "samstag"], ["knarren", "aufschliessen", "brief"]):
                paths.append((kiosk, memory, route, promise, reply, arrival))
        try:
            titles = await asyncio.gather(*(run_path(i, path) for i, path in enumerate(paths)))
        finally:
            await browser.close()
    counts = Counter(titles)
    assert len(titles) == 96 and sorted(counts.values()) == [16, 16, 32, 32]
    print(f"{len(titles)} vollständige Wege in Chromium. Karte und Liste, 320 bis 1280 px.")
    for title, count in counts.items():
        print(f"  {count} × {title}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default=os.getenv("MINNA_URL", "http://127.0.0.1:3031"))
    parser.add_argument("--chromium", default=shutil.which("chromium"),
                        help="Pfad zu Chromium. Ohne Systeminstallation nutzt Playwright den eigenen Browser.")
    args = parser.parse_args()
    asyncio.run(run(args.url, args.chromium))
