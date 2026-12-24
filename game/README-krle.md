# Nyvik – KRLE (developer notes)

The KRLE track has four acts for 8th grade and three for 10th grade, all framed as the class podcast
«Undringspodden». The plan, the competence aims and the fact-check list are in `docs/krle-plan.md`; the shared
engine (acts, quests, rooms, dialogue, saving) is described in `game/README.md`. Every act is still a draft and
must be fact-checked before use.

## Shared pieces

All KRLE acts are registered in `js/acts/krle/` and merged by `js/acts/krle.js`. The pieces below were built with
8. trinn, Akt I «Undringa» and are reused by every KRLE act.

### The phone's «Opptak» tab (`js/ui/phone.js`)

Backwards compatible with the other subjects.
- The tab is shown only when `act.podcast === true`. APPS entries can have `only: G => bool`, and the navigation
  is a grid that adapts to the number of tabs (`game.html`, `.phone-nav`).
- `G.phone.record(from, text, title)` saves a clip (`state.phone.clips`) and shows the toast «🎙️ Opptak lagret: …».
- `G.phone.episode(title, text)` saves a finished episode (`state.phone.episodes`) and shows the toast
  «🎧 Episoden «…» er lagret i Opptak».
- `G.phone.clips` and `G.phone.episodes` are getters.

### The rooms (`js/world/krle_rooms.js`)

`buildInterior(G, name)`, loaded through `act.rooms`.
- `skolebibliotek`: origin (440, −480), 16 × 12 m, height 3.4 m. Entered through the school door.
  - Contents: shelves, a whiteboard, two reading tables, a circle of 8 chairs, a podcast corner with a «PÅ LUFTA»
    lamp, and Hedda's desk.
  - `room.board(question, subtitle)` writes on the board.
  - `room.onAir(bool)` switches the «PÅ LUFTA» lamp on and off.
  - `room.ringCentre` is the centre of the circle (`{x, z}`, local).
  - `room.at`: `hedda`, `desk`, `mic1`, `mic2`, `a`, `b`, `c` (fixed places) and `ring0` … `ring7` (the chairs).
  - Spots: `kb_hedda`, `kb_mikrofon`, `kb_ring`, `kb_utgang`.
- `heim`: origin (520, −480), 10 × 8 m, height 2.7 m. One reusable home.
  - `room.setProps('stern' | 'sivakumar' | 'torunn')` swaps the prop set:
    - `stern`: candlesticks and books, a mezuzah on the door frame and a hanukkiah in the window;
    - `sivakumar`: a small home altar with a brass lamp and flowers behind a glass door, and a kolam by the door;
    - `torunn`: an Advent candle holder, a Bible and a hymn book, and an embroidered picture.
  - None of the objects can be picked up or collected.
  - `room.at`: `host`, `host2`, `guest`, `sofa1`, `sofa2`. Spots: `hj_bord`, `hj_hylle`, `hj_utgang`.
- Both rooms: `room.spot(id, lx, lz, r, label)`, `room.place(id, lx, lz, faceX, faceZ)`, `room.world(lx, lz)`,
  `room.contains(x, z)`, `room.spawn`.

### Timeline (`js/ui/krle/tidslinje.js`)

- `runTidslinje({ task, el, $, action })`. The pupil clicks the cards from oldest to newest; negative years are
  shown as «400 fvt».
- `task = { prompt, from, to, step, cards: [{ year, short, text, when? }], wrong, done }`.
- Resolves `{ first, mistakes }`. Exports `yearText(y)`. Test hook: `window.__solve`.

### Socratic dialogue (`js/ui/krle/sokrates.js`)

- `runSokrates({ task, el, $, action })`, `task = { prompt, title, names, claim: { by, text }, moves, done }`.
- Each move has one of three forms:
  - `{ kind: 'se', lines, revised?, aporia? }`
  - `{ kind: 'svar', by, who, q, options, correct?, wrong?, lines?, revised?, aporia? }`
  - `{ kind: 'spor', by, q, options, correct, wrong: [..] | msg, lines?, revised?, aporia? }`
- `revised` is a string or `[who, text]`.
- The claim card is struck through and rewritten as the dialogue goes on. The counter «🦉 Jeg vet at jeg ikke vet»
  counts the moments with `aporia`.
- Resolves `{ first, mistakes, aporia, claims }`. Test hook: `window.__solve`.

### Quest helpers (`js/quests/krle/felles.js`)

