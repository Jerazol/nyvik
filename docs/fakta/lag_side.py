#!/usr/bin/env python3
"""Builds docs/fakta-8trinn.html, docs/fakta-10trinn.html (samfunnsfag) and docs/fakta-naturfag-8trinn.html
from the per-act fact lists in docs/fakta/<actid>.json.

Each item:
  { "id": "f10-1-07",            stable id, also the anchor on the page and the key in the GitHub issues
    "quest", "where", "statement", "url", "note",
    "status": "faktasjekket" | "kontrollert" | "åpen",
    "fiction": true|false,
    "url"                        may be empty: the page then says «Mangler kilde» (never leave out that a source is missing)
    "more_urls": [...]           optional extra sources, listed under the first
    "checked_by", "checked_on",  only for "faktasjekket": who checked it (a name or role) and the date (YYYY-MM-DD)
    "issue": 12 }                the GitHub issue that tracks the item, if any

The four categories on the page:
  Faktasjekket       – status "faktasjekket": a person has checked it against the source
  Kontrollert av KI  – status "kontrollert": Claude fetched the source, and it contains the key word or number
  Åpen               – status "åpen": not confirmed, simplified or disputed; must be fact-checked
  Fiksjon            – fiction: true; made up for the story (overrides the status)

Run from anywhere:  python3 docs/fakta/lag_side.py
Workflow: see docs/faktasjekk.md.
"""
import html, json, os, re, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.dirname(HERE)
REPO = 'https://github.com/Jerazol/nyvik'
e = html.escape

