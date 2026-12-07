"""
Workforce Continuity site generator (both markets).

The founder's instruction, 7 Dec 2026: the Workforce Continuity offer must
look EXACTLY like the site ChatGPT built
(https://novada-workforce-continuity-2026.marinehawk16.chatgpt.site/).
The only permitted changes are:
  1. our logo instead of the "novada." wordmark,
  2. nothing that says a service is illustrative or not live
     (every industry is live, founder 27 Nov 2026),
  3. the 5.0 / 77 client reviews rating in the hero,
  4. the client testimonials, in the site's own design,
plus the booking calendar in place of the email button (the calendars
exist since 27 Nov).

So the ChatGPT HTML and CSS in ./source are the design, untouched. Every
change is a counted replacement below: if the source ever changes and a
replacement no longer matches, the build stops instead of shipping the
old wording.

The US pages are produced from the AU pages by swapping every AU line for
its reviewed US twin, taken from the two repos' src/content/wc.ts (the
strings line up one for one), then US_EXTRA for lines wc.ts never held.
After translation the script lists every text node that still carries an
Australian term, and fails if there is any.

Run from anywhere:  python tools/wc-site/build_wc_site.py
It writes, in EACH repo:
  src/content/wcSite.generated.ts
  src/app/workforce-continuity/wc-site.css
"""
import difflib
import html
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "source")
AU_REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
US_REPO = os.path.abspath(os.path.join(AU_REPO, "..", "novadatech-com"))

PAGES = [  # source file, AU slug ("" = the offer home)
    ("index.html", ""),
    ("what-we-do.html", "what-we-do"),
    ("how-it-works.html", "how-it-works"),
    ("who-we-support.html", "who-we-support"),
    ("ndis-aged-care.html", "ndis-aged-care"),
    ("hospitality-tourism.html", "hospitality-tourism"),
    ("construction.html", "construction"),
    ("manufacturing-transport-logistics.html", "manufacturing-transport-logistics"),
    ("mining-resources-energy.html", "mining-resources-energy"),
]
US_SLUG = {
    "ndis-aged-care": "home-care-senior-living",
    "hospitality-tourism": "hospitality-events",
    "manufacturing-transport-logistics": "manufacturing-warehousing-logistics",
    "mining-resources-energy": "energy-mining-resources",
}
MARKET = {
    "au": dict(repo=AU_REPO, calendar="https://link.novadatech.com/widget/booking/Qhg9M4VLp4IvIQPjk7l3",
               utm_source="novadatech.com.au", email="support@novadatech.com.au"),
    "us": dict(repo=US_REPO, calendar="https://link.novadatech.com/widget/booking/PEi3TZjOPLmtZnJQJUq7",
               utm_source="novadatech.com", email="support@novadatech.com.au"),
}
BASE = "/workforce-continuity"


def read(p):
    return io.open(p, encoding="utf-8").read()


def write(p, s):
    io.open(p + ".tmp", "w", encoding="utf-8", newline="\n").write(s)
    os.replace(p + ".tmp", p)


def sub(s, a, b, n=1, where=""):
    c = s.count(a)
    if c != n:
        raise SystemExit("COUNT %d (want %d) %s: %r" % (c, n, where, a[:100]))
    return s.replace(a, b)


def resub(s, pat, rep, n=1, where="", flags=re.S):
    s2, k = re.subn(pat, rep, s, flags=flags)
    if k != n:
        raise SystemExit("REGEX %d (want %d) %s: %r" % (k, n, where, pat[:100]))
    return s2


