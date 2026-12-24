# Nyvik – norsk (developer notes)

The norsk track has four acts for 8th grade (the writing club at Nyvik bibliotek and the manuscript «Lykta») and
four for 10th grade (the school paper «Skuleavisa»). The plan, the competence aims and the fact-check list are in
`docs/norsk-plan.md`; the shared engine (acts, quests, rooms, dialogue, saving) is described in `game/README.md`.
Every act is still a draft.

## Shared pieces

The norsk track has its own foundation, loaded on demand from `js/ui/nor/`. All the texts the pupil reads are
written for the game (`content/nor/tekster/`, see the README there). The game checks only what it can check
honestly, without AI: length, sentences, subject terms, copying, quotes, capital letters, connectives, sentence
openings and word forms from the other written standard. Quality and interpretation are up to the pupil and the
teacher.

### The foundation (API)

All the modules run in the dialogue with `ui.custom(by, kind, ctx => runX({ ...ctx, task }))`. Each module sets
`window.__solve` so the tests can play them.

| File | API | Returns |
|---|---|---|
| `js/ui/nor/leser.js` | `runLeser(ctx)`; task `{ text, mode: 'les'\|'forlesing', prompt, mark: { unit: 'word'\|'sentence', explain, hint, cats: [{ id, label, color, need, accept }] }, note: { prompt, min, question, auto }, doneLabel }`; `plainText(text)` → all the sentences as one string | `{ first, marks, right, note, pages }` |
| `js/ui/nor/verksted.js` | `runVerksted(ctx)`; `runChecks(task, text)` → `{ id: { ok, note } }`. Task `{ prompt, brief, standard, words, sentences, paragraphs, concepts, keywords, source, quote, dialogue, capitals, openings, counter, connectives, ticks, peers, model, auto }` | `{ text, checks, ticks, allOk, words }` |
| `js/ui/nor/rekke.js` | `runRekke(ctx)`; task `{ prompt, items, check, curve: { climax }, wrong, done }` (order and tension curve) | `{ order, first, levels }` |
| `js/ui/nor/scena.js` | `runScena(ctx)`; task `{ prompt, topicLabel, topics, other, audiences, fit, openings, points, endings, devices, minutes, cardTitle }` (plan an oral talk; a cue card to download) | `{ topic, audience, opening, points, ending, devices, first, card: { title, lines } }` |
| `js/ui/nor/vol.js` | `runVol(ctx)`; task `{ phase: 'for', topic, prompt, vHint, oHint, auto }` or `{ phase: 'etter', prompt, v, o, learned: { options, right }, answered }` | `{ v, o }` / `{ v, o, l, first, answered }` |
| `js/ui/nor/tankekart.js` | `runTankekart(ctx)`; task `{ prompt, centre, branches, words, minPer, suggest }` | `{ map }` |
| `js/ui/nor/lesemaate.js` | `runLesemaate(ctx)`; task `{ prompt, ways, items: [{ key, task, accept, explain }] }`, plus `texts` (`{ key: { title, byline, genre, lines } }`) | `{ first, picks }` |
| `js/ui/nor/nor_ui.js` | Shared: `style`, `wide(on)`, `autoSwitch()`, `say`, `choice(ctx, A, holder, step)`, `next`, `download(name, html)`, `esc`, `words`, `sentences`, `norm`, `runChoice(ctx)` (one choice as its own step, `{ pick, first }`) | |
| `js/ui/nor/skrivemappa.js` | `addToMappa(G, key, { title, prompt, text, checks, ticks })`, `addCard(G, key, { title, lines })`, `buildMappa(G, name)` → HTML, `exportMappa(G, name)` → downloads `skrivemappa-<akt>.html` | |
| `js/ui/nor/hovedmal.js` | `getHovedmal()` → `'nb'\|'nn'` (localStorage `nyvik-nor-hovedmal`), `sidemal()`, `ensureHovedmal(G)` | |
| `js/core/malform.js` | `checkStandard(text, 'nb'\|'nn')` → `[{ word, hint }]`, built on `content/nor/ordpar.js` (word pairs, plus forms allowed in both standards, listed in both columns; a word found in both columns is never marked) | |
| `js/core/lang.js` | `lintContent` skips objects with `nolint: true` or with a `lang` other than `nb`/`nn` (old spelling, dialect, Sami) | |
| `js/world/nor_rooms.js` | `buildInterior(G, 'bibliotek')`: Nyvik bibliotek inside (ORIGIN 460, −560). Spots: `skranke`, `tralla`, `lesekrok`, `scene`, `arkiv`, `ut_bibliotek`; `room.at`, `room.lykta(on)` | |
| `js/world/nor_by.js` | Additions to today's Nyvik: signs, the «STENGT» notice, a container and the book bus; the spots `bibliotek` (the door) and `bokbuss`; `BUS` | |

Text format (`content/nor/tekster/`): `{ id, title, byline, by, genre, kind, standard, words, aims, pages: [[ { h }, { pic, cap }, { p: [[sid, 'Setning.']], intro } ]] }`.
A text is written in the standard of the family of `by`. Each act's `content/<dir>/tekster.js` gathers its texts
so the language check reads them.

### The Skuleavisa editorial office (`js/world/nor_skuleavisa.js`)

Built with 10. trinn, Akt 1 and shared by the 10th-grade acts. Use it in an act like this:

```js
addon: () => import('../../world/nor_skuleavisa.js'),               // poster «SKULEAVISA» by the school door
rooms: { skuleavisa: () => import('../../world/nor_skuleavisa.js') }, // the office (buildInterior)
```