- `facing(from, to)` – the angle from one point towards another.
- School library: `inLibrary(G)`; `goLibrary(G, { fade, board: [q, sub], place: { id: 'atName' | [lx, lz] } })`
  (`ringN` faces the centre of the circle); `leaveLibrary(G)` (out through the school door).
- Home: `goHome(G, props, { fade, place })`, `leaveHome(G, at)`.
- `observe(G, { by, text, look, ask, wait, options? })` – the look / ask / wait pattern («se på / spør / vent»):
  - each choice can be taken once, and «vent» ends it;
  - the pupil is never asked to take part in a religious act;
  - resolves with the list of choices, for example `['se', 'spor', 'vent']`.
- `record(G, from, text, title)` and `episode(G, title, text)` save to «Opptak».

### Foreign words in the language check (`js/core/lang.js`, `js/ui/ui.js`)

- `allowForeign(...words)` adds words to a whitelist of foreign words.
- `⟨…⟩` in a text marks a foreign word the check skips. The brackets are not shown in the dialogue (`ui.say` and
  `ui.choose` remove them); the helper `shown(text)` does the same. Note that `sorter.js` does not strip them.

### The teacher lock (`js/core/laas.js`)

Generic and reusable; first used by 8. trinn, Akt IV «Minnet».
- Any act can set `locked: true`. Optionally `readFirst: true` adds «· les før bruk» to the kicker.
- On the start page the card shows 🔒 and the text `LOCKED_TEXT`, with no play or practice buttons.
- In `game.js` a locked act stops at the loading screen with the same text; `game.html?akt=…` cannot bypass the lock.
- Unlocking (no backend; stored per browser in localStorage under `nyvik-opplast`):
  - the teacher gives the class the link `index.html?apne=krle8_minnet`, or `game.html?akt=krle8_minnet&apne=krle8_minnet`;
  - several acts can be opened at once, comma-separated;
  - `?las=<id>` locks the act again.
- It is a soft lock: it stops pupils who start the act by accident, not anyone determined. The teacher's guide
  should say this.
- Reuse: set `locked: true` on the act entry (for example the naturfag acts for aims 20–21) and give the class the
  `?apne=` link.

### Private texts (`state.privateTexts`)

Built for 8. trinn, Akt II (see that section); any act can use the same `state.privateTexts` shape and the
«Bare for deg» section in `js/ui/summary.js`.

## 8. trinn, Akt I – Undringa (philosophy, Socrates, weeks 36–37) · draft

`krle8_undring`, registry `js/acts/krle/krle8_undring.js`, `next: 'krle8_identitet'`. The 8th-grade card in the
catalogue says that Akt I is a draft that must be fact-checked.

The class makes the podcast «Undringspodden – Nyvik tenker, tror og tviler» with the school librarian Hedda Brekke.
The law stone takes the pupil to the agora in Athens, first around 400 fvt and then in 399 fvt.

### Quests

| # | id | Title | What the pupil does |
|---|---|---|---|
| 1 | `hvorfor` | Hvorfor? | Looks after Liv (5), who asks «hvorfor?» at the jetty, the café and the fountain. Sorts eight questions into philosophical, scientific and practical, and answers 2 questions. The phone gets its first recording. |
| 2 | `torget` | Torget i Athen | Gets the podcast frame in the school library and puts events on a timeline. Through the law stone to Athens, where Socrates tests the pupil's definition of courage. Watches a sacrifice at the altar (look / ask / wait). Watches Socrates and Lysis talk about friendship and asks the next question. Learns about maieutics. 2 questions. |
| 3 | `spor` | Spør tilbake | Finds counter-examples to the claims of Sander, Kaja and Petter, in any order, and picks a better version of each. Sorts answers into argument, ad hominem and master suppression technique (hersketeknikk). 1 question. Free text: «Når skiftet du mening?» |
| 4 | `rettssak` | Rettssaken mot Sokrates | Hears the charges and the defence in 399 fvt and counts a sample of the votes. At the prison the pupil hears both sides when Crito offers escape, gives their own opinion and writes one reason. The death is told, not shown. Back in Nyvik: a conversation circle in the school library, and an episode text with a concept check saved in «Opptak». |

Deep dives (tidsglimt):
- `glimt_filosofer` – «Tre greske filosofer», in Nyvik at (18, −26)
- `glimt_hule` – «Hulelignelsen», on the agora in Athens