PAGES = {
    8: {
        'file': 'fakta-8trinn.html',
        'acts': [  # play order, as in game/js/acts.js
            ('akt1', 'Akt I: Flokken', 'Identitet og fellesskap'),
            ('akt2', 'Akt II: Bygda', 'Sammen i samfunn'),
            ('akt3', 'Akt III: Tinget', 'Hvordan styres Norge'),
            ('akt4', 'Akt IV: Nettet', 'Kildekritikk og digital bevissthet'),
        ],
        'intro': 'Oversikt over alt spillet lærer bort i akt I–IV: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og svarene spillet regner som riktige.',
        'before': '8trinn_rettet.html',  # extra fragments, kept by hand
        'after': '8trinn_fasit.html',
        'after_nav': ('fasit', 'Fasit i spillet'),
        'notice': '',
    },
    10: {
        'file': 'fakta-10trinn.html',
        'acts': [
            ('saf10_velferd', 'Akt 1: Fellesskapet', 'Velferdsstaten · uke 34–41'),
            ('saf10_rettsstat', 'Akt 2: Rettsstaten', 'Rettssikkerhet og rettsstaten · uke 36–39'),
            ('saf10_berekraft', 'Akt 3: Storfjellet', 'Bærekraftig utvikling · uke 42–46'),
            ('saf10_sapmi', 'Akt 4: Sápmi', 'Urfolk, fornorskning og rettigheter · uke 46–01'),
        ],
        'intro': 'Oversikt over alt spillet lærer bort på 10. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet.',
        'before': None,
        'after': None,
        'after_nav': None,
        'notice': '<div class="box fix"><b>Samisk innhold må gjennomgås.</b> Alt som handler om samisk språk, kultur, reindrift og historie (særlig Akt 3 og Akt 4) skal kontrolleres av en samisk fagperson før det tas i bruk i klassen. Se også sjekklista i <code>docs/10trinn-samisk-faktasjekk.md</code>.</div>',
    },
    'nat8': {
        'grade': 8, 'subject': 'naturfag',
        'file': 'fakta-naturfag-8trinn.html',
        'acts': [
            ('nat8_tjernet', 'Akt 1: Myrtjernet', 'Levende natur · uke 36–42'),
            ('nat8_forskar', 'Akt 2: Forskarlaget', 'Forskning, forsøk og sikkerhet · uke 43–51'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i naturfag på 8. trinn: faktapåstandene i oppdragene og tidsglimtene, tall som er laget av modeller, og hva som er oppdiktet.',
        'before': None,
        'after': None,
        'after_nav': None,
        'notice': '<div class="box fix"><b>Samisk innhold må gjennomgås.</b> Tidsglimtet «Snø og beite» (nordsamiske ord om snø og beite) er et utkast og skal kontrolleres av en samisk fagperson før det tas i bruk i klassen.</div>',
    },
    'nat10': {
        'grade': 10, 'subject': 'naturfag',
        'file': 'fakta-naturfag-10trinn.html',
        'acts': [
            ('nat10_jorda', 'Akt 1: Jorda', 'Universet og platetektonikk · uke 34–39'),
            ('nat10_arven', 'Akt 2: Arven', 'Genetikk · uke 41–46'),
            ('nat10_evolusjon', 'Akt 3: Slektstreet', 'Evolusjon · uke 47–50'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i naturfag på 10. trinn: faktapåstandene i oppdragene og tidsglimtene, tall som er laget av modeller, og hva som er oppdiktet.',
        'before': None,
        'after': None,
        'after_nav': None,
        'notice': '<div class="box fix"><b>Modeller er forenklinger.</b> Ballongmodellen, platesimulatoren, krysningene med kaniner og seleksjonsspillet er modeller. Tallene de gir, er ikke målinger. Se merknadene ved hver påstand.</div>',
    },
    'krle8': {
        'grade': 8, 'subject': 'krle', 'subject_name': 'KRLE',
        'file': 'fakta-krle-8trinn.html',
        'acts': [
            ('krle8_undring', 'Akt I: Undringa', 'Filosofi og Sokrates · uke 36–37'),
            ('krle8_identitet', 'Akt II: Hvem er jeg?', 'Identitet, livssyn og eksistensielle spørsmål · uke 38–44'),
            ('krle8_jodedom', 'Akt III: Pakta', 'Jødedommen · uke 45–48'),
            ('krle8_minnet', 'Akt IV: Minnet', 'Antisemittisme og Holocaust · uke 47–51 · låst til læreren åpner den'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i KRLE på 8. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet.',
        'before': None, 'after': None, 'after_nav': None,
        'notice': '<div class="box fix"><b>Les før bruk.</b> Akt IV (Minnet) handler om Holocaust og er låst til læreren åpner den. Les gjennom akten først. Det jødiske innholdet bør leses av en jødisk fagperson eller menighet før det tas i bruk.</div>',
    },
    'krle10': {
        'grade': 10, 'subject': 'krle', 'subject_name': 'KRLE',
        'file': 'fakta-krle-10trinn.html',
        'acts': [
            ('krle10_urfolk', 'Akt 1: Det hellige landskapet', 'Urfolksreligioner og samisk religion · uke 34–39'),
            ('krle10_hinduisme', 'Akt 2: Mange veier', 'Hinduismen · uke 43–46'),
            ('krle10_sammenligning', 'Akt 3: Lysfestene', 'Sammenligning av religioner og livssyn · uke 47–01'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i KRLE på 10. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet.',
        'before': None, 'after': None, 'after_nav': None,
        'notice': '<div class="box fix"><b>Må leses av fagpersoner innenfra.</b> Det samiske innholdet (Akt 1 og Akt 3) skal kontrolleres av en samisk fagperson, og intervjuene og beskrivelsene av hinduisme, kristendom, jødedom og livssynshumanisme bør leses av noen fra hver tradisjon, før det tas i bruk i klassen.</div>',
    },
    'nor8': {
        'grade': 8, 'subject': 'norsk', 'subject_name': 'norsk',
        'file': 'fakta-norsk-8trinn.html',
        'acts': [
            ('nor8_biblioteket', 'Akt 1: Biblioteket', 'Lesing, sjangrer og målformer · uke 36–39'),
            ('nor8_manuset', 'Akt 2: Manuset', 'Muntlig fortelling og eldre tekster · uke 41–42'),
            ('nor8_verkstedet', 'Akt 3: Skriveverkstedet', 'Fortellerteknikk og skriving · uke 43–46'),
            ('nor8_sistesiden', 'Akt 4: Den siste siden', 'Slutter, revisjon og bokprat · uke 47–51'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i norsk på 8. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet. Tekstene i spillet er skrevet for spillet.',
        'before': None, 'after': None, 'after_nav': None,
        'notice': '<div class="box fix"><b>Tekstene er nye.</b> Alle fortellinger og sakprosatekster i spillet er skrevet for spillet og bør leses av læreren før bruk. Ordparene bokmål–nynorsk bør gjennomgås av en som skriver nynorsk til daglig.</div>',
    },
    'nor10': {
        'grade': 10, 'subject': 'norsk', 'subject_name': 'norsk',
        'file': 'fakta-norsk-10trinn.html',
        'acts': [
            ('nor10_overflaten', 'Akt 1: Under overflaten', 'Novelleanalyse og skoleavis · uke 34–39'),
            ('nor10_smia', 'Akt 2: Smia', 'Nynorsk grammatikk · uke 38–42'),
            ('nor10_malstriden', 'Akt 3: Målstriden', 'Dialekter, språkhistorie og argumentasjon · uke 41–44'),
            ('nor10_tentamen', 'Akt 4: Tentamen', 'Analyse, sidemål og fagsamtale · uke 44–01'),
        ],
        'intro': 'Oversikt over det spillet lærer bort i norsk på 10. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet. Tekstene i spillet er skrevet for spillet.',
        'before': None, 'after': None, 'after_nav': None,
        'notice': '<div class="box fix"><b>Dialekter og samisk må gjennomgås.</b> Dialektreplikkene i Akt 3 bør leses av noen som snakker hver dialekt, og det samiske innholdet i Akt 4 skal kontrolleres av en samisk fagperson før det tas i bruk i klassen.</div>',
    },
}

# key, css class, badge text, explanation
CATS = [
    ('faktasjekket', 'human', 'Faktasjekket', 'en person har kontrollert påstanden mot kilden.'),
    ('kontrollert', 'ok', 'Kontrollert av KI', 'KI (Claude) hentet referansesiden, og den inneholder det sentrale ordet eller tallet i påstanden. Bør faktasjekkes av en person.'),
    ('åpen', 'open', 'Åpen – må faktasjekkes', 'påstanden kunne ikke bekreftes, er forenklet eller er omdiskutert.'),
    ('fiksjon', 'fiksjon', 'Fiksjon', 'oppdiktede deler av fortellingen.'),
]
CAT = {k: (cls, badge) for k, cls, badge, _ in CATS}
MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember']

STYLE = '''<style>
:root { --ink:#1d2433; --paper:#fbf8f1; --line:#e4dac2; --human:#1f5e8a; --ok:#2f7a4c; --open:#b3471f; --fic:#5b6b8c; --muted:#6a6355; }
* { box-sizing: border-box; }
body { margin: 0; font: 16px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif; color: var(--ink); background: var(--paper); }
main { max-width: 980px; margin: 0 auto; padding: 28px 22px 60px; }
h1 { font-size: 30px; margin: 4px 0 6px; } h2 { margin: 34px 0 4px; font-size: 24px; border-bottom: 3px solid var(--line); padding-bottom: 4px; }
h3 { margin: 22px 0 8px; font-size: 17px; color: #4a3f2a; } .kick { color: #c8553d; font-weight: 800; letter-spacing: .12em; font-size: 12px; text-transform: uppercase; }
.lead { color: var(--muted); } .sum { display: flex; gap: 10px; flex-wrap: wrap; margin: 14px 0; }
.sum span { padding: 6px 12px; border-radius: 99px; font-weight: 700; font-size: 14px; }
dl.cats { display: grid; grid-template-columns: max-content 1fr; gap: 6px 12px; margin: 10px 0 16px; font-size: 14.5px; } dl.cats dd { margin: 0; color: var(--muted); }
table { width: 100%; border-collapse: collapse; margin: 6px 0 10px; font-size: 14.5px; }
th, td { text-align: left; vertical-align: top; padding: 8px 10px; border-bottom: 1px solid var(--line); }
th { font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
td.where { white-space: nowrap; font-family: ui-monospace, monospace; font-size: 12px; color: var(--muted); }
td.where a { color: var(--muted); } .id { font-family: ui-monospace, monospace; font-size: 11px; color: var(--muted); }
.st { display: inline-block; padding: 2px 9px; border-radius: 99px; font-weight: 700; font-size: 12px; white-space: nowrap; }
.st.human { background: #d6e7f5; color: var(--human); border: 1px solid #8fb6d6; }
.st.ok { background: #dcefe2; color: var(--ok); } .st.open { background: #fde3d6; color: var(--open); border: 1px solid #e9a283; }
.st.fiksjon { background: #e3e8f3; color: var(--fic); }
.nosrc { color: var(--open); font-size: 13px; } tr.open td { background: #fff6f1; } tr:target td { outline: 2px solid #c8553d; outline-offset: -2px; }
.note { display: block; color: var(--muted); font-size: 13px; margin-top: 3px; }
.box { background: #fff; border: 2px solid var(--line); border-radius: 12px; padding: 12px 16px; margin: 14px 0; }
.box.fix { border-color: #e9a283; background: #fff6f1; }
.quiz li { margin: 4px 0; } .quiz .a { color: var(--ok); font-weight: 600; }
a { color: #2d5f9a; } nav a { margin-right: 12px; }
@media (max-width: 640px) { td.where { white-space: normal; word-break: break-all; } }
@media print { body { background: #fff; font-size: 12px; } main { max-width: none; padding: 0; } tr { page-break-inside: avoid; } h2 { page-break-before: always; } nav { display: none; } a { color: inherit; } }
</style>'''


def category(it):
    if it.get('fiction'):
        return 'fiksjon'
    return it.get('status') if it.get('status') in CAT else 'åpen'


def no_source(it):
    """A claim (not fiction) without a source link."""
    return category(it) != 'fiksjon' and not it.get('url')


def warn(act_id, items):
    """Unknown statuses are shown as «Åpen»; say so, so that they are corrected in the list."""
    for it in items:
        if it.get('status') not in ('faktasjekket', 'kontrollert', 'åpen', 'fiksjon'):
            print(f'  ADVARSEL {act_id} {it["id"]}: ukjent status «{it.get("status")}» vises som «Åpen»', file=sys.stderr)
        if category(it) == 'kontrollert' and not it.get('url'):
            print(f'  ADVARSEL {act_id} {it["id"]}: «kontrollert» uten kilde', file=sys.stderr)


def src_link(where):
    """content/akt1/begreper.js:14 -> link to the line on GitHub."""
    m = re.match(r'(.*?):(\d+)$', where or '')
    path, line = (m.group(1), m.group(2)) if m else (where, None)
    if not path:
        return ''
    short = e(where.replace('content/', ''))
    return f'<a href="{REPO}/blob/main/game/{e(path)}' + (f'#L{line}' if line else '') + f'">{short}</a>'


def row(it):
    cat = category(it)
    cls, badge = CAT[cat]
    notes = [e(it['note'])] if it.get('note') else []
    if cat == 'faktasjekket' and it.get('checked_by'):
        notes.append(f'Faktasjekket av {e(it["checked_by"])}' + (f' ({e(it["checked_on"])})' if it.get('checked_on') else '') + '.')
    note = f'<span class="note">{" ".join(notes)}</span>' if notes else ''
    url = it.get('url') or ''
    anchor = lambda u: f'<a href="{e(u)}">{e(re.sub(r"^https?://(www\.)?", "", u).rstrip("/"))}</a>'
    link = anchor(url) if url else ('<b class="nosrc">Mangler kilde</b>' if no_source(it) else '–')
    if url and it.get('more_urls'): link += ''.join('<br>' + anchor(u) for u in it['more_urls'])
    issue = f' <a class="id" href="{REPO}/issues/{it["issue"]}">#{it["issue"]}</a>' if it.get('issue') else ''
    return (f'<tr id="{e(it["id"])}" class="{cls}"><td>{e(it["statement"])}{note}</td><td>{link}</td>'
            f'<td><span class="st {cls}">{badge}</span><br><span class="id">{e(it["id"])}</span>{issue}</td>'
            f'<td class="where">{src_link(it.get("where"))}</td></tr>')


def load(act_id):
    path = os.path.join(HERE, act_id + '.json')
    if not os.path.exists(path):
        return None
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def fragment(name):
    if not name:
        return ''
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read()


def build(key, page):
    grade, label = page.get('grade', key), page.get('subject', 'samfunnsfag')
    subject = page.get('subject_name', label)
    sections, missing, open_items = [], [], []
    counts = {k: 0 for k, *_ in CATS}
    first_id, unsourced = None, 0
    for act_id, title, lead in page['acts']:
        items = load(act_id)
        if items is None:
            missing.append(title)
            sections.append(f'<h2 id="{act_id}">{e(title)}</h2><div class="lead">{e(lead)}</div><p class="box">Faktalista for denne akten er ikke laget ennå.</p>')
            continue
        warn(act_id, items)
        unsourced += sum(map(no_source, items))
        quests = {}
        for it in items:
            first_id = first_id or it['id']
            quests.setdefault(it.get('quest') or 'Generelt', []).append(it)
            counts[category(it)] += 1
            if category(it) == 'åpen':
                open_items.append((title, it))
        parts = [f'<h2 id="{act_id}">{e(title)}</h2><div class="lead">{e(lead)}</div>']
        for q, its in quests.items():
            parts.append(f'<h3>{e(q)}</h3><table><tr><th style="width:52%">Det spillet lærer bort</th><th>Referanse</th><th>Status</th><th>I spillet</th></tr>')
            parts += [row(it) for it in its]
            parts.append('</table>')
        sections.append('\n'.join(parts))

    today = datetime.date.today()
    nav = ''.join(f'<a href="#{a}">{e(t)}</a>' for a, t, _ in page['acts'])
    if page['after_nav']:
        nav += f'<a href="#{page["after_nav"][0]}">{e(page["after_nav"][1])}</a>'
    nav += '<a href="#apne">Åpne punkter</a>'
    sums = ''.join(f'<span class="st {cls}">{badge}: {counts[k]}</span>' for k, cls, badge, _ in CATS)
    sums += f'<span class="st open">Mangler kilde: {unsourced}</span>'
    cats = ''.join(f'<dt><span class="st {cls}">{badge}</span></dt><dd>{e(text[0].upper() + text[1:])}</dd>' for k, cls, badge, text in CATS)
    open_list = ''.join(f'<li><a class="id" href="#{e(it["id"])}">{e(it["id"])}</a> <b>{e(t)}</b> – {e(it["statement"])}'
                        + (f' <span class="note" style="display:inline">({e(it["note"])})</span>' if it.get('note') else '') + '</li>' for t, it in open_items)
    issues = f'{REPO}/issues?q=is%3Aissue+label%3Afaktasjekk+label%3A{label}+label%3A%22{grade}.+trinn%22'
    out = f'''<!DOCTYPE html><html lang="no"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="only light"><title>Nyvik {subject} {grade}. trinn – fakta, begreper og kilder</title>
{STYLE}</head><body><main>
<div class="kick">Nyvik · {subject} · {grade}. trinn</div><h1>Fakta, begreper og kilder i spillet</h1>
<p class="lead">{e(page["intro"])} Punkter merket «Mangler kilde» har ingen referanse ennå. Lenkene er ment som et utgangspunkt for lærere – ikke som en fullstendig kildeliste.</p>
<p class="lead">Sist bygd: {today.day}. {MONTHS[today.month - 1]} {today.year}. Hvert punkt har én av fire statuser:</p>
<dl class="cats">{cats}</dl>
<p class="lead">Faktasjekken følges opp i <a href="{issues}">sakene merket «faktasjekk» på GitHub</a>. Har du funnet en feil? Opprett en sak og oppgi id-en til punktet (f.eks. <span class="id">{e(first_id or "")}</span>).</p>
{page["notice"]}
<div class="sum">{sums}</div>
<nav>{nav}</nav>
{"".join(f'<p class="box">Mangler faktaliste: {e(m)}</p>' for m in missing)}
{fragment(page["before"])}
{chr(10).join(sections)}
{fragment(page["after"])}
<h2 id="apne">Åpne punkter som må faktasjekkes ({counts["åpen"]})</h2>
<ul class="quiz">{open_list or '<li>Ingen.</li>'}</ul>
<p class="lead" style="margin-top:30px">Laget for læreres gjennomgang. Ukene ved hver akt følger periodeplanene spillet er laget etter. De er en antakelse for andre skoler: Tilpass dem til din egen plan.</p>
</main></body></html>
'''
    with open(os.path.join(DOCS, page['file']), 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'{page["file"]}:', counts, 'uten kilde:', unsourced, 'missing:', missing)


if __name__ == '__main__':
    for grade, page in PAGES.items():
        build(grade, page)