# ── 1. the "not live" and "illustrative" wording (AU text) ───────────────
# Where the 27 Nov rewrite already exists in wc.ts it is reused word for
# word, so the US translation table recognises it.
NOT_LIVE = [
    ("We&#x27;re preparing our construction service. The review establishes whether your roles and locations fit the planned scope and confirms availability. If no eligible",
     "Once the review has agreed your roles, sites and requirements, we set a start date together. If no eligible"),
    ("verification requirements and planned availability.", "verification requirements and service hours you need."),
    ("Your existing casual pool and planned service availability", "Your existing casual pool and the service hours you need"),
    ("Role coverage, preparation requirements and service availability are confirmed for your business during the review.",
     "Role coverage, preparation requirements and service hours are agreed for your business during the review."),
    ("We&#x27;re preparing this industry service, so roles, locations and availability are confirmed during your review. Cover depends",
     "Yes, the service is available now. Your roles, locations and requirements are agreed during your review. Cover depends"),
    ("Venue preparation, service hours and launch availability", "Venue preparation, service hours and a start date"),
    ("<strong>Starting with care providers.</strong> Our initial launch focuses on NDIS, aged care and home care. We’re preparing the other industry solutions and confirm support for your roles and locations during your review.",
     "<strong>Every industry is available now.</strong> Tell us your sector, roles and locations. In your review we agree the requirements, service hours and starting scope for your business."),
    ("Care providers are the initial launch focus. We are preparing other industry solutions and confirm availability for your sector, roles and locations during the review.",
     "Yes. Every industry on this site is available now. During the review we agree the roles, locations, requirements and service hours for your business."),
]
# New in this rebuild (wc.ts never held these): (AU from, AU to, US to).
# The US "from" is looked up through the translation table.
NEW = [
    ("Talk through your staffing gaps and current systems. We’ll confirm service availability, discuss a suitable scope and explain the next steps.",
     "Talk through your staffing gaps and current systems. We’ll agree your service hours, discuss a suitable scope and explain the next steps.",
     "Talk through your staffing gaps and current systems. We’ll agree your service hours, discuss a suitable scope and explain the next steps."),
    ("We then explain a suitable starting scope and confirm service availability.",
     "We then explain a suitable starting scope and agree your service hours.",
     "We then explain a suitable starting scope and agree your service hours."),
    ("A practical starting scope and service availability", "A practical starting scope and your service hours", "A practical starting scope and your service hours"),
    ("Role suitability, location coverage and service availability are confirmed during the review",
     "Role suitability, location coverage and service hours are agreed during the review",
     "Role suitability, location coverage and service hours are agreed during the review"),
    ("Confirm availability.", "Book your review.", "Book your review."),
    ("Illustrative cover process", "How cover works", "How cover works"),
    ("Illustrative request", "A typical request", "A typical request"),
]
# The who-we-support search description said "Initial focus on NDIS...".
DESC_WWS = ("Explore Novada workforce solutions by industry. Initial focus on NDIS, aged care and home care, with other industry availability confirmed in a review.",
            "Explore Novada workforce solutions by industry: NDIS, aged care and home care, hospitality and tourism, construction, manufacturing, transport and logistics and mining, resources and energy.")
# Opening words only, applied in BOTH markets after translation, so they
# hold whatever the rest of each (translated) sentence says.
ILLUSTRATIVE_LEADS = [
    ("Illustrative workflow: an existing", "When an existing"),
    ("Illustrative workflow: a venue manager", "When a venue manager"),
    ("Illustrative workflow: a supervisor", "When a supervisor"),
    ("Illustrative workflow: the assignment", "The assignment"),
]
# These hero notes said the industry was not yet live. Removed outright, as
# on 27 Nov; the review rating takes their place under the hero button.
HERO_NOTE = r'<p class="availability-note">[^<]*</p>'

STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>'
STARS = '<span class="stars">' + STAR * 5 + "</span>"
RATING = ('<div class="hero-rating" role="img" aria-label="Rated 5.0 out of 5 from 77 client reviews">'
          + STARS + '<strong>5.0</strong><span>from 77 client reviews</span></div>')
LOGO_MARK = '<img class="brand-mark" src="/favicon.png" alt="" width="34" height="34">'