- The door outside is the town's spot `skole`; the door inside is the spot `ut_skuleavisa`. Interior ORIGIN
  (780, −560), 13 × 10 m. About 34 draw calls on Lav inside.
- Spots:
  - `red_tavle` – the whiteboard, west wall
  - `red_sofa` – the sofa corner, south-west
  - `red_pult` – the four desks, centre
  - `red_oppslag` – the pinboard with the front page, north wall
  - `red_skrivar` – the printer, east
  - `ut_skuleavisa`
- `room.at` holds local `[x, z]` positions: `viken`, `tavle`, `sofa`, `sofa2`, `pult1..pult4`, `oppslag`,
  `skrivar`, `dor`.
- `room.place(id, lx, lz, faceX, faceZ)` places a cast member.
- `room.board(title, sub)` redraws the whiteboard.
- `room.front(head, lines[], kicker = 'SKULEAVISA · NR. 1')` redraws the front page on the pinboard. Use it to show
  each act's issue.
- `room.world(lx, lz)`, `room.contains(x, z)`, `room.spawn`.
- The helpers in `js/quests/nor10/overflaten/rom.js` can be copied:
  - `outside` / `inside` / `door` / `doorWants` / `doorLabel` / `viaDoor` / `restore` for going in and out;
  - `run(G, by, 'leser'|'verksted'|'rekke'|'valg', task)` and `write(G, by, key, title, task)` (the pupil's
    hovedmål, plus Skrivemappa).

## 8. trinn, Akt 1 – Biblioteket (reading and reading strategies, weeks 36–39) · draft

`nor8_biblioteket`. The library is closed for renovation, but the librarian Ragna Lunde (nynorsk) lets the writing
club in.

1. **Første blikk:** pre-reading (førlesing) of Ragna's «Hundre år med bøker i Nyvik» (nn), two guesses, then read
   the whole text.
2. **Midt i teksten:** VØL before reading, Viken's «Hvorfor glemmer vi det vi leser?» (nb) with five keywords and a
   question in the margin, the word «gjenkalle» from its context, then VØL after reading.
3. **Etterpå:** a summary in Skriveverkstedet (own words, three of your keywords) with two stars and a wish from
   Tiril and Kaja; a mind map with Kaja.
4. **Riktig verktøy:** at the book bus, choose a way of reading for four texts (a timetable, a recipe, a short-story
   extract, a textbook page); three sentences to Petter.
5. **Hobbykvelden:** plan a talk about your hobby in Scena and get a cue card. In the archive you find the
   manuscript «Lykta» (around 1920, no name). At the end you can download Skrivemappa.

Deep dives: Runene, Bokbussen and Hjernen som leser. Facts: `docs/fakta/nor8_biblioteket.json` (`n8n-1-01` to
`n8n-1-19`). Practice: `index.html?ove=nor8_biblioteket`.

## 8. trinn, Akt 2 – Manuset (fiction, non-fiction and structure, weeks 41–42) · draft

`nor8_manuset`. The writing club has moved down to the archive cellar under Nyvik bibliotek while the library is
being painted. The pupil:
- tells fiction from non-fiction;
- puts the loose pages of the 1920 manuscript «Lykta» in order on a tension curve;
- goes through the law stone into the story world: Nyvik around 1920, a stormy evening by the boathouse;
- compares the story with a 1920 news item about the same storm;
- plans their own story (person, place, problem) for Akt 3.

### Files

| File | What |
|---|---|
| `js/acts/nor/nor8_manuset.js` | Act registry (`next: 'nor8_verkstedet'`, `draft: true`). |
| `js/world/nor_manuset.js` | Act addon, described below. |
| `js/world/nor_manuset_rom.js` | Archive cellar interior, described below. |
| `js/quests/nor8/manuset/rom.js` | Shared helpers: `outside/atStone/inside/only`, `goIn/goOut/door/doorWants/doorLabel/viaDoor`, `story(G, on)`, `run(G, by, kind, task)` for leser / verksted / rekke / valg. |
| `js/quests/nor8/manuset/q1_skjonn.js` … `q4_tostormer.js` | The four quests. |
| `content/nor8/manuset/` | `folk`, `begreper` (GOALS and 11 terms), `tekster` (gathers the texts for the lint), `q1_skjonn` … `q4_tostormer`, `tidsglimt` (`eventyr`, `rettskriving`). |
| `content/nor/tekster/nor8_lykta.js` | «Lykta», described below. |
| `content/nor/tekster/nor8_manuset_avis.js` | «Uveir over fjorden», «Nyvik Tidende», Tuesday 19 October 1920 (invented, `lang: 'gammel'`). |
| `docs/fakta/nor8_manuset.json` | n8n-2-01 … n8n-2-17. The n8n-1-15 note is updated with the decision. |

**Act addon (`js/world/nor_manuset.js`).**
- Today layer: the library sign, the «STENGT … Skriveklubben: bakdøra» notice, the door spot `bibliotek`.
- 1920 layer, hidden until needed: a boathouse with a turf roof, a slipway, an upturned boat, fish racks, a swaying
  storm lantern with a light, and a distant boat light.
- Rain: 1200 drops, or 500 on Lav.
- API: `G.manus = { today, past, spots: {hanna, naust, fjorden, arrive}, story(on), storm(k) }`.
- `story(true)` shows the past layer and hides the town's modern things; adds the `past1945` sepia class, a storm
  sky and fog ≥ 0.045; and registers the spots `naust` and `fjorden`.
