# Nyvik – et samfunn blir til

A 3D browser game for Samfunnsfag, 8th grade (LK20). The pupil follows the village of Nyvik by the
fjord through the ages, from a camp of hunter-gatherers to a modern town. It covers blocks 1–7 of the 8th-grade topics (see `../docs/8trinn-gjennomgang.md`):

| Act | Era | Theme |
|---|---|---|
| **I Flokken** | The camp by the fjord | Identity (personal and social), the building blocks of identity, humans as herd animals, why we live in societies. |
| **II Bygda** | The village | Roles, norms, gender roles, group pressure, role conflict, socialisation, values. Ends with Høstfesten (revision). |
| **III Tinget** | The village → today | Dictatorship/democracy, monarchy/republic, separation of powers, the Storting, the government, the courts. |
| **IV Nettet** | Nyvik today | Source criticism, facts/opinions, freedom of expression, digital traces, privacy and consent. |

## First or third person

<kbd>V</kbd> (or the 🎥 button) switches between first and third person in every act; the choice is
remembered on the device. The player's body is built on first use: an act's `LOOKS.du`, otherwise one
per era (`G.setView` in `js/game.js`). In third person the camera stops before walls and colliders, and
under the ceiling indoors (`room.height`, default 3.4 m).

## Graphics

The look is «Forfinet», chosen from the five styles in `../prototype5/`:
- Log houses with corner overhangs and turf roofs with tufts.
- Textured wood, stone and cloth.
- People with eyes that blink, brows, a mouth that moves when they talk, and hands.
- Layered pines and birches.
- The fjord with foam along the shore.

The shared materials, trees and water are in `js/world/style.js`, and the people in `js/chars/` (`rig.js`, `body.js`, `head.js`). People get more detail on higher quality levels, and their face details are hidden beyond 14 m to save draw calls.

## Running it

From the repository root:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/game/>. The start page (`index.html`) lets the pupil pick subject and
grade (8.–10. trinn) and shows the acts for each term, with their status (not started / in progress /
finished). The game itself is `game.html`; opened without parameters it shows a plain list of the
8th-grade acts. Each act has its own save in the browser (localStorage), so
acts can be played in any order. When an act is finished, the summary has a «Videre til neste akt» button.
Three.js r160 is included in `vendor/three/` (MIT license), so the game needs no CDN and works offline once served.

- `game.html?akt=akt1&autostart=ny` (or `fortsett`) starts an act directly. Old links without
  `game.html` (`/?akt=…`) are forwarded by the start page.
- `game.html?sjekk=1` runs the language check for **all** acts and writes any problems to the console.
- Graphics level: Auto / Lav / Middels / Høy on the start screen.

Controls:
- WASD/arrow keys to walk, Shift to run, click the view to look around.
- **E** to talk/use, **1–4** to switch role, **B** for Begrepsboka.
- **M** for the phone (Act IV).
- **N** for Notatboka: free notes, also in the middle of a conversation (also the 📝 button and the ☰ menu). There is one notebook for all subjects, kept only in the browser (`localStorage 'nyvik-notatbok'`). «📍 Hvor er jeg?» inserts the act, quest and time, so it doubles as a playtesting log; «Last ned» saves it as a .txt file. `js/ui/notebook.js` is loaded the first time it is opened.

On phones, tablets and touch-screen Chromebooks, on-screen controls appear by themselves (`js/core/touch.js`, loaded only when needed):
- The left thumb steers a joystick: up/down walks, left/right turns, and pushing it all the way runs.
- Dragging a finger anywhere else on the view looks around.
- The round ✋ button, or tapping the prompt itself, talks/uses.
- Roles, Begrepsboka, Notatboka and the phone are buttons. ⛶ switches to full screen. Landscape works best.
- `?touch=1` forces the touch controls on a desktop.

## Act I – Flokken (max 2–3 questions per interaction)

The pupil is a teenager from today who wakes up in a camp by the fjord, long before Nyvik was a village,
with no memory. The people in the camp are the ancestors of the families in the later acts.