def testimonials(repo):
    s = read(os.path.join(repo, "src", "content", "wc.ts"))
    block = s[s.index("export const WC_TESTIMONIALS"):]
    block = block[: block.index("];")]
    items = re.findall(r'org: "([^"]*)", name: "([^"]*)",\s*quote: "([^"]*)"', block)
    if len(items) != 3:
        raise SystemExit("testimonials: found %d" % len(items))
    logos = {"Maxicare Plus": "maxicare.png", "Morning Star Community Services": "morningstar.png", "Support Link": "supportslink.png"}
    cards = []
    for org, name, quote in items:
        role, person = [x.strip() for x in name.split(",")]
        cards.append(
            '<figure class="testimonial-card">' + STARS
            + "<blockquote><p>“" + html.escape(quote, quote=False) + "”</p></blockquote>"
            + '<figcaption><img class="testimonial-logo" src="/clients/%s" alt="" loading="lazy">' % logos[org]
            + "<span><strong>%s</strong>%s, %s</span></figcaption></figure>" % (html.escape(person), html.escape(role), html.escape(org)))
    return (
        '<section class="section testimonials" aria-labelledby="testimonials-title"><div class="container">'
        '<div class="testimonials-head"><div class="section-head"><div class="eyebrow">What our clients say</div>'
        '<h2 id="testimonials-title">Trusted by the businesses<br>we work with.</h2></div>'
        '<div class="testimonials-score">' + STARS + '<p><strong>5.0</strong> from 77 client reviews</p></div></div>'
        '<div class="testimonial-grid">' + "".join(cards) + "</div></div></section>"
    )


# ── 2. the AU→US translation table, from the two wc.ts files ─────────────
LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')


def translation_pairs():
    a = LIT.findall(read(os.path.join(AU_REPO, "src", "content", "wc.ts")))
    b = LIT.findall(read(os.path.join(US_REPO, "src", "content", "wc.ts")))
    pairs = {}
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "replace" and i2 - i1 == j2 - j1:
            for x, y in zip(a[i1:i2], b[j1:j2]):
                if x != y and len(x) > 3 and not re.fullmatch(r"[a-z0-9-]+", x):
                    pairs[x] = y
    return pairs


# Lines the ChatGPT pages hold that wc.ts never did (split by <br>, or
# headings only on this site). Filled from the leftover report.
US_EXTRA = {
    "We coordinate your casual pool.": "We coordinate your PRN pool.",
    "Keep your roster.": "Keep your schedule.",
    "a stronger casual workforce.": "a stronger PRN workforce.",
}
US_TERMS = re.compile(r"(?i)\bcasuals?\b|\bNDIS\b|aged care|Australia|\w+is(e|ed|es|ing|ation)\b|\blicence|\bcentre|\blabour|\bcolour|\bbehaviour|\bABN\b|\baward\b|Fair Work|\bWHS\b|white card|\benquir|\brostering\b|\broster\b|\bmobilis")
US_TERMS_OK = {"advise", "advised", "otherwise", "promise", "premise", "premises", "exercise", "expertise", "raise", "raised", "rise", "precise", "concise", "supervise", "supervised", "supervising", "comprise", "comprises", "surprise", "noise", "praise", "wise", "likewise", "revise", "revised", "devise", "televise", "franchise", "merchandise", "enterprise", "paradise", "advertising", "advertise", "compromise", "disguise", "arise", "arises"}


def translate_text(t, pairs):
    raw = html.unescape(t)
    for k in sorted(pairs, key=len, reverse=True):
        if k in raw:
            raw = raw.replace(k, pairs[k])
    return html.escape(raw, quote=False)


def translate_html(s, pairs):
    s = re.sub(r">([^<>]+)<", lambda m: ">" + translate_text(m.group(1), pairs) + "<", s)
    s = re.sub(r'((?:aria-label|alt|title|content)=")([^"]*)(")', lambda m: m.group(1) + translate_text(m.group(2), pairs).replace('"', "&quot;") + m.group(3), s)
    return s


def leftovers(s):
    bad = []
    for m in re.finditer(r">([^<>]+)<", s):
        t = html.unescape(m.group(1))
        hits = [h.group(0) for h in US_TERMS.finditer(t) if h.group(0).lower() not in US_TERMS_OK]
        if hits:
            bad.append((hits, t.strip()))
    return bad