Pictures: `img/g_filosofer.svg` and `img/g_hule.svg`. The Begrepsboka has 13 terms. Facts:
`docs/fakta/krle8_undring.json`, 16 items (k-0-01, k8-1-01 … k8-1-15), all `åpen` except the fiction item.

Language: Kaja writes nynorsk (family `nabo_kari`); everyone else writes bokmål (the pupil, Guro, Liv, Petter,
Sander, Hedda and the people of Athens).

### Athens (`js/world/krle_athen.js`)

The act's addon, but reusable.
- The agora lies at x = −900 and is flat within ±30 m, with a ring of dry hills around it.
- Buildings and places: a stoa with 12 columns, the Altar of the Twelve Gods, four market stalls, a fountain house,
  a court with benches, a speaker's platform, two urns and a water clock, a prison, a boundary stone (horos),
  trees, and the Acropolis as a backdrop.
- About 15 draw calls; the group is shown only when the player is there.
- `G.athen = { at(lx, lz), spots, inside(x, z), A }`; `spots`: `arrive`, `horos`, `stoa`, `altar`, `lysis`,
  `court`, `jurors`, `prison`, `fountain`.
- Spots: `athen_horos`, `athen_altar`, `athen_domstol`, `athen_fengsel`.

### Tested

Full autopilot on Lav (first person) and Middels (third person): all 4 quests and both deep dives, 0 JS errors,
0 language problems, 11 of 11 tasks right first time. Resume tested from four points (the agora, the school
library, Athens in 399 fvt, the conversation circle). `index.html?ove=krle8_undring` loads. The phone in `akt4`,
`nat8_tjernet` and `saf10_velferd` still has four tabs without «Opptak».

## 8. trinn, Akt II – Hvem er jeg? (existential questions, identity, weeks 38–44) · draft

`krle8_identitet`; test week 43/44. Today's Nyvik, podcast frame («Undringspodden», episode 2). `podcast: true`;
`next: 'krle8_jodedom'`.

### Files

| File | What |
|---|---|
| `js/acts/krle/krle8_identitet.js` | Act registry (rooms `skolebibliotek` and `heim` from `world/krle_rooms.js`, addon, 5 quests, 2 deep dives). |
| `js/world/krle_identitet.js` | Addon: boat shed with Mari's rowing boat (the planks are one InstancedMesh, `G.ident.setPlanks(n)`), the «Smedslekta i Nyvik» display board by the bicycle workshop's west gable, Karin's garden (white house −22, 17), an APOTEK sign (yellow house 22, −13), a door spot for Torunn (green house 30, −1). Spots `naust`, `portretter`, `hage`, `apotek`, `hus_torunn`; `G.ident = { PLANKS, at, setPlanks }`. |
| `js/ui/krle/identitet_skip.js` | `runSkip` – an SVG boat; tap the 8 old planks (callback `onPlank(n)` recolours the 3D boat); the owner comments at given counts. `window.__solve`. |
| `js/ui/krle/identitet_venn.js` | `runVenn2` – a two-circle sorter arv / miljø / begge. `window.__solve`. |
| `js/quests/krle8/identitet/felles.js` | `stand`, `placeAt`, `near`, `inTown`, `keepPrivate`, `questionBox` (the question box and spot `kb_post` in the school library, added at runtime). |
| `js/quests/krle8/identitet/q1_posten.js` … `q5_episoden.js` | The five quests. |
| `content/krle8/identitet/` | folk, begreper (13 terms, 7 goals), q1–q5, tidsglimt. |
| `img/k8i_sartre.svg`, `img/k8i_tvilling.svg`, `img/k8i_bilder.svg` | Deep-dive pictures and the «three photos» picture. |
| `docs/fakta/krle8_identitet.json` | k8-2-01 … k8-2-15 (13 `åpen`, 2 fiction). |
| `js/ui/summary.js` | The privacy addition (see below). |

### Quests

1. **Undringsposten** (`posten`) – school library: Hedda's question box. Sort 10 notes into existential / other,
   2 questions, write your own existential question (private).
2. **Theseus' skip** (`skip`) – boat shed: replace all 8 planks (the UI and the 3D boat follow), take a stance
   (3 options, no right answer, each answered), the second-boat twist (Hobbes), 1 question; then three photos of
   yourself → pick what has stayed the same.
3. **Arv og miljø** (`arv`) – Tiril at the portrait board: 10 traits into arv / miljø / begge, 1 question (twin
   research), pick at least 3 of your roles, pick one thing that shaped you that you didn't choose.