| # | Quest | Theme |
|---|---|---|
| 1 | Hvem er jeg? | Aslak sends you to Gyda by the shore. **Identity** (*idem*), then sort Embla's traits into **personal and social identity**. |
| 2 | Minnebitene | Nine glowing memory shards around the camp. Each one shows a picture from *your own* life today (family, friends, language, culture, interests, beliefs, home, experiences, online communities): the **building blocks of identity**. Then pick your three most important ones. |
| 3 | Stormen | A storm is coming. The log for the shelter is too heavy for one person: recruit Mira (**division of labour**), Amir (**herd animals**) and Siri (**exclusion**), lift it together and watch the shelter go up as the storm hits. |
| 4 | Flokken | The storm night: why do people live in **societies**? Write a reflection. Next morning the flock carves its first **rules** into the big stone (you choose three). This is the law stone of every later act, and Act II shows your rules at the top of it. Touching it takes you to Act II. |

Deep dives: the first people in Norway (the ice age and the Alta rock carvings), and Maslow's hierarchy of needs.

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

## 10. trinn, Akt 1 – Fellesskapet (the welfare state, weeks 34–41)

Nyvik today, two years after Act IV. Standalone: no 8th-grade save is needed. Content in
`content/saf10/velferd/`, quests in `js/quests/saf10/velferd/`, world additions in `js/world/velferd.js`.
Facts and sources: `docs/fakta/saf10_velferd.json`.

| # | Quest | What happens |
|---|---|---|
| 1 | Hverdagsjakten | The homework as a hunt: find 5 of 7 welfare services; «Hva om det ikke fantes?» turns the world grey. |
| 2 | Gudruns 1945 | Through the law stone to 1945 (sepia, no cars or street lamps): deliver food, choose 3 of 6 reforms. |
| 3 | Spleiselaget | The class is the municipal council: income vs costs, 2 of 4 needs, a property-tax vote; redistribution and progressive tax. |
| 4 | Eldrebølgen | Nyvik's population 2025→2060 (`js/ui/pyramide.js`), Guro's prioritising dilemma, the challenges – and the wind farm as «the answer». |
| 5 | Velferdsquizen | Revision for the week-41 test: four stations, then a text at the law stone. |

Deep dives: Gjenreisingen (Gerhardsen), Oljefondet (spend 3 % or 10 %?, `js/ui/oljefond.js`), Velferd i verden.

## Naturfag, 8. trinn, Akt 1 – Myrtjernet (living nature, weeks 36–42) · draft