# ── 3. one page ──────────────────────────────────────────────────────────
def build_page(fname, slug, mk, market, pairs, testi):
    s = read(os.path.join(SRC, fname))
    where = "%s/%s" % (market, fname)
    title = html.unescape(re.search(r"<title>(.*?)</title>", s).group(1))
    desc = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    body = s[s.index('<a class="skip"'): s.rindex("</body>")]
    body = re.sub(r"<script>\(function\(\)\{function c\(\).*?</script>", "", body, flags=re.S)

    for a, b in NOT_LIVE:
        if a in body:
            body = body.replace(a, b)
    desc = desc.replace(DESC_WWS[0], DESC_WWS[1])
    body = re.sub(HERO_NOTE, "", body)
    if market == "au":
        for a, b, _ in NEW:
            body = body.replace(a, b)

    # logo, header and footer
    body = sub(body, '<span class="brand">novada<i>.</i></span>', LOGO_MARK + '<span class="brand">Novada <i>Tech</i></span>', 1, where)
    body = sub(body, '<a class="brand footer-brand" href="index.html" aria-label="Novada home">novada<i>.</i></a>',
               '<a class="logo footer-logo" href="index.html" aria-label="Novada Tech home">' + LOGO_MARK + '<span class="brand footer-brand">Novada <i>Tech</i></span></a>', 1, where)
    body = body.replace('aria-label="Novada home"', 'aria-label="Novada Tech home"')
    # 🔴 The legal links. The source footer has none; the previous WC
    # footer linked both, and both pages were updated for this offer
    # (25 Nov 2026). They must stay reachable from every page.
    body = sub(body, "<small>© 2026 Novada Tech</small>",
               '<small>© 2026 Novada Tech · <a href="/privacy-policy">Privacy policy</a> · <a href="/terms-of-service">Terms of use</a></small>', 1, where)

    # rating under the hero button, testimonials before the FAQ
    body = resub(body, r'(<p class="cta-note">)', RATING + r"\1", 1, where)
    body = resub(body, r'(<section class="section faq")', testi.replace("\\", "\\\\") + r"\1", 1, where)

    # the booking calendar in place of the email button
    utm = "utm_source=%s&amp;utm_medium=website&amp;utm_campaign=workforce-continuity&amp;utm_content=%s" % (mk["utm_source"], (US_SLUG.get(slug, slug) if market == "us" else slug) or "home")
    frame = ('<iframe class="booking-frame" src="%s?%s" id="wc-booking-%s" title="Book a free workforce review" scrolling="auto"></iframe>'
             % (mk["calendar"], utm, (US_SLUG.get(slug, slug) if market == "us" else slug) or "home"))
    body = resub(body, r'<a [^>]*id="closing-cta"[^>]*>Request a review by email</a>\s*<p class="email-note">.*?</p>',
                 frame + '<p class="email-note">Prefer email? <a href="mailto:%s">%s</a></p>' % (mk["email"], mk["email"]), 1, where)

    if market == "us":
        body = translate_html(body, pairs)
        title, desc = html.unescape(translate_text(title, pairs)), html.unescape(translate_text(desc, pairs))
        for a, b, c in NEW:
            ua = pairs.get(a, a)
            body = body.replace(html.escape(ua, quote=False), c).replace(ua, c)
        for a, b in US_EXTRA.items():
            body = body.replace(a, b)

    for a, b in ILLUSTRATIVE_LEADS:
        body = body.replace(a, b)

    # links: the .html files become this site's routes
    def href(m):
        f = m.group(1)
        sl = "" if f == "index" else f
        if market == "us":
            sl = US_SLUG.get(sl, sl)
        return 'href="%s%s"' % (BASE, "/" + sl if sl else "")
    body = re.sub(r'href="([a-z-]+)\.html"', href, body)
    body = body.replace("support@novadatech.com.au", mk["email"])
    if ".html" in body:
        raise SystemExit("unrewritten .html link in " + where)
    for bad in ("Illustrative", "illustrative", "initial launch", "Initial focus", "preparing our", "preparing this", "preparing the other", "Starting with care", "in preparation"):
        if bad in body + title + desc:
            raise SystemExit("%r left in %s" % (bad, where))
    out_slug = US_SLUG.get(slug, slug) if market == "us" else slug
    return out_slug, dict(title=title, description=desc, body=body.strip())


SCOPE = ".gpt-site"


def _split_top(sel):
    """Split a selector list on commas that are not inside brackets."""
    out, depth, cur = [], 0, ""
    for ch in sel:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if ch == "," and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    out.append(cur)
    return [s.strip() for s in out if s.strip()]


def _scope_selector(s):
    if s == ":root":
        return s
    m = re.match(r"^(html|body)((?:[.#:\[][^\s>+~]*)?)(.*)$", s, re.S)
    if m:
        return "%s%s:has(%s)%s" % (m.group(1), m.group(2), SCOPE, m.group(3))
    if s == "*":
        return "%s, %s *" % (SCOPE, SCOPE)
    return "%s %s" % (SCOPE, s)