4. **Fire svar** (`svar`) – podcast interviews in any order: Torunn (Christian, inside her house = the `heim` room
   with props `torunn`), Karin (humanist, garden), Yasmin (Muslim, pharmacy), Sander (unsure/agnostic, the sports
   pitch). Each one: «Hva gir livet mening for deg?», a follow-up the pupil chooses (open → a fuller answer and
   5 points; leading or stereotyping → a polite correction from the person; off-topic → a joke and a redirect),
   «Hva tror du skjer når vi dør?», a line about diversity within the tradition, and a recorded clip. Then in the
   library: sort 8 statements into inside / outside perspective, 2 questions.
5. **Episoden** (`episoden`) – revision: 4 stations in the library in any order, hosted by classmates
   (Filosof-quiz, Begrepsstafetten, Eksistensielt eller ikke? (a sort), Innenfra eller utenfra?), at most
   2 questions each; then the closing text «Hvem er jeg, og hva gjør meg til den jeg er?» (`writeWithHint`, needs
   3 concepts) → the privacy choice → `episode()`.

Deep dives: `glimt_eksistens` (Sartre, Paris 1945) at (−8, −24) after Q2; `glimt_tvilling` (twin research) at
(20, 2) after Q3.

### Personal texts stay private (plan default 5)

Personal texts (Q1's own question, Q5's closing text) are **not** written to `state.texts`.
`keepPrivate(G, key, text, share)` stores them in `state.privateTexts[key] = { text, share }`. After the Q5 text
the pupil chooses «Bare meg» or «Vis for læreren».

`js/ui/summary.js` (backwards compatible; does nothing without `state.privateTexts`) has a section «Bare for deg»
that lists them, each with a «Vis for læreren» checkbox (toggles `share` live and saves via `onSave` or
`window.__G.save`). Unshared texts are left out of the copied text and hidden in print (`@media print`); shared
ones are added under «Refleksjoner» in the copied text.

### Language

Nynorsk families: `fiskar` (Mari), `smed` (Tiril, Torunn), `nabo_kari` (Kaja, Karin). Bokmål: Hedda, Yasmin,
Sander, Even. UI objects with bokmål text use `by: 'du' | 'forteller' | 'hedda'`; nynorsk lines are only in
`[speaker, text]` pairs. Two nynorsk quotes in Q4's (bokmål) sort are wrapped in ⟨…⟩, and the quest strips the
marks before showing them.

Tested: full autopilot on Lav and on Middels in third person, 0 errors, 0 language problems, 18 of 18 right first
time.

## 8. trinn, Akt III – Pakta (Judaism, the living religion, weeks 45–48) · draft

`krle8_jodedom`, `next: 'krle8_minnet'`. The mechanic is «Spør, ikke gjett», handled by the helper `askAround` in
`js/quests/krle8/jodedom/felles.js`:
- the pupil picks questions until N good answers have come back;
- a question that guesses or builds on a stereotype gets a polite correction, and its «better way to ask» is
  stored in `state.bedre`;
- at the end of the act `betterList()` writes `state.choices.bedre`, which shows in the summary as
  «Spørsmål du kunne stilt bedre: …».