- On Middels/Høy it also hides the physical Sky shader, which stays bright at any time of day. It sets a dark
  background and exposure ×0.8, and restores everything on `story(false)`.

**Archive cellar (`js/world/nor_manuset_rom.js`).**
- Interior `arkiv` at ORIGIN 620, −560: 12 × 9 m, ceiling 3.3 m.
- Furniture: steel shelves with archive boxes, the long table with ten books (spot `bokbord`), the work table with
  a lamp (`arbeidsbord`), stairs (`ut_arkiv`).
- Pages: eight loose pages, spots `side1` … `side8`. `room.pages(found)` hides the pages already found and grows the
  stack on the work table.

**«Lykta» (`content/nor/tekster/nor8_lykta.js`).**
- Riksmål around 1920 with lowercase nouns (the 1907 reform), keeping «aa», «hvad», «efter».
- `default` keeps the ids s1–s8 unchanged.
- Further exports:
  - `SIDER`: 8 pages `{ n, kort, del, tekst }`. Page 6 is the climax, and page 8 breaks off mid-sentence:
    «Da hun saa hvem det var,».
  - `STORMSIDE`: the storm page as a Leser text, ids t1–t8.
  - `HOVEDPERSON = 'Hanna'`.

### Quests

1. **Skjønn eller sak?**
   - Meet Ragna at the back door; it fades to the cellar. `ensureHovedmal(G)` runs in `start`.
   - At the book table: sort 10 invented books into fiction / non-fiction, then the question «Er ei dagbok
     skjønnlitteratur eller sakprosa?».
   - With Tiril and Petter: sort 6 genre traits, then the question «Hva forteller deg at en tekst er oppdiktet?».
2. **Sidene i arkivet**
   - Pick up `side1` … `side8`. Each pick is saved, so a resume keeps the pages found.
   - At the work table, `runRekke` with the 8 short page labels and `curve: { climax: 5 }`.
   - Discover the missing last page, then two questions: where the climax is, and why a story needs an opening.
3. **Person, sted og problem**
   - Up the stairs to the law stone (Tiril and Petter wait there), then the portal «rundt 1920».
   - Story world: look at `naust` (place) and `fjorden` (problem), then talk to Hanna by the lantern post. Hanna is
     a cast member in the `heim` family, bokmål.
   - Two questions, then a fade back to the law stone.
4. **To tekster om samme storm**
   - In the cellar, Gudrun brings a newspaper clipping. She only hints that the handwriting looks familiar, with
     no reveal.
   - Leser: `STORMSIDE`, then the news item.
   - Sort into story / news / both, then one question.
   - With Ragna: three `runChoice` picks (person, place, problem), then Skriveverkstedet with 2–5 sentences and the
     three concepts. The standard comes from `getHovedmal()`, and the brief shows the picks.
   - The plan is saved in three places: `state.choices.historieplan`;
     `localStorage['nyvik-nor8-historieplan'] = {person, sted, problem, text}` for Akt 3; and the Skrivemappa entry
     `historieplan`.
   - The Skrivemappa download is offered, then the quest completes.

**Deep dives:** `glimt_eventyr` at (−0.8, −7.2) opens after Q1; `glimt_rettskriving` at (−9, 13) opens after Q2.

**People:**
- Nynorsk: Ragna (`lunde`), Tiril (`smed`).
- Bokmål: Gudrun (`heim`), Petter (`nabo_per`), Hanna (`heim`, story world only).
- All start hidden; the quests place them.

Tested: full autopilot on Lav and on Middels in third person, 0 errors, 0 language problems, 4 of 4 quests, 12 of
12 questions right first time; the panels fit at 1366×768; resume tested in all four quests;
`index.html?ove=nor8_manuset` loads.

## 8. trinn, Akt 3 – Skriveverkstedet (narrative modes and openings, weeks 43–46) · draft

`nor8_verkstedet`, `next: 'nor8_sistesiden'`. The pupil learns the four narrative modes (handlingsreferat,
tankereferat, replikk, skildring), dialogue punctuation and three ways to open a story (kronologisk, in medias
res, retrospektiv), writes their own story (250–500 words) and gives peer response («to stjerner og et ønske»).

### Files