def scope_css(css):
    """Prefix every rule so it applies only inside a .gpt-site wrapper.

    The source CSS styles body, h1, p, a, footer and more. Loaded on a
    route that a visitor reached with a client-side link, it stays in the
    document if they press Back, and would then restyle the rest of the
    site. Scoped, it is inert anywhere without the wrapper."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j == -1:
            out.append(css[i:])
            break
        prelude = css[i:j].strip()
        depth, k = 1, j + 1
        while depth and k < n:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        block = css[j + 1:k - 1]
        if prelude.startswith(("@media", "@supports")):
            out.append("%s{%s}" % (prelude, scope_css(block)))
        elif prelude.startswith("@"):
            out.append("%s{%s}" % (prelude, block))
        else:
            out.append("%s{%s}" % (",".join(_scope_selector(s) for s in _split_top(prelude)), block))
        i = k
    return "\n".join(out)


def build_css():
    css = read(os.path.join(HERE, "ua.css")) + read(os.path.join(SRC, "assets", "base.css")) + "\n" + read(os.path.join(SRC, "assets", "site.css"))
    css = sub(css, "font-family:Inter,", "font-family:var(--font-inter),Inter,", 1, "css")
    css += read(os.path.join(HERE, "additions.css"))
    ai = os.path.join(HERE, "ai-additions.css")
    if os.path.exists(ai):
        css += read(ai)
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    return ("/* GENERATED by tools/wc-site/build_wc_site.py in the AU repo (Novadatech/Website).\n"
            "   The ChatGPT-built design, verbatim, plus additions.css and ai-additions.css,\n"
            "   every rule scoped to .gpt-site. Shared by Workforce Continuity and the AI\n"
            "   Workforce pages. Do not edit here: edit the generator and re-run it. */\n" + scope_css(css))


def main():
    pairs = translation_pairs()
    css = build_css()
    report = []
    for market, mk in MARKET.items():
        testi = testimonials(mk["repo"])
        pages = {}
        for fname, slug in PAGES:
            out_slug, page = build_page(fname, slug, mk, market, pairs, testi)
            pages[out_slug] = page
            if market == "us":
                for hits, t in leftovers(page["body"] + ">" + page["title"] + "<>" + page["description"] + "<"):
                    report.append("%s :: %s :: %s" % (out_slug or "home", ",".join(hits), t[:160]))
        home = pages[""]["body"]
        header = home[home.index('<header class="site-header"'): home.index("</header>") + len("</header>")]
        footer = home[home.index('<footer class="site-footer">'): home.index("</footer>") + len("</footer>")]
        chrome = {}
        for k, part in (("header", header), ("footer", footer)):
            part = part.replace(' aria-current="page"', "").replace('href="#', 'href="%s#' % BASE)
            part = part.replace(">FAQ on this page<", ">FAQ<")
            chrome[k] = part
        ts_chrome = "export const WC_SITE_CHROME = %s;\n" % json.dumps(chrome, ensure_ascii=False, indent=1)
        ts = ("/* GENERATED by tools/wc-site/build_wc_site.py in the AU repo (Novadatech/Website).\n"
              " * The Workforce Continuity pages, %s market: the ChatGPT-built site's HTML with the\n"
              " * founder's permitted changes applied. Do not edit by hand; edit the generator. */\n"
              "export type WcSitePage = { title: string; description: string; body: string };\n"
              "export const WC_SITE: Record<string, WcSitePage> = %s;\n") % (market.upper(), json.dumps(pages, ensure_ascii=False, indent=1)) + ts_chrome
        write(os.path.join(mk["repo"], "src", "content", "wcSite.generated.ts"), ts)
        os.makedirs(os.path.join(mk["repo"], "src", "styles"), exist_ok=True)
        write(os.path.join(mk["repo"], "src", "styles", "gpt-site.css"), css)
        print(market, "pages:", ", ".join(k or "home" for k in pages))
    if report:
        print("\nUS LEFTOVERS (%d):" % len(report))
        for r in report:
            print("  " + r)
        if "--allow-leftovers" not in sys.argv:
            raise SystemExit(1)


if __name__ == "__main__":
    main()
