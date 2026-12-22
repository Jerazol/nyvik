# Prototype 4 – Nyvik: et samfunn blir til (Akt II–IV)

A 3D browser game for Samfunnsfag, 8th grade (LK20). The player follows the village of Nyvik by the
fjord through the ages. Prototype 2 is Act I (Flokken). This prototype holds Acts II–IV and covers
blocks 2–7 of the 8th-grade topics (see `../docs/8trinn-gjennomgang.md`):

| Act | Era | Theme |
|---|---|---|
| **II Bygda** | The village | Roles, norms, gender roles, group pressure, role conflict, socialisation, values. Ends with Høstfesten (revision). |
| **III Tinget** | The village → today | Dictatorship/democracy, monarchy/republic, separation of powers, the Storting, the government, the courts. |
| **IV Nettet** | Nyvik today | Source criticism, facts/opinions, freedom of expression, digital traces, privacy and consent. |

## Running it

From the project root (`gametests/`):

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/prototype4/>. The start screen shows one card per act, with its status
(not started / in progress / finished). Each act has its own save in the browser (localStorage), so
acts can be played in any order. When an act is finished, the summary has a «Videre til neste akt» button.

- `?akt=akt3&autostart=ny` (or `fortsett`) starts an act directly.
- `?sjekk=1` runs the language check for **all** acts and writes any problems to the console.
- Graphics level: Auto / Lav / Middels / Høy on the start screen.

Controls:
- WASD/arrow keys to walk, Shift to run, click the view to look around.
- **E** to talk/use, **1–4** to switch role, **B** for Begrepsboka.
- **M** for the phone (Act IV).

## Act II – Bygda (max 2–3 questions per interaction)

| # | Quest | Theme |
|---|---|---|
| 1 | Mange roller | Role, expectation: some tasks only work in the right role. |
| 2 | Uskrevne regler | Norms: find four unwritten rules by following *or breaking* them; the reactions are recorded as sanctions. |
| 3 | Tuva vil bli smed | Gender roles: forging minigame, cooking, and convincing Ivar with arguments. |
| 4 | Eplene til Edvard | Group pressure and sanctions. |
| 5 | Tre steder på én gang | Role conflict, with a 60-second timer. |
| 6 | Den nye gutten | Socialisation: teach the newcomer the norms you learned. |
| 7 | Kornet | Values: village meeting, value sorting and a vote. |
| 8 | Høstfesten | **Revision.** Four stations in any order: Normtyven (who breaks a norm?), Rollestafetten, Sanksjonsbua and Identitetsveggen. Then you write Krøniken using at least three concepts. Brand appears at the end – the cliffhanger to Act III. |

Deep dives: how norms change (1950 vs today), and women's rights (1882–1993).

## Act III – Tinget

| # | Quest | Theme |
|---|---|---|
| 1 | Hvis Brand bestemte | **Dictatorship** as a «what if»: Brand makes the laws, rules and judges. You see censorship, punishment without trial and unfair sharing. If you stole the apple in Act II, Brand punishes you too, without a trial. Then sorting: dictatorship vs democracy. |
| 2 | Tinget | **Democracy**: you are the returning officer. You carry the ballot box, keep the vote secret (Brand wants to watch) and count the ballots by hand. Majority and minority. |
| 3 | Arv eller valg? | **Monarchy/republic/constitutional monarchy**: three proposals for who leads after Sigrid, each with a glimpse of Nyvik 100 years later. Sort real countries into four groups. |
| 4 | De tre nøklene | **Separation of powers**: carry the law, governing and judging keys to the Tinghus, the Høvdinghall and the Domhus. |
| 5 | Tidshoppet | Through the law stone to **the Storting** today: two representatives, a vote on «mobilfri skole» (98–71), then on to **the government** (the prime minister and the minister of education). Parliamentarism. |
| 6 | Rettssaken | **The courts**: you are a lay judge (meddommer) in the district court. You weigh the evidence (rumours are not evidence), give the verdict on reasonable doubt, then follow the appeal to the court of appeal and Høyesterett. Then home to Nyvik, and a cliffhanger to Act IV. |

Deep dives:
- **Eidsvoll 1814**, and the right to vote in 1898 and 1913.
- **Montesquieu**.
- **Sametinget**.
- **Statsbudsjettet**: an interactive game where you share out 100 kroner, then compare with real figures (rounded).

The last two are stones inside the Storting chamber.

## Act IV – Nettet

The player is on work experience at the local paper Nyvik Tidende, with their big sister Guro.
The phone (key **M**) has a feed, messages, a map with the location log, and privacy settings.