| File | What |
|---|---|
| `js/acts/nor/nor8_verkstedet.js` | Act registry: 5 quests, 2 deep dives, rooms `verksted` and `fortelling`. |
| `js/world/nor_verkstedet.js` | `build(G)` reuses `nor_by.js` (the town, the library door spot `bibliotek`). `buildInterior(G, 'verksted')`: the library's back room, ORIGIN (690, −560), with a whiteboard, 3 tables, the manuscript box, 4 small lens signs and a bookshelf. Spots: `v_ragna`, `v_manus`, `v_tavle`, `ut_verksted`. `buildInterior(G, 'fortelling')`: the story world of «Lykta», ORIGIN (750, −560): a shore at dusk, the boathouse, a jetty, the fjord, a light on the water, rain (one LineSegments), a flickering lantern and 4 billboard lens signs. Spots: `linse_handling\|tanke\|replikk\|skildring`, `ut_fortelling`. `room.lens(id, on)` fades a used lens. The animation runs in `room.update(dt, t)` (called by `game.js`). |
| `js/ui/nor/verkstedet_ui.js` | The act's mini-games, all with `window.__solve`. **`runFire`**: one flat sentence rewritten in the 4 modes, with live honest checks: a thinking verb for tankereferat; a sense word for skildring; for replikk a dash or «» and a new line for each speaker; capital letters; not a copy of the flat sentence. **`runMerk`**: tap one sentence of each mode, plus the climax, in your own story, with «Sjekk dette» hints. **`runPPP`**: pick person, place and problem, or write your own idea. **`runRespons`**: two stars, which must be things the text really has, and one wish, which must be something it lacks. **`runStemmer`**: the club's vote counted on the board (no counting work, so no tally.js). Helpers: `modeHints`, `capitalsOk`/`capitalsCheck` (a capitals check that understands dialogue), `MODES`. |
| `js/quests/nor8/verkstedet/rom.js` | Helpers: `inV`/`inF`, `outside`, `inside`, `goIn`/`goOut`, `door`/`doorWants`/`doorLabel`/`viaDoor`, `workshopPeople(G, room, quest)`, `run(G, by, kind, task)` (MODS `leser`, `verksted`, `valg`, `fire`, `merk`, `ppp`, `respons`, `stemmer`), `hovedmal`, `mappa`. |
| `js/quests/nor8/verkstedet/q1_linser.js` … `q5_andre.js` | The quests. |
| `content/nor8/verkstedet/` | `folk`, `begreper` (10 terms and GOALS), `q1_linser` … `q5_andre`, `tidsglimt` (`vis`, `tankestrek`), `tekster`. |
| `content/nor/tekster/nor8_verkstedet_apninger.js` | Three openings of «Lykta», in old spelling (`lang: 'gammel'`, `by: 'forteller'`). `openings: {kronologisk, medias, retro}`. |
| `content/nor/tekster/nor8_verkstedet_petter.js` | Petter's football story (nb). Lots of dialogue, no description, no climax. `errors: ['s6','s7','s8']`: a missing capital, a replikk with no dash, two speakers on one line. |
| `content/nor/tekster/nor8_verkstedet_tiril.js` | Tiril's «Fjøra» (nn). Rich description, but no action, no dialogue and no climax. |
| `docs/fakta/nor8_verkstedet.json` | n8n-3-01 … 12. |

### Quests

1. **`linser` – Fire linser.** Outside with Tiril and Even, then through the library door → Ragna explains the
   lenses → open the manuscript (fade into `fortelling`) → use the 4 lenses (the compass points to the next one;
   `s.lenses` survives a reload) → sort 12 sentences into the 4 modes, then «Hun tenkte at …?» → meet the girl with
   the lantern, then «which mode lets the reader see the place?» → back to the workshop.
2. **`fire` – Samme scene, fire måter.** At Tiril's table: «Jenta ventet ved naustet.» ×4 in `runFire` → into
   Skrivemappa → which version builds the most tension (any answer; a reflection) → `ask`: why a new line for each
   speaker.
3. **`apning` – Tre måter å begynne på.** Even at the whiteboard: sort the 3 openings → `ask` about the
   retrospective opening → choose a type → write your own opening (`runVerksted`, peers Petter and Tiril) → into
   Skrivemappa → the club votes over 3 openings.
4. **`okta` – Skriveøkta.** Viken: person + place + problem → your story in `runVerksted` (words [250, 500], at least
   3 paragraphs, dialogue, openings, standard, ticks, peers Even and Tiril; the brief shows your plan and your
   opening from Q3) → the dialogue-aware capitals check → `runMerk` (4 modes and the climax) → which opening type you
   used → into Skrivemappa as `fortelling`, with the marked sentences among the ticks.
5. **`andre` – Les andres.** Ragna explains the rule → Petter: read, 2 stars and 1 wish, find the 3 error sentences
   (Leseren `mark`, unit sentence) → Tiril: read, 2 stars and 1 wish, then «which change would help most?» →
   outside, offer to download Skrivemappa.

Deep dives: `glimt_vis` («Vis, ikke fortell», after Q2) and `glimt_tankestrek` (after Q3), at Akt 1's first two
stone positions.

### People and language

- Nynorsk: Ragna, Tiril.
- Bokmål: Viken, Petter, Even, the narrator, and `jenta` («Jenta med lykta», family `forteller`; new in this act).
- The openings of «Lykta» keep the manuscript's old spelling.
- The board in the workshop is Ragna's, so it is in nynorsk.
- `nor8_lykta.js` is not changed by this act.

## 8. trinn, Akt 4 – Den siste siden (endings and the book talk, weeks 47–51) · draft

`nor8_sistesiden`, era `by`, `next: null`. It is December, and Nyvik bibliotek has been renovated and reopens
before Christmas. The manuscript «Lykta» (c. 1920) still lacks its last page. The act stands alone: Q1's intro
recaps the manuscript, every quest starts from inside or outside the hall, and Q3 has fallbacks.

### Quests

1. **`slutten` – Åpen eller lukket.** The pupil goes in at the library door to the new hall and reads Tiril's
   short story «Den siste bussen» (nn) with closed ending A and open ending B in Leseren. Then they sort 6 endings
   into open or closed (`ui.sort`). Petter (who wants to know) and Tiril (who likes to wonder) disagree, followed
   by 2 asks. Unlocks åpen/lukket slutt.