| # | id | Place | What happens |
|---|---|---|---|
| 1 | `shabbat` | Stern house door (`stern_dor`), then `heim` (Stern props) | Candles and kiddush through `observe` (look / ask / wait, never take part). `askAround` (3 good answers). 2 questions. A podcast clip. |
| 2 | `pakten` | School library | Ruth: story cards in order (`js/ui/krle/jodedom_rekke.js`, no years). 2 questions. Torunn (nn) on the Tanakh and the Abrahamic religions. 2 questions. |
| 3 | `synagogen` | School door, trip by fade, `synagoge` | An optional kippah (no right answer). An open list: find 5 features (Noa explains each). The rabbi carries the Torah to the bimah (the 6th feature; attached to the rabbi's torso, never in the inventory). `askAround`. Sort the books of the Tanakh. 1 question. |
| 4 | `aaret` | Café | A year wheel with 6 holidays (`js/ui/krle/jodedom_kalender.js`). Noa's bat mitzvah. A party menu that suits kosher, halal and vegetarian (multi-correct `ui.ask`). |
| 5 | `mangemaater` | Library circle | Sort 8 statements into ortodoks / liberal / sekulær / alle. Hillel and Jesus (Torunn). A map with rounded figures (`img/k8j_verden.svg`). The episode «Hva er jødedom – for Noa, Rakel og Ruth?» (`writeWithHint`, needs 3 concepts). |

- **Deep dives:** hebraisk, regel, verden (`img/k8j_*.svg`).
- **Begrepsboka:** 22 terms.
- **Facts:** `docs/fakta/krle8_jodedom.json`, k8-3-01 … 12.
- **World:**
  - `js/world/krle_jodedom.js`: the Stern name plate and mezuzah on the red house at (−28, −12), the spot
    `stern_dor`; exports `STERN`.
  - `js/world/krle_jodedom_rooms.js`: the `synagoge` room at [700, −480], with spots `syn_aron`, `syn_ner`,
    `syn_menora`, `syn_stjerne`, `syn_bimah` and `syn_utgang`. Also exports `torahScroll()`.
- **Family:** `synagoge` (the rabbi, nb) is in `content/familier.js`; `content/krle8/jodedom/folk.js` also adds it
  to its extended FAMILIES export.

Tested: full autopilot on Lav and on Middels in third person, 0 errors, 5 of 5 quests, 16 of 16 right first time,
0 language problems; resume from four points; `?ove=krle8_jodedom` loads.

## 8. trinn, Akt IV – Minnet (Jewish history, the Holocaust, Jews in Norway, weeks 47–51) · draft, locked

`krle8_minnet`: `locked: true, readFirst: true, next: null` – the teacher reads the act first and opens it with the
teacher lock (see Shared pieces).

**Rules followed:**
- No score, timer, bonus or `ui.ask` in q2 and q3.
- Death and violence are told, never shown.
- The museum has no photos of victims.
- The stumbling stones have no names.
- The Stern family talks only about life today.
- Unnamed representatives voice typical arguments, not quotes.
- q1 opens with a content note.

| # | id | Place | What happens |
|---|---|---|---|
| 1 | `paragrafen` | Ruth at the Stern door, law stone, `riksforsamling` | A timeline of real dated events (1814, 1851, 1892, 1942, 1999, 2012). 1814: § 2 is read out (quoted inside ⟨…⟩). 2 questions. 1851: hear 3 arguments (open list), count 12 sample votes (tally); the real result 93–10 (marked open in the facts JSON). |
| 2 | `snublesteinene` | Bus by fade to the street (`js/world/krle_minnet.js`, about (900, 900)) | 3 generic stones (close-up picture `img/k8m_snublestein.svg`). Lay a small stone or stand still (`ui.choose`; every choice gets a reply). Ruth on the bench. No points. |
| 3 | `kildene` | School door, trip by fade, `museum` | 4 source types (`js/ui/krle/minnet_kilder.js`, no points). A made-up denial post in Kildelupen. How to respond (every option discussed). 2 optional wall panels, «26. november 1942» and «Holocaust i Europa» (text only, no points, can be read any time in the museum). |
| 4 | `lysene` | Fountain, then the library at Hanukkah | Noa on being a minority (a reflective choice). Hang the posters. Noa lights the hanukkiah (`observe`). Ruth and Torunn on anti-Judaism. 2 questions. Closing text (`writeWithHint`). |

- **Deep dives:** wergeland, unnskyldning, minoritet. The Holocaust deep dives are museum panels, not glimpses,
  because glimpses carry a quiz and points.
- **Facts:** `docs/fakta/krle8_minnet.json`, k8-4-01 … 12.
- **World:**
  - `js/world/krle_minnet.js` builds the street (spots `gate_*`, `G.gate.laid(n)`). It also exports
    `dressHanukkah(room)`, which adds the hanukkiah, the posters and the spot `kb_plakat` to the school library.
  - `js/world/krle_minnet_rooms.js`: `riksforsamling` [760, −480] with `setYear(1814|1851)`, and `museum` [820, −480].
- **Local families in `content/krle8/minnet/folk.js`:** `eidsvoll`, `storting1851`, `museum`.

Tested: full autopilot on Lav and on Middels in third person, 0 errors, 4 of 4 quests, 7 of 7 right first time,
0 language problems; resume from four points; `?ove=krle8_minnet` loads; the lock works on the start page and in
`game.html`, and `?apne=` / `?las=` open and lock it.

## 10. trinn, Akt 1 – Det hellige landskapet (Indigenous peoples, nature religions, weeks 34–39) · draft

`krle10_urfolk`. Indigenous peoples and Indigenous religions, their characteristics, sacred places, the
Christianisation of Sápmi and Laestadianism, sources and the power to define. The second season of
Undringspodden.

**Draft:** all Sami content must be reviewed by a Sami expert (see `docs/fakta/krle10_urfolk.json`, notes marked
«SAMISK»). Sami religion is shown only through the museum, sources and people today who talk about their own
lives. No sieidi is shown, no rituals are recreated, and the drum is only behind glass.

| # | Quest | Where | What the pupil does |
|---|---|---|---|
| 1 | Verdenskartet | School library | An SVG world map with six Indigenous peoples (`js/ui/krle/urfolk_kart.js`), ILO 169, free text with a hint, 2 questions. |
| 2 | Kjennetegn | Storfjellet | Five stops with Ánde and Elle, «trap» cards, a sort into six characteristics, 2 questions. |
| 3 | Stedet | The viewpoint | Elle tells about a place the family passes in silence; look / ask / wait; the path is closed with a row of stones (with colliders); church / sacred place / national park. |
| 4 | Trommene | The touring exhibition «Sápmi i dag» and Biret's kitchen | The drum behind glass, a timeline of the Christianisation, Biret on the prayer house (bedehuset) and Ánde on what it means to him. |
| 5 | Hvem fortalte? | School library | Kildelupen: a missionary's report, a Sami researcher, a tourist brochure; two museum labels about a Māori figure. |
| 6 | Utstillingen | School library | Choose four exhibits (sacred objects are refused) and link them to concepts (`js/ui/krle/urfolk_utstilling.js`); four revision stations; the episode «Hvorfor er naturen hellig for noen?». |

Deep dives: Trommen som kom hjem (Freavnantjahke gievrie), Lars Levi Læstadius, Drømmetida (text only),
Urfolksdagen 9. august.

Files: `js/acts/krle/krle10_urfolk.js`, `content/krle10/urfolk/`, `js/quests/krle10/urfolk/`,
`js/world/krle_urfolk.js` (Storfjellet and signs in the town), `js/world/krle_urfolk_rooms.js` (museum, kitchen),
`js/ui/krle/urfolk_kart.js`, `js/ui/krle/urfolk_utstilling.js`, `docs/fakta/krle10_urfolk.json`
(k10-1-01 … k10-1-14).

Practice mode: `index.html?ove=krle10_urfolk`.

## 10. trinn, Akt 2 – Mange veier (Hinduism, weeks 43–46) · draft

`krle10_hinduisme`, registry `js/acts/krle/krle10_hinduisme.js`, `next: 'krle10_sammenligning'`. `podcast: true`,
so the phone shows the «Opptak» tab.

It is Deepavali at the Sivakumar family's in the white house (−22, 17):
- Abi is in the class.
- Kumaran is her father, an engineer, and reads the Upanishads.
- Paati is her grandmother, visiting from Sri Lanka, with bhakti to Murugan.

The family does not agree among itself, and that is the point: the act shows the diversity within Hinduism. The
pupil watches and asks, but is never asked to do puja or pray. The rituals use `observe()` (look / ask / wait).
The murti is only ever in its place or in descriptions, never in the inventory.

### Quests

| # | id | Title | What the pupil does |
|---|---|---|---|
| 1 | `deepavali` | Deepavali | Sets out three clay oil lamps on the steps and draws a kolam by the door (its own mini-game). Hears paati tell of Krishna and Narakasura (Tamil, with the oil bath) and Abi of Rama's homecoming. Carries sweets to Kaja (nn), who asks why one festival can have several stories, and to Petter. 2 questions and a recording. |
| 2 | `eng` | Én og mange | Inside the family's home: paati at the home altar (look / ask / wait). Matches symbols to gods: Shiva, Vishnu, Rama, Krishna, Devi, Ganesha and Murugan. Hears Kumaran on Brahman and atman, paati on Murugan, and Abi, who is somewhere in between. 2 questions. |
| 3 | `veier` | Tre veier | Karma-marga at Kumaran's food distribution by Kremmer'n. Jnana-marga at a reading evening in the school library (look / ask / wait). Bhakti-marga at paati's evening puja (look / ask / wait; prasadam with no demand to eat). Sorts nine actions into the three paths. 2 questions. |
| 4 | `hjulet` | Hjulet | Places samsara, atman, karma, dharma and moksha on the wheel with Abi at the bench by the fountain (`hjul.js`). A debate with Sander, Abi and Kumaran: is the caste system religion or society? The pupil picks a view and then gives the strongest argument for a view they don't hold (the question depends on the answer). A question about the 1950 constitution. 3 questions. |
| 5 | `templet` | Tekstene og templet | A fade to a Tamil temple (kovil) in the city: shoes off, gopuram, pillared hall, a stop at the line in front of the garbhagriha (only warm light, no figure is shown) and darshan. Sorts texts into shruti and smriti on the bench with the priest. 2 questions and a recording. |
| 6 | `idag` | Hinduisme i dag | Tags six made-up posts in Abi's feed as religion, culture, politics or commerce, where several may fit (`hinduisme_feed.js`). A question about Hindu nationalism. Mats and paati disagree about yoga at the yoga studio. Makes the episode «Mange veier – Hinduisme i Nyvik» in the school library (free text with a concept check, at least 3 concepts). 2 questions. |

Deep dives (blue stones in Nyvik):
- `glimt_norge` – «Hinduer i Norge» (−10, 9), opens after quest 1
- `glimt_ganges` – «Varanasi ved Ganges» (20, −24), opens after quest 3. Picture: `img/k10h_ganges.svg`, animated.
- `glimt_gandhi` – «Gandhi og ahimsa» (2.5, −21), opens after quest 4
- `glimt_ambedkar` – «Ambedkar» (−8, −24), opens after quest 4

The Begrepsboka has 31 terms. Facts: `docs/fakta/krle10_hinduisme.json`, 14 items (k10-2-01 … k10-2-14); 3 are
fiction, and k10-2-08 (BJP and Hindu nationalism) is marked «åpen (H)». The plan asks for a Hindu reader for most
items.

Language: Kaja writes nynorsk (`nabo_kari`); everyone else writes bokmål. The priest has the family `kovil`.

### Files

**World – `js/world/krle_hinduisme.js` (addon):**
- The Sivakumar house has a name plate, the town spot `hus_siva`, three oil lamps with point lights (`lampe_1..3`)
  and a kolam on the ground (`kolam`).
- The sign «YOGA NYVIK» hangs on the green house (spot `yoga`).
- The food distribution with a banner stands by Kremmer'n (spot `matbod`).
- `G.krleH` gives the places (`spots`), `setLamps(n)`, `showKolam(on)` and `face(from, to)`.
- The lamps and the kolam stay after quest 1, also when the game is resumed from a save.

**The temple – `js/world/krle_hinduisme_rom.js`:**
- `buildInterior(G, 'kovil')`: origin (940, −480), 14 × 24 m.
- Contents: a shoe rack, a gopuram in five colours, a pillared hall with lamp stands and bells, a bench and a
  welcome board. The sanctum has a vimana and a golden door with warm light.
- The line and the brass railing have colliders, so the pupil cannot go in.
- Spots: `kv_sko`, `kv_gopuram`, `kv_hall`, `kv_linje`, `kv_benk`, `kv_ut`.
- `dressHome(room)` decorates the home altar in the shared `heim` room without changing `krle_rooms.js`: a symbol
  panel, a small brass murti behind the glass, a flame with a glow and a marigold garland. The decoration is
  visible only with `setProps('sivakumar')`.

**Mini-games in `js/ui/krle/`** (all with `window.__solve`):
- `hinduisme_kolam.js` – draw the big circle dot by dot, then four loops.
- `hinduisme_symbol.js` – symbol → god. The icons are drawn in SVG, and no gods are shown.
- `hjul.js` – the samsara wheel with five places and arrows that are drawn when everything is right.
- `hinduisme_feed.js` – a phone feed with several tags per post (`tags` is required, `also` is allowed).

**Quests:** `js/quests/krle10/hinduisme/felles.js` has `who` (places people outside), `dressTown`, `goSiva` and
`leaveSiva` (at home with the decorated altar), `goKovil` and `leaveKovil`. The quests are `q1`–`q6`.

Tested: full autopilot on Lav and on Middels in third person, 0 errors, 0 language problems, 23 of 23 right first
time; resume from 7 points; `index.html?ove=krle10_hinduisme` loads.

### Open points

- The placement of the deep-dive stones has not been checked visually (they share coordinates with glimpses in
  other acts, but the acts are never shown at the same time).
- All the content should be read by a Hindu reader (the facts list), and the teacher should look at k10-2-08 and
  k10-2-09.
- Wanted changes in shared files:
  - Consider moving `js/quests/nat/fritekst.js` to a shared place; the KRLE acts import it from naturfag.
  - `krle_rooms.js`: the Sivakumar home altar is a closed box with a glass door, so its contents can't be seen.
    The act puts a painted «inside» picture in front of the glass instead. A shared solution in the room would be
    tidier.
  - (`kovil` is now in `content/familier.js`; `content/krle10/hinduisme/folk.js` keeps a local fallback.)

## 10. trinn, Akt 3 – Lysfestene (the comparison presentation, weeks 47–01) · draft

`krle10_sammenligning`. December in Nyvik. The pupil compares Hinduism with a tradition they choose freely:
Christianity (offered first), Judaism, secular humanism or Sami religion. Undringspodden makes the year's last
episode. It is the last act of 10th grade before Buddhism, which comes in the spring term (`next: null`).

| # | Quest | What happens | Mechanics |
|---|---|---|---|
| 1 | `velg` – Velg sammenligning | Hedda shows the grid in the school library. The pupil chooses what to compare Hinduism with and fills in the Hinduism column. | `ui.choose` (free choice) and the grid `js/ui/krle/sammenlign.js`: 2 columns × 7 rows, each card shows its source. The column is filled in already if Akt 2 has been played on this computer (localStorage `nyvik-krle10_hinduisme-lagring`, `quest ≥ 3` or `finished`). 2 questions. |
| 2 | `intervju` – Intervjuet | The pupil interviews insiders: Torunn and the parish priest Marit Aune in Nyvik kyrkje, Rakel and Noa Stern at home (`hus_stern`), Karin at home (`hus_karin`) or Ánde in the library. | «Spør, ikke gjett»: 3 rounds of `ui.choose`, where one question is open. Guesses and leading questions get a friendly reply and the pupil tries again (the first try is recorded). Free text «Hva overrasket deg?». The answers become cards in the second column. The pupil picks a fair rewording of an unfair textbook sentence and says what made a question good. |
| 3 | `lys` – Lys i mørket | The light festival on Brønntorget on a Sunday evening: four stalls where the hosts speak in the first person. An Advent service in Nyvik kyrkje. Sander and Torunn disagree about Christmas. | Four stalls (Deepavali, Hanukkah, Advent star and Lucia, a solstice bonfire). In the service the only choices are `observe` (look / ask / wait); the pupil sits and listens. Similarities and differences between Deepavali and the partner's festival (`js/ui/krle/sammenlign_venn.js`, which wraps `identitet_venn.js`). One question and the free text «Er jula tro eller kultur? To syn». |
| 4 | `presentasjon` – Presentasjonen | Four slides: a similarity, a difference, a quote from the inside and the sources. The pupil presents in the circle of chairs, and Kaja and Sander ask one question each. The last episode at the microphone. The class's own light festival in the schoolyard. Ánde asks «Hvem var egentlig Buddha?». | `js/ui/krle/sammenlign_slides.js`: three drafts per slide (weak drafts explain why), at least 3 concepts per tradition (a decoy concept from the wrong tradition is refused), a preview. The slides and concepts go into `state.choices.presentasjon` (the teacher summary). |

**Places.**
- Nyvik kyrkje (`js/world/krle_kyrkje.js`) is a new, reusable building.
  - Outside: a white long church at (−36, 10) with a tower and a door to the east, a stone wall with a gate and a
    few gravestones. Spots `kyrkje` and `kyrkjeport`.
  - The interior `kyrkje` (ORIGIN 1000, −480): pews, an altar with a violet cloth and a simple cross, an altar
    rail, a pulpit, an Advent candle holder and an organ.
  - API: `room.advent(n)`, `room.service(on)` (merged, simple figures in the pews) and `room.ladder(on)`.
  - God is never depicted.
- The light festival (`js/world/krle_lysfest.js`, the act's addon): four stalls around the fountain with the spots
  `bod_*`, and the door spots `hus_stern` and `hus_karin`.
- Otherwise the school library and the living room (`heim`) from `js/world/krle_rooms.js` are used as they are.

**People and language.**
- Nynorsk: Torunn and Tiril (`smed`), Karin and Kaja (`nabo_kari`), Marit Aune (`kyrkja`).
- Bokmål: everyone else.
- The insiders speak only for themselves and say that others in the same tradition may think differently.

**Deep dives:** Advent and the church year, Human-Etisk Forbund, Lucia.

**Facts:** `docs/fakta/krle10_sammenligning.json` (k10-3-01 … 14). The Sami content is a DRAFT and must be reviewed
by a Sami expert, as in Akt 1.

**Test hooks:** `window.__solve` is set in all three new UIs.