| # | Quest | Theme |
|---|---|---|
| 1 | Ryktet | **Source criticism**: a rumour about poison in the fountain. Check five sources in **Kildelupen**: click the clues (who / when / where from / why), then rate the source (not / partly / credible). Then decide what the paper should print. |
| 2 | Kommentarfeltet | **Facts vs opinions** and **freedom of expression**: sort comments, and handle a threatening comment. |
| 3 | Sporene dine | **Digital traces**: the anonymous profile posts where *you* have been today, using the phone's real location log from your own play. Turn off the settings in the phone, then find out who is behind the profile. It is Sander, from Act III's court case. |
| 4 | Bildet | **Privacy/consent**: a funny photo of Petter, who says no. Then Even, who is 12, wants to lie about his age on social media (the age-13 consent limit). |
| 5 | Forsida | Write the front-page comment using the week's concepts. A last walk past the law stone ties the four acts together. |

Deep dives:
- **Algoritmen**: an interactive feed that learns what you like, making a filter bubble.
- **Retten til å bli glemt**: Datatilsynet and Slettmeg.no.
- **Faktasjekk**: Faktisk.no, Vær varsom-plakaten and PFU.

## Bokmål and nynorsk

The written standard is set per **family** in `content/familier.js`, which all acts share.
A family's descendants hundreds of years later write the same way, so no person ever switches,
and siblings always match. The player belongs to the host family (bokmål).

- **Nynorsk:**
  - smed (Ivar, Tuva, Jon – Tiril, Eirik)
  - sigrid (Sigrid, Solrun – Signe Lie, Solveig Lie)
  - vakt (Halvor – Hallgeir)
  - fiskar (Maja – Mari)
  - nabo_kari (Kari – Kaja)
  - plus Marit Hovde and Judge Aslaug Rød
- **Bokmål:** everyone else, including the narrator.

`js/core/lang.js` checks every line against marker words for the other standard (`?sjekk=1`).
Content keyed by a speaker id (e.g. `tiril: {...}`) is checked *as that speaker*. Narrator text about a person
should therefore go in arrays with `id:` fields (see `content/akt4/q1_ryktet.js`).

## For teachers: changing the text

All text lives in `content/`, one folder per act and one file per quest, separate from the code:

- `familier.js`: families and their written standard (shared by all acts).
- `aktN/folk.js`: people, roles, idle lines, looks and start positions.
- `aktN/q*.js`: dialogue, questions (`options`, `correct`, `explain`), sorting tasks, objective text.
- `aktN/tidsglimt.js`: deep dives. `aktN/begreper.js`: definitions and learning goals (shown in the summary).

Lines look like `['ivar', 'Eg …']`: who is speaking, then the text.

## Technical details (built for modest laptops)

- **Loaded on demand:**
  - The menu (`main.js`) is tiny.
  - `game.js` loads only the chosen act: its people, codex, world addon and one quest module at a time (the next one is prefetched when idle).
  - Interiors (`world/interiors.js`), the town (`world/town.js`) and the phone load only for the acts that use them.
  - The mini-games load the first time they are used: sorter, forge, tally (vote count), budget, kildelupen, feedbubble, summary.
- **Interiors:**
  - Built far away (z = −400), on a floor platform.
  - Entering one hides the outdoor world and turns off the sun, the sky light and the fog. The room has its own lights.
- **Draw calls:**
  - Static buildings are merged per material, so a whole village or town costs 20–30 draw calls.
  - Most of the rest comes from the characters, which have about 20 body parts each. The count therefore depends on how many people are in view: 95–200 on Lav. Lav has no shadows and no grass.
  - Merging each character into one skinned mesh would be the next step if this is too heavy on school laptops.
- All textures are generated in code, so there are no image files to download.

```
index.html             HUD/dialogue/menu + all CSS
js/acts.js             the act registry: quests, deep dives, start position, era, next act
js/main.js             start menu with act cards
js/game.js             boots one act: world, cast, interiors, phone, main loop
js/core/               quality, save (one save per act), input, player, language check
js/ui/                 ui.js + lazy: sorter, forge, tally, budget, kildelupen, phone, feedbubble, summary
js/world/              terrain (bygd/by), kit (batching), village, town, tinget (Act III houses), interiors, glimpses, nature, sky, grass
js/chars/              rig.js (procedural characters), cast.js (NPC controller)
js/quests/             manager.js, tidsglimt.js, akt2/ akt3/ akt4/ (one module per quest)
content/               familier.js + akt2/ akt3/ akt4/ (all text)
```

Test hooks:
- `window.__G` is the whole game. Use `__G.interactWith(id)` to interact and `__G.phone` for the phone.
- `window.__ui` shows what is on screen.
- `__sorter`, `__forge`, `__tally`, `__budget`, `__lupe`, `__bubble` and `__phone` each have a `solve()` (or similar).

## Next steps (not started)

- A backend for class play and the teacher view: collecting summaries, results and free-text answers per pupil.
