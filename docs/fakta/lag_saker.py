#!/usr/bin/env python3
"""Creates one GitHub issue per act and status from docs/fakta/*.json, and writes the issue number back into each item.
Items that already have an "issue" are skipped, so it is safe to run again after adding a new act or new items.
Usage: python3 docs/fakta/lag_saker.py            (dry run: lists the issues it would create)
       python3 docs/fakta/lag_saker.py --create   (needs gh, logged in); then run lag_side.py"""
import json, os, re, subprocess, sys

FAKTA = os.path.dirname(os.path.abspath(__file__))
REPO_DIR = os.path.dirname(os.path.dirname(FAKTA))
sys.path.insert(0, FAKTA)
import lag_side as L  # noqa: E402

CREATE = '--create' in sys.argv
SAMISK = {'saf10_berekraft', 'saf10_sapmi', 'krle10_urfolk', 'krle10_sammenligning', 'nor10_tentamen'}
KINDS = {
    'åpen': ('åpne punkter', 'åpen',
             'Disse punktene er **ikke bekreftet**: de er forenklet, omdiskutert eller kilden sa ikke det samme. Finn en god kilde, rett spillet om nødvendig, og sett status til `faktasjekket`.'),
    'kontrollert': ('kontrollert av KI', 'kontrollert av KI',
                    'KI (Claude) hentet kilden, og den inneholder det sentrale ordet eller tallet. En person må lese kilden og bekrefte at påstanden i spillet er riktig og ikke misvisende, og så sette status til `faktasjekket`.'),
    'fiksjon': ('fiksjon', 'fiksjon',
                'Dette er oppdiktet. Sjekk at teksten i spillet ikke kan leses som fakta, og at fiksjonen ikke gir et feil bilde av virkeligheten. Sett status til `faktasjekket` når det er gjort (punktet står fortsatt som Fiksjon).'),
}


def line(it, grade, page):
    m = re.match(r'(.*?):(\d+)$', it.get('where', ''))
    src = f'[{it["where"].replace("content/", "")}]({L.REPO}/blob/main/game/{m.group(1)}#L{m.group(2)})' if m else it.get('where', '')
    ref = f'[kilde]({it["url"]})' if it.get('url') else 'ingen kilde'
    note = f'\n  > {it["note"]}' if it.get('note') else ''
    return (f'- [ ] [`{it["id"]}`](https://nyvik.no/docs/{page["file"]}#{it["id"]}) {it["statement"]}\n'
            f'  {ref} · {src}{note}')


def main():
    plan = []
    for key, page in L.PAGES.items():
        grade = page.get('grade', key)
        subject = f"{page.get('subject_name', page.get('subject'))} " if page.get('subject') else ''
        for act_id, title, lead in page['acts']:
            items = L.load(act_id)
            for kind, (what, label, intro) in KINDS.items():
                its = [it for it in items if L.category(it) == kind and not it.get('issue')]
                if not its:
                    continue
                labels = ['faktasjekk', f'{grade}. trinn', label] + (['samisk'] if act_id in SAMISK else []) + [page.get('subject', 'samfunnsfag')]
                t = f'Faktasjekk {subject}{grade}. trinn, {title}: {what} ({len(its)})'
                body = (f'**{subject[:1].upper() + subject[1:]}{grade}. trinn · {title}** ({lead}) · act id `{act_id}` · lista: `docs/fakta/{act_id}.json`\n\n'
                        f'{intro}\n\n'
                        + ('**Samisk innhold:** skal også gjennomgås av en samisk fagperson (se `docs/10trinn-samisk-faktasjekk.md`).\n\n' if act_id in SAMISK else '')
                        + 'Fremgangsmåte: [docs/faktasjekk.md](' + L.REPO + '/blob/main/docs/faktasjekk.md). '
                        f'Siden for lærere: https://nyvik.no/docs/{page["file"]}#{act_id}\n\n'
                        + '\n'.join(line(it, grade, page) for it in its))
                plan.append((act_id, t, labels, body, its))
    for act_id, t, labels, body, its in plan:
        print(t, labels, len(body))
        if not CREATE:
            continue
        args = ['gh', 'issue', 'create', '--title', t, '--body', body]
        for lb in labels:
            args += ['--label', lb]
        url = subprocess.run(args, cwd=REPO_DIR, check=True, capture_output=True, text=True).stdout.strip()
        num = int(url.rsplit('/', 1)[1])
        print('  ->', url)
        path = os.path.join(FAKTA, act_id + '.json')
        data = json.load(open(path, encoding='utf-8'))
        ids = {it['id'] for it in its}
        for it in data:
            if it['id'] in ids:
                it['issue'] = num
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write('\n')
    print(len(plan), 'issues')


if __name__ == '__main__':
    main()