Plan: `docs/naturfag-plan.md`. Today's Nyvik, the 8th-grade autumn. The kommune wants to fill in Myrtjernet,
a forest pond west of the town, for a car park; the class is Nyvik's «forskarlag» and must find out what
lives there first. Registry `js/acts/nat.js` (merged into `js/acts.js`), content in `content/nat8/tjernet/`,
quests in `js/quests/nat8/tjernet/`, the pond in `js/world/myrtjernet.js` (the bowl and the bog come from
the act's `ponds`, see `world/terrain.js`). Facts: `docs/fakta/nat8_tjernet.json`. Teacher Ingvild Dale
(new family `dale`), Vilde, Kaja and Solveig write nynorsk; the player, Sander, Even, Ánde and the narrator bokmål.

| # | Quest | What happens |
|---|---|---|
| 1 | Feltarbeid | Square analysis in three 1×1 m squares (shore, water, forest edge) with thermometer, pH paper, light meter, dip net and magnifier; the field notebook (`js/ui/nat/feltbok.js`); biotic/abiotic sort. |
| 2 | Kven et kven? | A food chain, then a food web; the frogs disappear (`js/ui/nat/nett.js`). Producers, consumers, decomposers; the web is a model. |
| 3 | Bobler i lyset | Into the naturfag room at the school (`js/world/nat_rooms.js`: benches, sink with eye-wash station, fume cupboard, goggles by the door); goggles on, then waterweed under a lamp on the experiment bench (`js/ui/nat/forsok.js`): change one variable, table and graph, conclusion. The word equation from cards (`js/ui/nat/likning.js`) and a short explanation with a concept hint (`js/quests/nat/fritekst.js`). |
| 4 | Pusten | In the room again: breath through bromothymol blue with room air as the control (`js/ui/nat/blase.js`); yeast balloons in a water bath at different temperatures on the experiment bench (model `gjaer`). Kaja: the word equation for cellular respiration, a sort (photosynthesis / respiration / both). At the rotting log by the pond Vilde has the pupil draw the carbon cycle (`js/ui/nat/kretslop.js`). |
| 5 | Kampen om plassen | Kaja's cress, sown densely and sparsely, a week in fast motion (`js/ui/nat/karse.js`). At the pond: the waterweed mat, a foreign species that shades out the native plants; a sort of competition, predation and cooperation. |
| 6 | Mangfoldet | Count species in the forest square and in the spruce plantation's square (`js/ui/nat/arter.js`); the late blight in a field of clones and a field of four varieties (`js/ui/nat/potet.js`). At the car-park sign the pupil picks the class's recommendation and writes it (saved for the teacher). |
| 7 | Tjernmøtet | Revision before the test: a meeting by the pond with four stations in any order, then the pupil reads the recommendation and the mayor decides. Her decision follows the recommendation; the summary shows both sides. The benches, banner and posters are built in the quest module, so they load only with it. |

The naturfag room is shared by q3–q5 (`js/quests/nat8/tjernet/rom.js`: in and out through the school door, the
whiteboard text per lesson). Deep dives: Van Helmonts pil; Potetpesten i Irland; Snø og beite with Ánde
(North Sami words about snow and grazing – **a draft until a Sami consultant has reviewed it**). Facts page:
`docs/fakta-naturfag-8trinn.html`.

### Shared pieces for the naturfag acts

Each act after Myrtjernet has its own registry file in `js/acts/nat/` (merged by `js/acts/nat.js`). The three
10th-grade acts fill one exhibition, «Nyvik gjennom 4,6 milliardar år», in the library (`js/world/bibliotek.js`
for the sign and the door, `js/world/nat10_rooms.js` for the room: three sections with a case, a label board
and `room.label()`, `room.showCase()`, `room.caseGroup`). New families: `lab` (Nadia Rahimi, nb) and `geo`
(Kristian Nes, nb). The experiment bench (`js/ui/nat/forsok.js`) takes an act's own models and drawings
(`runForsok({ …, models, scenes })`). Addons can react when a room is entered with `G.roomHooks.push(fn)`.
Characters merge their non-moving parts into one mesh per material (`js/chars/rig.js`), about 28 draw calls
per person instead of ~70.

## Naturfag, 8. trinn, Akt 2 – Forskarlaget (becoming a researcher, weeks 43–51) · draft

Plan: `docs/naturfag-plan.md`. Today's Nyvik, late autumn in 8th grade. A rumour on the class chat says the
water in Myrtjernet makes you sick (and that the full moon makes everyone restless). Ingvild: «Korleis kan vi
vite det?» The class learns to turn claims into hypotheses, to be safe in the lab, to measure, to write a lab
report – and tests the rumour with real samples. The act stands alone: everyone is introduced again.
Registry `js/acts/nat/nat8_forskar.js` (merged by `js/acts/nat.js`), content in `content/nat8/forskar/`, quests in
`js/quests/nat8/forskar/`, the gym and the school hall in `js/world/forskar_rooms.js`. Facts:
`docs/fakta/nat8_forskar.json`. Ingvild, Kaja and Tiril write nynorsk; the player, Petter, Sander, Even and the
narrator bokmål.

| # | Quest | What happens |
|---|---|---|
| 1 | Korleis kan vi vite? | Two posts on the phone's class chat. At the school door: sort claims into *can be tested / cannot be tested / already known*; with Even, turn both rumours into testable questions and build «Hvis …, så …» hypotheses (`js/ui/nat/forskar_hypo.js`); with Petter, check the post with the source magnifier (`js/ui/kildelupen.js`). |
| 2 | Labben | In the naturfag room Ingvild has hidden six hazards (unlabelled bottle, loose hair over a burner, blocked eye-wash station, a bag in the walkway, a packed lunch on the bench, broken glass); she gives a hint and markers if asked. Match hazard pictograms to bottles by reading the hazard text, choose protective equipment (`js/ui/nat/forskar_lab.js`), and fill in the risk form with a risk matrix (`js/ui/nat/risiko.js`). |
| 3 | Pulsen | In the gym: a hypothesis, the variables (sort), the 3-click risk check (`risiko.js`, quick mode), then Petter's pulse counted by tapping for 15 seconds × 4, at rest and after jumping jacks; Kaja and Even measure four more. Table with averages and a bar chart (`js/ui/nat/forskar_puls.js`). |
| 4 | Rapporten | In the naturfag room: build the lab report from the pulse experiment, with the pupil's own hypothesis and averages (`js/ui/nat/rapport.js`); then find four mistakes in Sander's report (no control, a missing unit, opinions among the results, a conclusion the data do not support). The report is saved for the teacher. |
| 5 | Mitt eget forsøk | Pick one of four kits (paper towels, salt and ice, music and reaction time, a plant and the light), plan it, take the risk check and run each group three times with realistic noise; judge whether the data support the hypothesis – the music experiment shows no clear difference on purpose (`js/ui/nat/forskar_eget.js`). Write the conclusion. Then at Myrtjernet: water samples from three places plus tap water as the control, a day in the incubator, a colony count against the bathing-water limit (`js/ui/nat/forskar_bakterie.js`): no basis for the rumour – and pond water is still not drinking water. Petter posts the result. |
| 6 | Forskarmessa | In the school hall: build a poster from your own experiment (`js/ui/nat/forskar_plakat.js`; it is then drawn on your stand), answer two questions from the audience, give Tiril «two stars and a wish» on her full-moon poster, and hear why researchers check and repeat each other's work. The summary shows the report, the plan, the conclusion, the poster and the feedback. |

The quests add their own props to the shared naturfag room at runtime (`js/quests/nat8/forskar/rom.js`: the six
hazards, the four kits), so `world/nat_rooms.js` is unchanged. The mini-games share `js/ui/nat/forskar_ui.js`
(choice steps, a bar chart, the test hook). Deep dives: Semmelweis og håndvasken (1847, Wien); Hvordan blir
forskning til? (the research cycle and peer review); Fullmånen (what studies say – **open until fact-checked**).

## Naturfag, 10. trinn, Akt 1 – Jorda (the universe and plate tectonics, weeks 34–39) · draft

Plan: `docs/naturfag-plan.md`. Today's Nyvik, the autumn of 10th grade. The class builds the first room of an
exhibition in the library, «Kvar kjem Nyvik frå?»: from the stars to the rocks under the town. The act stands
alone: a short recap at the start, and everyone is introduced again. Registry `js/acts/nat/nat10_jorda.js`
(merged by `js/acts/nat.js`), content in `content/nat10/jorda/`, quests in `js/quests/nat10/jorda/`, the world
in `js/world/jorda_nyvik.js`. Facts: `docs/fakta/nat10_jorda.json` (n10-1-01…43). Ingvild Dale, Tiril and Kaja
write nynorsk; the player, Kristian Nes (geologist, family `geo`), great-grandmother Gudrun, Even and the narrator write bokmål.

| # | Quest | What happens |
|---|---|---|
| 1 | Stjernekvelden | Ingvild presents the exhibition outside the library. In the evening the bus takes the class up to Storfjellet: a night sky with stars, Kristian's telescope (the Andromeda galaxy, redshift). Kaja's balloon universe on the experiment bench (`js/ui/nat/forsok.js` with the model and drawing from `js/ui/nat/jorda_ballong.js`): dots farther away move farther (Hubble). Big Bang, and a sort: what the model gets right and wrong. |
| 2 | Stjernestøv | Still on the mountain: Kaja has found the Ring Nebula. Build a star from a gas cloud, see it make heavier elements, explode as a supernova and gather the dust into a new Earth (`js/ui/nat/jorda_stov.js`). Element cards (C, O, Fe), a sort (made in Big Bang or in stars), why the Earth is special. |
| 3 | Årstidene | Even thinks summer is when the Earth is closest to the sun. In the naturfag room (`js/world/nat_rooms.js`, shared with 8th grade; a globe and a lamp are put on the teacher's bench): the globe-and-lamp model (`js/ui/nat/jorda_arstid.js`) with the sun's height, day length and distance for June and December in Nyvik, no tilt, and Tromsø in December. Then the homework: explain it to great-grandmother Gudrun by the fountain (free text with a concept hint). |
| 4 | Jordskjelvet | A small, harmless earthquake (the camera shakes). At the jetty Kristian and the pupil read three seismograms (P and S) and find the epicentre with three circles; then build the Earth's layers and send waves through: S-waves stop at the liquid outer core (`js/ui/nat/seismo.js`). |
| 5 | Puslespillet | In the library's exhibition room (`js/world/nat10_rooms.js`): fit South America to Africa and find the same rocks, Glossopteris, Mesosaurus and glacial scratches on both sides; a timeline of the discoveries from Wegener to GPS (`js/ui/nat/jorda_pusle.js`). Why the theory was accepted only after 1960. |
| 6 | Platene | Kristian's plate-boundary simulator at the café (`js/ui/nat/plater.js`): apart, ocean against continent, continent against continent, past each other; then place Iceland, the Himalaya, the Andes and the San Andreas Fault on a world map. |
| 7 | Steinen fortel | Through the law stone to Nyvik 400 million years ago (continents collide, the Caledonian mountains rise) and 20 000 years ago (the ice sheet). Back today: glacial striations on the rock slab by the law stone and the folded layers of the shore cliff; a sort. In the exhibition room: three revision stations, then labels for the three objects in the «Jorda» case (meteorite, seismogram, folded rock; free text with concept hints). The first room opens; the summary shows the labels. |

Storfjellet is a small low-poly plateau of its own, built far outside the town (x = 900) in
`js/world/jorda_nyvik.js`. The same ground mesh has three vertex-colour palettes and three small prop groups:
`natt` (stars, telescope, the balloon table, the bus, a seismometer), `kollisjon` (bare rock, a narrowing sea,
mountains that rise while you watch) and `is` (white ice with a few peaks sticking up). The time hops are these
palettes and props, not a second terrain. The sky module has no night, so `G.jorda.look(name)` lays the look
over the sky every frame and puts the earlier values back afterwards. The world file also adds the library
sign and door (`js/world/bibliotek.js`), a seismometer by the jetty, a laptop at the café, the shore cliff
with folded layers and the rock slab with striations. The exhibition room is shared by the three 10th-grade
acts; this act fills the west wall's case (`js/world/jorda_montre.js`), and the case is filled again when the
room is entered after a reload. Deep dives: Lemaître og Hubble; Wegener på Grønlandsisen; Marie Tharp og
havbunnskartet; Den kaledonske fjellkjeden.

## Naturfag, 10. trinn, Akt 2 – Arven (heredity and genes, weeks 41–46) · draft

Plan: `docs/naturfag-plan.md` («10. trinn · Akt 2» and the genetics rules in 5.5). Today's Nyvik, the autumn
of 10th grade. The library is putting up an exhibition, and the class is responsible for the case about heredity:
«Why do we look like our parents – but not exactly?». The act stands alone: everyone is introduced again.
Registry `js/acts/nat/nat10_arven.js` (merged by `js/acts/nat.js`), content in `content/nat10/arven/`, quests
in `js/quests/nat10/arven/`. Additions to the town are in `js/world/arven_by.js`: oldemor Gudrun's greenhouse west
of her house, Tiril's rabbit hutch by the bicycle workshop, and the library sign and banner (`world/bibliotek.js`).
Gudrun's greenhouse inside is `js/world/arven_rooms.js`. Facts: `docs/fakta/nat10_arven.json`. Ingvild, Tiril and
Kaja write nynorsk; the player, oldemor Gudrun, Sander, the researcher Nadia Rahimi (family `lab`) and the narrator write bokmål.

Genetics without stigma: the act uses peas, rabbits, snapdragons and made-up traits. The only real human example
is red-green colour blindness, shown with an unnamed family. No named person has a hereditary disease, and the
pupil never draws a pedigree of their own family. The rabbit model (one gene, brown or white) is called a
simplification in the game. The Mendel deep dive also says that tongue rolling and earlobes are not simple
Mendelian traits.

| # | Quest | What happens |
|---|---|---|
| 1 | Oppskrifta | In the naturfag room (`world/nat_rooms.js`), use the microscope to zoom from organism to cell for a pea plant, a rabbit and a bacterium. Tick the parts of each cell (cell wall, membrane, nucleus, chloroplasts) and a comparison table fills in. Then zoom on: chromosome → gene → DNA. Build the other side of a DNA ladder, A–T and C–G (`js/ui/nat/arven_zoom.js`). |
| 2 | Erteforsøket | In Gudrun's greenhouse: yellow × green peas, then the offspring with each other. Fill in each Punnett square from genotype chips, predict the result, and open the pods to count about 3 : 1 (`js/ui/nat/krysning.js`). Kaja asks about genotype and phenotype. At Tiril's hutch: predict Mokka × Pepper. A week later the litter arrives (five brown, one white), so Pepper must be a carrier. |
| 3 | Tre generasjonar | A three-generation pedigree of Tiril's rabbits (`js/ui/nat/arven_skjema.js`). Some genotypes are certain; for others the answer is «BB or Bb», because the phenotype hides the genotype. Then red-green colour blindness as X-linked inheritance (the same Punnett square UI with X^R/X^r/Y). Back in the greenhouse: pink × pink snapdragons, 1 : 2 : 1 (intermediate inheritance). |
| 4 | Arv og miljø | By the fountain: mutations as typos (a sort: no effect / harmful / useful), identical twins raised apart (natural clones, yet not alike), and a careful introduction to epigenetics as a young field. The pupil explains heredity and environment with a concept hint (saved for the teacher). |
| 5 | Genlaben | A video call in the naturfag room. A laptop on the bench shows the researcher Nadia Rahimi in her lab (a 2D picture, `js/ui/nat/arven_video.js`; there is no 3D lab). The pupil fills a dilemma grid of benefits and risks for CRISPR, GM plants, cloning and gene tests (`js/ui/nat/arven_dilemma.js`), then checks a gene-test advert in Kildelupen (`js/ui/kildelupen.js`). |
| 6 | Arverommet | Revision before the test in the library's exhibition room (`world/nat10_rooms.js`, section `arven`). Three stations in any order: Kaja has a test cross, Tiril the pedigree, Sander genotype or phenotype. Then the pupil picks a title and writes the label (at least three concepts). The label goes on the board, the act's exhibits go into the case (a bowl of peas, a DNA model, a rabbit and a pink snapdragon), and the case lights up. The summary shows the pedigree and the label. |

The rooms are shared through `js/quests/nat10/arven/rom.js`, which handles going in and out of the naturfag room, the greenhouse and the library. Deep dives:
- Mendel og ertene (1865, rediscovered 1900; with the note about tongue rolling)
- Rosalind Franklin og «foto 51» (1952)
- Dolly (1996)
- Genteknologiloven (1993; no portal, told by the narrator)

## Naturfag, 10. trinn, Akt 3 – Slektstreet (evolution, weeks 47–50) · draft

Plan: `docs/naturfag-plan.md`. Today's Nyvik, late autumn in 10th grade. The library is building the
exhibition «Nyvik gjennom 4,6 milliardar år», and the class makes the last case: «Alt levande er i slekt».
Registry `js/acts/nat/nat10_evolusjon.js` (merged into `js/acts/nat.js`), content in `content/nat10/evolusjon/`,
quests in `js/quests/nat10/evolusjon/`. The addon `js/world/evo_world.js` builds the library sign and door
(`world/bibliotek.js`), the mountain area from `world/storfjellet.js` and three looks of its own: early winter
(snow on the ridges and in patches, brown heath, white mountain hares as one InstancedMesh, Vilde's wildlife
camera), after the ice (bare rock, boulders, the last of the glacier, a meltwater river between the two lakes;
palette and props only, the same terrain) and a planned dam at the shallow lake. The shared exhibition room
(`world/nat10_rooms.js`, section `slekt`) gets the act's props on first entry (`felles.js`: a table with four
forelimb skeletons, Darwin's notebook on a lectern, and exhibits that fill the case as the act goes on).
Facts: `docs/fakta/nat10_evolusjon.json`. Ingvild, Vilde and Mari write nynorsk; the player, Even, Petter and
the narrator bokmål.

| # | Quest | What happens |
|---|---|---|
| 1 | Like bein | In the exhibition room: colour the matching bones of a human arm, a bat wing, a whale flipper and a bird wing (`js/ui/nat/evo_bein.js`); the table's 3D bones take the colours afterwards. Homologous organs and a common ancestor. |
| 2 | Notatboka | Even finds a copy of Darwin's notebook. Put Linné, Lamarck, Lyell, Darwin and Wallace, Mendel and DNA on a timeline (`js/ui/nat/evo_tidslinje.js`), then sort Lamarck's giraffe from Darwin's. |
| 3 | Seleksjonsspelet | **Programming (aim 7).** On Storfjellet in early winter the hares are already white. A home-made block editor (`js/ui/nat/kode.js`, 12 KB, no libraries): eight lines with dropdowns (`sett … til`, `gjenta`, `hvis`), a ▶ button, a graph, and «Vis som kode» shows the same program as text. The pupil picks the rule in the `hvis` block and may change only one setting per run; done when raising the mutation rate alone makes the hares keep up better with the snow. Then: one thing the model leaves out (free text with a concept hint) and real research on hares with the wrong colour. The simulation says on the graph that it is a model. |
| 4 | Isolert | Mari's two chars from the deep and the shallow lake. Through the law stone to Storfjellet about 10 000 years ago; the lake model (`js/ui/nat/evo_innsjo.js`): one population while the river runs, two once it dries up. Back today a dam threatens the shallow lake: loss of a population as loss of diversity, and the pupil's stance (no right or wrong). |
| 5 | Livets tre | Build the tree of life from a table of shared traits and DNA similarity (`js/ui/nat/evo_tre.js`); four revision stations (Even, Petter, Vilde, Mari); pick the title and three lines for the case's label, which is written on the label board; the opening night. If the Jorda or Arven act is finished on this computer, their cases light up too (and show `choices.utstilling` from those saves if present); nothing needs them. |

Deep dives: Darwin på Galápagos (1835) og Wallace; Bjørkemåleren og industrien (1850s, Manchester); Røya i
norske innsjøar (Mari, no portal). Free text is saved for the teacher (`state.texts.modell`); the summary
shows the runs of the simulation, the stance on the dam and the label.

## KRLE and norsk

The KRLE acts (the podcast «Undringspodden», 8. and 10. trinn) are described in `README-krle.md`, and the norsk
acts (the writing club at Nyvik bibliotek and Skuleavisa) in `README-norsk.md`. Both files also cover the subject's
shared pieces: the KRLE rooms, phone tab and teacher lock, and the norsk reading and writing modules.

## Øv til prøven (revision mode)

Every act card on the start page (and the ☰ menu in the game) has **Øv til prøven**: the act's questions and
sorting tasks in random order, without the 3D world (`index.html?ove=akt3`, `js/practice.js`). A wrong answer
shows the matching concept from the Begrepsboka, and the end screen lists the concepts to repeat. The questions
are collected from `content/aktN/q*.js` automatically; a task that only makes sense inside the story can opt
out with `ove: false`. Practice never changes the act's score or save; the last and best result is kept in
localStorage (`nyvik-ove`).

## Pictures and animations

All illustrations are hand-written SVG files in `img/` (about 30, 3–8 KB each), with small looping CSS
animations that switch off when the system asks for reduced motion. They are loaded only when shown.

- **Time glimpses (the blue stones):** a time-portal effect showing the year and place, then a picture
  above the narration that can change from slide to slide (`year`, `place` and `pics` in `aktN/tidsglimt.js`).
  In the world the stones float, glow and send up a pillar of light that is visible from far away and fades when you come close.
- **Act I:** the memory shards show dreamy «memory» pictures.
- **Act IV:** the phone feed shows photos, profile pictures and a map of your own location log.
  The comment you write becomes a Nyvik Tidende front page. The source checker shows the photos being checked,
  and Kaja's photo of Petter is shown blurred, because he has not agreed to it being shared.

## Bokmål and nynorsk

The written standard is set per **family** in `content/familier.js`, which all acts share.
A family's descendants hundreds of years later write the same way, so no person ever switches,
and siblings always match. The player belongs to the host family (bokmål).

- **Nynorsk:**
  - smed (Tor – Ivar, Tuva, Jon – Tiril, Eirik)
  - sigrid (Siri – Sigrid, Solrun – Signe Lie, Solveig Lie)
  - vakt (Aslak – Halvor – Hallgeir)
  - fiskar (Mira – Maja – Mari)
  - nabo_kari (Kari – Kaja)
  - plus Marit Hovde and Judge Aslaug Rød
- **Bokmål:** everyone else, including the narrator, the host family (Gyda, Embla – Gunhild, Ylva – Guro) and the newcomers (Amir – Arvid, Eilif – Even).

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
- All 3D textures are generated in code. The only image files are the SVG illustrations, loaded on demand.
- Act I builds its own world (`world/camp.js`): lavvos, a turf hut, the fire, the shelter that is built piece by piece, rain lines around the player during the storm.

```
index.html             start page: subject, grade, term and act cards (js/start.js, js/catalog.js); no Three.js
game.html              the game: HUD/dialogue + all CSS, and a plain act list when opened without ?akt=
js/acts.js             the act registry: quests, deep dives, start position, era, next act (samfunnsfag + js/acts/<fag>.js)
js/main.js             start menu with act cards
js/game.js             boots one act: world, cast, interiors, phone, main loop
js/core/               quality, save (one save per act), input, player, language check
js/ui/                 ui.js (dialogue, pictures, portal, pick) + lazy: sorter, forge, tally, budget, kildelupen, phone, feedbubble, summary
js/world/              terrain (leir/bygd/by), kit (batching), camp, village, town, tinget (Act III houses), interiors, glimpses, nature, sky, grass
js/chars/              rig.js (procedural characters), cast.js (NPC controller)
js/quests/             manager.js, tidsglimt.js, akt1/ … akt4/ (one module per quest)
content/               familier.js + akt1/ … akt4/ (all text)
img/                   SVG illustrations (g_* glimpses, m_* memories, p_* photos)
```

Test hooks:
- `window.__G` is the whole game. Use `__G.interactWith(id)` to interact and `__G.phone` for the phone.
- `window.__ui` shows what is on screen.
- `__sorter`, `__forge`, `__tally`, `__budget`, `__lupe`, `__bubble` and `__phone` each have a `solve()` (or similar).
- Mini-games opened with `ui.custom` (the naturfag UIs among them) set `window.__solve()`.

## Next steps (not started)

- A backend for class play and the teacher view: collecting summaries, results and free-text answers per pupil.
