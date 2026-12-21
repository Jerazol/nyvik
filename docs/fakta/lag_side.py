#!/usr/bin/env python3
"""Builds docs/fakta-10trinn.html from the per-act fact lists in docs/fakta/<actid>.json.

Each act's builder lists every fact, concept and number the act teaches:
  [{ "quest", "where", "statement", "url", "status": "kontrollert"|"åpen", "note", "fiction" }]
Run from anywhere:  python3 docs/fakta/lag_side.py
"""
import html, json, os, re, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.dirname(HERE)
ACTS = [  # play order, as in game/js/acts.js
    ('saf10_velferd', 'Akt 1: Fellesskapet', 'Velferdsstaten · uke 34–41'),
    ('saf10_rettsstat', 'Akt 2: Rettsstaten', 'Rettssikkerhet og rettsstaten · uke 36–39'),
    ('saf10_berekraft', 'Akt 3: Storfjellet', 'Bærekraftig utvikling · uke 42–46'),
    ('saf10_sapmi', 'Akt 4: Sápmi', 'Urfolk, fornorskning og rettigheter · uke 46–01'),
]
e = html.escape


def style():
    """Same look as the 8th-grade page."""
    with open(os.path.join(DOCS, 'fakta-8trinn.html'), encoding='utf-8') as f:
        return re.search(r'<style>.*?</style>', f.read(), re.S).group(0)


def row(it):
    fic, ok = it.get('fiction'), it.get('status') == 'kontrollert'
    cls, badge = ('fiksjon', 'Fiksjon') if fic else ('ok', 'Kontrollert') if ok else ('open', 'Åpen – må faktasjekkes')
    note = f'<span class="note">{e(it["note"])}</span>' if it.get('note') else ''
    url = it.get('url') or ''
    link = f'<a href="{e(url)}">{e(re.sub(r"^https?://(www\.)?", "", url).rstrip("/"))}</a>' if url else '–'
    where = e(it.get('where', '')).replace('content/', '')
    return f'<tr class="{cls}"><td>{e(it["statement"])}{note}</td><td>{link}</td><td><span class="st {cls}">{badge}</span></td><td class="where">{where}</td></tr>'


def main():
    sections, counts, open_items, missing = [], {'ok': 0, 'open': 0, 'fiksjon': 0}, [], []
    for act_id, title, lead in ACTS:
        path = os.path.join(HERE, act_id + '.json')
        if not os.path.exists(path):
            missing.append(title)
            sections.append(f'<h2 id="{act_id}">{e(title)}</h2><div class="lead">{e(lead)}</div><p class="box">Faktalista for denne akten er ikke laget ennå.</p>')
            continue
        with open(path, encoding='utf-8') as f:
            items = json.load(f)
        quests = {}
        for it in items:
            quests.setdefault(it.get('quest') or 'Generelt', []).append(it)
            k = 'fiksjon' if it.get('fiction') else 'ok' if it.get('status') == 'kontrollert' else 'open'
            counts[k] += 1
            if k == 'open':
                open_items.append((title, it))
        parts = [f'<h2 id="{act_id}">{e(title)}</h2><div class="lead">{e(lead)}</div>']
        for q, its in quests.items():
            parts.append(f'<h3>{e(q)}</h3><table><tr><th style="width:52%">Det spillet lærer bort</th><th>Referanse</th><th>Status</th><th>I spillet</th></tr>')
            parts += [row(it) for it in its]
            parts.append('</table>')
        sections.append('\n'.join(parts))

    today = datetime.date.today()
    nav = ''.join(f'<a href="#{a}">{e(t)}</a>' for a, t, _ in ACTS) + '<a href="#apne">Åpne punkter</a>'
    open_list = ''.join(f'<li><b>{e(t)}</b> – {e(it["statement"])}' + (f' <span class="note" style="display:inline">({e(it["note"])})</span>' if it.get('note') else '') + '</li>' for t, it in open_items)
    out = f'''<!DOCTYPE html><html lang="no"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="only light"><title>Nyvik 10. trinn – fakta, begreper og kilder</title>{style()}</head><body><main>
<div class="kick">Nyvik · samfunnsfag · 10. trinn</div><h1>Fakta, begreper og kilder i spillet</h1>
<p class="lead">Oversikt over alt spillet lærer bort på 10. trinn: begrepene i Begrepsboka, faktapåstandene i oppdragene og tidsglimtene, og hva som er oppdiktet. Hvert punkt har en ekstern referanse. Lenkene er ment som et utgangspunkt for lærere – ikke som en fullstendig kildeliste.</p>
<p class="lead">Sist bygd: {today.day}. {['januar','februar','mars','april','mai','juni','juli','august','september','oktober','november','desember'][today.month-1]} {today.year}. <b>Kontrollert</b> betyr at referansesiden ble hentet og inneholder det sentrale ordet eller tallet i påstanden. <b>Åpen – må faktasjekkes</b> betyr at påstanden ikke kunne bekreftes, er forenklet eller er omdiskutert. <b>Fiksjon</b> er oppdiktede deler av fortellingen.</p>
<div class="box fix"><b>Samisk innhold må gjennomgås.</b> Alt som handler om samisk språk, kultur, reindrift og historie (særlig Akt 3 og Akt 4) skal kontrolleres av en samisk fagperson før det tas i bruk i klassen. Se også sjekklista i <code>docs/10trinn-samisk-faktasjekk.md</code>.</div>
<div class="sum"><span class="st ok">Kontrollert: {counts["ok"]}</span><span class="st open">Åpen – må faktasjekkes: {counts["open"]}</span><span class="st fiksjon">Fiksjon: {counts["fiksjon"]}</span></div>
<nav>{nav}</nav>
{"".join(f'<p class="box">Mangler faktaliste: {e(m)}</p>' for m in missing)}
{chr(10).join(sections)}
<h2 id="apne">Åpne punkter som må faktasjekkes ({counts["open"]})</h2>
<ul class="quiz">{open_list or '<li>Ingen.</li>'}</ul>
</main></body></html>
'''
    with open(os.path.join(DOCS, 'fakta-10trinn.html'), 'w', encoding='utf-8') as f:
        f.write(out)
    print('fakta-10trinn.html:', counts, 'missing:', missing)


if __name__ == '__main__':
    main()