2. **`sistesiden` – Den siste siden.** Ragna shows the last sheet. The pupil makes 2 picks (`runChoice`): open or
   closed, and who is in the boat. They write the last page in Verksted (40–220 words, 4+ sentences, capitals,
   varied openings, hovedmål standard), then justify the choice in Verksted (2–4 sentences, at least 1
   connective). Both go into Skrivemappa. Then out of the hall to the law stone, through the portal into the story
   world (Akt 2's `G.manus`). A rowing boat with a figure and a lantern comes in to the slipway for a closed
   ending; for an open ending it stops in the fog. Hanna has a line, then the narrator reads the pupil's own
   sentences (the first 6). Back at the stone, the pupil returns to the hall, where Gudrun reveals the author: her
   grandmother **Astrid** (fiction, b. c. 1896). They read a page of Astrid's diary (riksmål 1920,
   `lang: 'gammel'`), followed by 1 ask.
3. **`revider` – Revider.** With Ragna: 3 `runChoice` steps on Petter's opening in two versions (pick, then why) and
   an ending in two versions (show, don't tell). At the desk (spot `pc`) the pupil uses `sistesiden_revider.js`:
   - the draft comes from localStorage `nyvik-nor8-fortelling` if it exists, else the Q2 last page
     (`state.choices.sisteside_tekst`), else a ready-made draft;
   - weak words and repeated sentence openings are highlighted, with the `runChecks` checklist, tips and
     self-assessment;
   - the pupil cannot hand in before changing something; then before and after are shown side by side with what
     improved.

   It is saved to Skrivemappa, with 1 ask. Unlocks revisjon.
4. **`bokprat` – Bokpraten.** Guro by the stage, using `sistesiden_bokprat.js`:
   - title and author typed; genre chips; person, place and problem typed;
   - the passage plus a why-choice; purpose; 2 genre traits; who should read it;
   - the slide: picture, colours and font, each with its reason shown and a live preview in the dialogue and on the
     hall's big screen (`room.screen`);
   - how much text belongs on a slide (right/wrong).

   Then a cue card (HTML download plus `addCard`). Classmates sit in the chairs and ask 2 questions with `ui.ask`.
   Unlocks sammensatt tekst, uttrykksform, formål.
5. **`festen` – Åpningsfesten.** The party is on (`room.party(true)`: garland, banner, cake, Nyvik-boka, 4 station
   posters). Ragna hands over the book («Lykta» first). There are 4 stations (Tiril: modes, Kaja: openings, Petter:
   endings, Even: fiction or non-fiction) with 2 asks each. Ragna gives a speech, the Skrivemappa export is offered
   via a choice, then `G.complete()`.

### Files

- `js/acts/nor/nor8_sistesiden.js` (registry).
- `js/world/nor_sistesiden.js` (addon):
  - calls Akt 2's `nor_manuset.js` build;
  - removes the STENGT notice (the child of `G.manus.today` with PlaneGeometry width 0.9);
  - adds a GJENOPNING banner and a lit Christmas tree by the door;
  - sets the label of the spot `bibliotek` to «Nyvik bibliotek»;
  - adds the boat in the `past` group, with `G.slutt.sail(mode)` / `reset()`.
- `js/world/nor_sistesiden_rom.js` (room `festsal`, ORIGIN 1020, −560, 16 × 12 m):
  - stage, screen (`room.screen(draw)`), chairs (`at.publikum`), shelves, the work table `bord` with the «Lykta»
    sheets (`room.lykta(on)`), the desk `pc`, a Christmas tree;
  - `room.party(on)` (stations `st_*`, `boka`, moving boxes off);
  - exports `STATIONS`.
- `js/quests/nor8/sistesiden/rom.js`, `q1_slutten.js` … `q5_festen.js`.
- `js/ui/nor/sistesiden_bokprat.js` (exports `runBokprat`, `drawSlide`), `js/ui/nor/sistesiden_revider.js`
  (`runRevider`).
- `content/nor8/sistesiden/`: folk, begreper, tekster, tidsglimt (`astrid` = fiction, clearly marked; `manus` = from
  manuscript to book), q1–q5.
- `content/nor/tekster/nor8_sistesiden_bussen.js` (Tiril, nn; default, `SLUTT_A`, `SLUTT_B`),
  `content/nor/tekster/nor8_sistesiden_astrid.js` (`lang: 'gammel'`).
- `docs/fakta/nor8_sistesiden.json` (n8n-4-01 … 12).

### State

- `state.choices`: `slutten`, `sisteside_tekst`, `slutttype`, `sistesiden`, `revider`, `bokprat`, `festen`.
- Skrivemappa keys: `sisteside`, `begrunnelse`, `revidert`, `bokprat` (card).
- `s.mode` (`'lukket'|'apen'`) and `s.hvem` on the quest `sistesiden`; `s.seen` on `festen`.

## 10. trinn, Akt 1 – Under overflaten (theme, character, conflict, evidence, weeks 34–39) · draft

`nor10_overflaten`, era `by` («Nyvik, to år etter»), `next: 'nor10_smia'`. The class runs **Skuleavisa**. Tiril has
written two nynorsk short stories («Kassane», «Laurdagskveld»), and Sander, the editor, does not see what they are
about. The pupil learns to read below the surface. The editorial office is described under Shared pieces.

| Quest | Who / where | Content |
|---|---|---|
| `tema` | Sander and Tiril at the school door → Tiril in the sofa corner → Viken at the whiteboard | Read «Kassane» (Leseren). Sort motif and theme. Write the theme as one sentence (Skriveverkstedet). 2 questions. |
| `vis` | Tiril and Kaja at the desks | Mark 3 «show» sentences in «Kassane». Rewrite «Hun var nervøs.» and «Han var lei seg.» (with a hint if the tell words stay in). 2 questions. |
| `konflikt` | Sander at a desk → Tiril at the whiteboard | Read «Laurdagskveld». Order the events on the tension curve with the turning point at the top (Rekke). Inner/outer conflict. Sort direct/indirect characterisation. 2 questions. |
| `belegg` | Ánde at a desk | «Hvorfor blir Jonas hjemme?»: mark 2 sentences of evidence, then write 5–8 sentences with real quotes («», checked word for word against the story) and an explanation («viser/tyder»). |
| `kortsvar` | Petter at the printer → Sander at the pinboard → Viken | Read Sander's «Straffen» (bokmål). 3 exam-style short-answer tasks: pick the best of three answers (the weak ones explain what they lack). 1 question. Write your own short answer with a quote. Download Skrivemappa. |

**Texts** (written for the game, `content/nor/tekster/`):
- `nor10_overflaten_kassane` – Tiril, nn, about 450 words.
- `nor10_overflaten_laurdag` – Tiril, nn, about 520 words. It deals with a video shared in the class chat; **a
  teacher should read it before use**.
- `nor10_overflaten_straffen` – Sander, nb, about 360 words.

Deep dives: `novella` (Poe 1842) and `unge` (1970s youth literature). Facts: `docs/fakta/nor10_overflaten.json`
(n10n-1-01 … 19).

Test hooks: the foundation's `window.__solve`. The autopilot writes the `model` texts, and all of them pass every
check.

## 10. trinn, Akt 2 – Smia (nynorsk grammar, for the short test, weeks 38–42) · draft

`nor10_smia`. Nynorsk grammar for the short test, set in today's Nyvik. Bestefar Olav (family `smed`, nn) has
turned the old bicycle workshop on the square (`js/world/town.js`, 15, −5) into «Smia», a workshop and shop. Each
grammar step produces a real text for the shop. People: Olav, Tiril (`smed`, nn), the mayor Solveig Lie
(`sigrid`, nn), Even (`tilflytt`, nb, a fellow learner) and the narrator (nb).

| Quest | What the pupil does | UI |
|---|---|---|
| `substantiv` | Meet Tiril and Even outside, go in. Forge 6 nouns in **Ordsmia**: pick the gender (ein/ei/eit), then the ending for each of the 4 forms. Then hammer the price sign (samfunnsfag's `js/ui/forge.js`, used read-only). The price board is written. Asks: bok → bøkene, kva kjønn er «sol». | `js/ui/nor/smia_ordsmia.js` |
| `adjektiv` | **Samsvar**: 8 shelf labels with the adjective form that agrees (ein blank kniv, eit sterkt beslag, den gamle øksa, dei store krokane …). The labels go on the shelf edge. 2 asks. | `js/ui/nor/smia_samsvar.js` |
| `verb` | Sort 16 weak verbs into a-, e-, j- and kortverb (the «moulds» on the bench), then Ordsmia in verb mode (presens / preteritum / har + perfektum) with Even. Olav adds a note on strong verbs. 2 asks. | sorter + Ordsmia |
| `detektiv` | **Nynorskdetektiven**: Even's notice (`nolint` on purpose) has 9 bokmål forms. Click to fix them. A click on a correct word says «Sjekk dette», never «Feil». There is a hint button; when 3 are left the prompt changes to «Finn de tre siste». The corrected notice goes up with a «RETTA» stamp. 2 asks. | `js/ui/nor/smia_detektiv.js` |
| `omsetjar` | Solveig brings the kommune's bokmål notice about the Christmas market. The pupil translates it in Skriveverkstedet (`standard: 'nn'`), with Tiril and Olav as peers and Tiril's version as the model. If hovedmål is nn, the direction is reversed (to bokmål). Afterwards the extended word list (`smia_sjekk.js` = `ordpar.js` + `ordpar_smia.js`) lists any forms left («Sjekk også disse ordene»). The text goes to Skrivemappa. | verksted |
| `kortprova` | 3 stations in any order (Olav: substantiv, Tiril: adjektiv, Even: verb), 2 asks each. There is a bokmål station set for hovedmål nn. The «Bøyingskort» card goes into Skrivemappa: ✓/↻ per area plus the rules. Ends outside with the Skrivemappa download. | asks, `addCard` |

- **Deep dives:**
  - `ho`: why nynorsk has «ho» (Old Norse «hon» → the dialects; «hun» from Danish; Aasen).
  - `smed`: smithing idioms in both standards.
- **Practice:** `index.html?ove=nor10_smia` collects every ask in q1–q6, the verb sort, the 6 station asks and a
  drill bank of 14 extra asks (`q6_kortprova.js` → `drill`).

### Files

- Registry: `js/acts/nor/nor10_smia.js`.
- Content: `content/nor10/smia/{folk,begreper,tekster,tidsglimt,q1–q6}.js`.
- Texts: `content/nor/tekster/nor10_smia_{oppslag,kunngjering}.js`.
- Extra word pairs: `content/nor/ordpar_smia.js`.
- Quests: `js/quests/nor10/smia/{rom,q1–q6}.js`.
- UI: `js/ui/nor/smia_{ordsmia,samsvar,detektiv,sjekk}.js`.
- World:
  - `js/world/nor_smia_by.js` (sign, chalkboard, anvil, the relabelled door spot `verksted`, and a room hook that
    redraws the price board, labels and notice after a reload);
  - `js/world/nor_smia_rom.js` (interior at ORIGIN 880, −560: a forge with glowing coals, bellows, an anvil, a tool
    rack, shop shelves with goods, the price board, a label strip, a counter, a notice board, a workbench with the
    four verb moulds).
- Facts: `docs/fakta/nor10_smia.json` (n10n-2-01 … 21, all `åpen`).

**Room API:** `room.prices(lines)`, `room.labels(list)`, `room.notice(title, paras, fixed)`. Spots: `esse`, `hylle`,
`benk`, `oppslag`, `disk`, `ut_smia`.

**Test hooks:** every Smia UI sets `window.__solve` (autoSwitch). In Ordsmia it also strikes the forge through
`window.__forge` while the marker is inside the zone.

### Open points

- `content/nor/ordpar_smia.js` should be merged into `content/nor/ordpar.js`. Until then the live «Målform» tick in
  Skriveverkstedet misses julemarked/håndverk/julegaver/håper/produsenter; only the check after handing in (Q5)
  catches them. After the merge, `smia_sjekk.js` can be dropped in favour of `checkStandard`.
- The plan's example «lesa» is a strong verb in nynorsk (les – las – lese), so it is not used as a weak verb.
- Fact-check all 21 rules against the 2012 norm. Check especially whether side forms (-i in bunden fleirtal
  inkjekjønn, velde/telde, gamal) are allowed. An allowed form must never be marked as wrong.

## 10. trinn, Akt 3 – Målstriden (language, identity and argumentation, weeks 41–44) · draft

`nor10_malstriden`. The town has to decide whether the municipality writes nynorsk or bokmål, or stays neutral,
and Skuleavisa makes a theme issue about it. The case, the meeting and the people in it are invented; the language
history is real and is on the facts list. The act ends in a public meeting in the council hall, and the pupil's
arguments decide the outcome.

| Quest | Where | What the pupil does |
|---|---|---|
| `dialekter` – Dialektjakten | Town (school door, quay, shop, well, Nyvik Tidende, café, bike workshop, fountain) | Listens to six people, each saying one line in dialect (Lofoten, Trøndelag, Bergen, Mandal, Elverum, Oslo). Places them on Ánde's dialect map (`js/ui/nor/malstriden_kart.js`) and picks two features for each. Answers 2 questions. Writes a short, polite reply to a rude comment about dialects (Skriveverkstedet → Skrivemappa). |
| `historie` – Lovsteinen husker | Law stone → `stue1840` → law stone → `klasse1950` → law stone | Old Gudrun at the law stone. In the 1840s: the word collector Sjur (invented) and Tora of the smed family; reads Sjur's notebook and sorts dialect words (bygdemål) and Danish words. In 1951: young Gudrun's reader, where her father has crossed out the a-forms (`js/ui/nor/malstriden_bok.js`, foreldreaksjonen). Today: Ánde on Sami as an official language, then a timeline from Danish to språkloven 2021 (Rekkefølge). 3 questions over the quest. |
| `argument` – Argumentene | Skuleavisa | Reads Kaja's letter (nynorsk) and Bjørn Aasen's letter (bokmål) in Leseren and marks the claim, the arguments and the counter-argument. Sorts quotes into etos, patos and logos. 2 questions. |
| `innlegg` – Leserinnlegget | Skuleavisa | Picks a side (nynorsk, bokmål or neutral) and writes a letter to the editor by the five-paragraph model. Checks: 5 paragraphs, connectives, a counter-argument, a source («ifølge»), concept words, bokmål. Kaja and Even give feedback. The letter goes on the front page on the pinboard and into Skrivemappa. |
| `folkemote` – Folkemøtet | Council hall (`kommunestyre`) | Solveig Lie chairs and every side speaks. The pupil picks a side, then 3 of 6 weighted arguments, then a reply to a counter-argument. The strength of the case S gives the outcome: a (the pupil's side wins), b (a compromise), c (postponed) or d (the other side wins). The side chosen does not matter. Everyone reacts afterwards. 2 questions. |

### Files

- Registry: `js/acts/nor/nor10_malstriden.js`.
- Content: `content/nor10/malstriden/{folk, begreper, tekster, q1_dialekter, q2_historie, q3_argument, q4_innlegg, q5_folkemote, tidsglimt}.js`.
- Texts: `content/nor/tekster/nor10_malstriden_{kaja, aasen, sjur}.js`.
- Quests: `js/quests/nor10/malstriden/{rom, q1…q5}.js`.
- UI: `js/ui/nor/malstriden_kart.js` (the dialect map plus a features step) and `js/ui/nor/malstriden_bok.js` (the
  reader with corrections). Both have `window.__solve`.
- World:
  - `js/world/nor_malstriden.js` is the addon. It adds the Skuleavisa poster (it calls `build` in
    `nor_skuleavisa.js`) and a «FOLKEMØTE» board outside the municipal hall.
  - `js/world/nor_malstriden_rom.js` has two interiors: `stue1840` at ORIGIN (930, −560) and `klasse1950` at
    (975, −560).
- Facts: `docs/fakta/nor10_malstriden.json` (n10n-3-01 … 28).
  - Items carrying `sprakhistorie: true` are the language-history facts.
  - The six dialect lines have the status «Åpen – trenger dialektleser».

**Rooms reused read-only.** The act uses `skuleavisa` from `js/world/nor_skuleavisa.js` and `kommunestyre` from
`js/world/sapmi_rooms.js`. Only four people stand at the front of the hall. Gudrun, Even and Ánde sit on the back
row by the door, behind the pupil, which keeps the view under 150 draw calls on Lav.

**Dialect lines.** One line per speaker, in `{ lang: 'dialekt', who, area, text }` objects that the language lint
skips. Two sort tasks quote both standards, or Danish, on purpose; they carry `nolint: true`. Five local families
are added in `folk.js`, spread from the shared FAMILIES: `lofot` (nn), and `buss`, `turist`, `hedmark`, `kafe` and
`skule1950` (all nb).

**Deep dives (tidsglimt):**
- `aasen_knudsen` (1848–1885)
- `jamstilling` (1885, and the reforms up to 1938)
- `ungdomsspraak` (sociolects)
- `minoritetsspraak` (språkloven 2021, kvensk, romani, romanes, tegnspråk)

**Testing:** `?ove=nor10_malstriden` opens practice mode. In the autopilot, a nynorsk stance with strong arguments
gives outcome a, and a bokmål stance with a weak argument and an ad hominem reply gives outcome c.

## 10. trinn, Akt 4 – Tentamen (model text, mock exam, comparison, fagsamtale, weeks 44–01) · draft

`nor10_tentamen`, the last norsk act in 10th grade (`next: null`). The act stands alone: Q1 opens with a short
recap of the autumn («Nyvik, to år etter»), and everyone is introduced again.

**Rooms.** `js/world/nor_tentamen.js` builds two rooms:
- `eksamen` is the classroom, at ORIGIN (1100, −560), 12 × 10 m, with twelve single desks, a whiteboard, a wall
  clock, the teacher's desk and a «STILLE – PRØVE» sign.
- `samtale` is the conversation room, at (1140, −560), 6 × 5 m, with a table and two chairs.

The Skuleavisa office (`js/world/nor_skuleavisa.js`) is used as it is, both as `addon` and under `rooms`. All the
rooms are reached through the school door (spot `skole`). The conversation room is reached through the door
`eks_samtale` in the classroom.

`js/quests/nor10/tentamen/rom.js` handles the doors. Each quest has a plan `{ steg: rom }`, and the doors, the
markers and the restore after a reload follow the plan. Each pass through a door increments `s.door`, so the tests
can see that something happens.

| # | Quest | Where | Content |
|---|---|---|---|
| 1 | `modell` – Modellteksten | School door → classroom | A recap. The pupil marks the parts of Viken's model analysis of «Straffen» (introduction, claim, evidence, explanation, conclusion) and puts a cut-up analysis in order. 2 questions. |
| 2 | `talen` – Talen og artikkelen | Municipal hall → Skuleavisa | Solveig's 17 May speech (nn): the pupil marks a rhetorical question and a repetition and finds the message. Even's personal article (nb): the pupil marks a personal example and a comparison. 2 questions (appeal form, what the texts have in common). |
| 3 | `provedag` – Prøvedagen | Classroom | An optional clock (`js/ui/nor/tentamen_klokke.js`) that only shows «min brukt · ingen frist». The pupil reads «Benken» and writes an analysis in hovedmål with 5 paragraphs, a verbatim quote, subject terms and connectives. Then a letter in sidemål (nn, 80–150 words). 1 question. |
| 4 | `sammenlign` – To tekster om å stå utenfor | Skuleavisa | Biret's memory in Ánde's translation. A comparison board with two circles (`js/ui/nor/tentamen_venn.js`, 10 cards). 1 question about the time the text is about, and one open choice about translation. |
| 5 | `fagsamtale` – Fagsamtalen | Classroom → conversation room → classroom | The pupil chooses keyword cards (saved in Skrivemappa with `addCard`). The external examiner Brit Hauge (nn) asks 2 questions. The pupil builds each answer from claim, example and explanation (`js/ui/nor/tentamen_samtale.js`). Then a self-assessment and Viken's closing words with the offer to download Skrivemappa. |

**Texts** (`content/nor/tekster/`, all written for the game):
- `nor10_tentamen_modell`: Viken, nb, an analysis of «Straffen».
- `nor10_tentamen_tale`: Solveig Lie, nn.
- `nor10_tentamen_artikkel`: Even, nb.
- `nor10_tentamen_benken`: the mock-exam short story, nb, `by: 'viken'`.
- `nor10_tentamen_biret`: Biret Sara in Ánde's translation, nb. Marked `draft: 'samisk gjennomgang'`. The game shows
  no North Sami sentences.

**The summary.** `write()` in `rom.js` saves the text in Skrivemappa and writes it into `state.texts` with a last
line «Sjekkliste: ✓ lengde · ✓ avsnitt · …», so the summary shows each text with its checklist. The fagsamtale is
saved as «Fagsamtale med sensor»: both answers and the self-assessment.

**Deep dives** (blue stones): `fortellermater` (opens after Q1), `vurdering` (after Q3) and `oversette` (after Q4).

**Fact-check.** The claims are in `docs/fakta/nor10_tentamen.json` (n10n-4-01 to 16). These must be read by a Sami
expert:
- n10n-4-11: the Norwegianisation (fornorskingen) and Biret's age;
- n10n-4-12: the text as a whole;
- n10n-4-13: a Sami word for «høre til / være hjemme».

**Test hooks.** `window.__solve` is set in `tentamen_venn.js` and `tentamen_samtale.js`, and in the foundation
modules. The autopilot's texts are the model texts, and they pass every point on the checklist: the analysis 7/7,
the sidemål text 5/5.
