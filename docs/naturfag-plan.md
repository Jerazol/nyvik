# Nyvik – naturfag (8. and 10. trinn) – preliminary plan

Status: **draft for the teacher's review.** Built so far, all as drafts that need fact-checking (see `game/README.md`): 8th grade Akt 1 «Myrtjernet» and Akt 2 «Forskarlaget»; 10th grade Akt 1 «Jorda», Akt 2 «Arven» and Akt 3 «Slektstreet». Based on the LK20 curriculum NAT01-05 (core elements and the 22 competence aims after 10th grade) and on the school's weekly plans for the autumn term (8th grade weeks 36–51, 10th grade weeks 34–01). The spring terms and 9th grade have no plans; the catalogue shows them as «ikke planlagt ennå», and this plan only sketches where the remaining aims could go.

The same rules apply as for samfunnsfag:
- At most 2–3 questions per interaction.
- Learning by doing: the pupil **does the science** (observe → ask → hypothesis → change one variable → measure → conclude → judge the method), not only reads about it.
- Optional deep dives (the blue stones, «tidsglimt»).
- Time travel through the law stone where it helps the science (how we came to know), never by force.
- Each family keeps one written standard (bokmål or nynorsk); no character ever switches.
- Each act loads on demand and runs on low-end school laptops.
- The «Forfinet» look (prototype 5, style 1). This plan only lists places and props.
- No borrowing from The Bloodline.

---

## 1. What the school covers in the autumn

### 8th grade (weeks 36–51)

| Weeks | Goals for the period (paraphrased) | Work at school | Work at home |
|---|---|---|---|
| 36–37 | Investigate an ecosystem and describe the biotic and abiotic factors found there. | Concepts: *økosystem, biotisk/abiotisk faktor, næringskjede, næringsnett*. **Field work in week 36.** | – |
| 38–39 | Describe photosynthesis in your own words, explain cellular respiration, see how the two are linked. | Review, and different ways of understanding the two processes. | Read the chapter, answer a few tasks, hand in. |
| 41–42 | How organisms affect each other and their environment; competition for resources with examples; biological and genetic diversity. | Continue with living nature. **Test in week 42.** | Read, answer tasks, revise for the test. |
| 43–44 | What a hypothesis is; formulate one and test it in an experiment; write a lab report (experiment, results, conclusion). | New chapter: «how can we know?». Experiment and review. | Finish two-column concept notes. |
| 45–46 | Same goals. | **Experiment: pulse before and after activity.** | Finish what was not done in class. |
| 47–48 | Plan and carry out a simple experiment; write a lab report. | «Becoming a researcher»: plan, carry out, write. | Carry out your own experiment and write the report. |
| 49–51 | – | Finish the report; **present your experiment to the class.** | Finish the experiment. |

### 10th grade (weeks 34–01)

| Weeks | Goals for the period (paraphrased) | Work at school | Work at home |
|---|---|---|---|
| 34–35 | Use plate tectonics to explain Earth's development and give observations that support the theory. | Theories of how the universe began; what makes Earth a special planet. | Read short sections; **explain your answers to a parent or classmate.** |
| 36–39 | The origin of the universe and the Big Bang; how stars and planets form; the seasons; Earth's development; Pangaea; moving continents; Earth's interior; earthquakes and volcanoes; mountain building. | Earth's interior, earthquakes, volcanoes, mountains, Earth's development. | Practice questions. |
| 41–42 | Describe DNA and how traits are inherited; explain why inheritance is a precondition for evolution. | New topic: genetics. | **Draw a DNA molecule** from a template. |
| 43–44 | *genotype, fenotype, dominant, recessiv, homozygot, heterozygot, kjønnsbunden arv, intermediær arv*; read, set up and explain a **three-generation pedigree**; show how phenotype can «hide» genotype; dominant = capital letter (H), recessive = small (h). | – | Use a **«genetic wheel»** to find out which dominant traits you have. |
| 45–46 | Mutations; gene technology; cloning (natural clones and the technique); heredity and environment; epigenetics. | Draw and read crosses; tasks; discussion. | Read an assigned article on epigenetics. |
| 47–50 | How scientists arrived at the theory of evolution, and using it to explain biodiversity; similarities and differences in physiology, anatomy and way of life as evidence of kinship between all living things. | New topic: evolution. | Workbook. |
| 51–01 | – | Start a new chapter: **the human nervous system.** | Read; write concepts with definitions. |

Observations that shape the design:
- **8th grade has two clear blocks:** living nature (weeks 36–42, ending in a test) and scientific method (weeks 43–51, ending in a presentation). That gives **two 8th-grade acts**, the second ending at a class «science fair».
- **The 8th-grade method block is the heart of the subject.** The pulse experiment, the pupil's own experiment and the lab report map almost one-to-one onto aims 1, 2 and 4. The game should give the pupil a reusable **experiment bench** (see section 4, `ui/nat/forsok.js`) and a **lab report builder**, and every later act reuses them.
- **10th grade has three blocks:** Earth and space (34–39), genetics (41–46) and evolution (47–50). Genetics is not its own LK20 aim; the school uses it as the foundation for aim 13 (evolution) and partly aim 14 (cells). That gives **three 10th-grade acts**, and genetics leads straight into evolution.
- **The homework becomes gameplay:** «explain your answers to a parent» → the pupil explains a phenomenon to a character in their own words (a short free text, checked for key concepts); «draw a DNA molecule» → build one; «the genetic wheel» → a trait wheel on **fictional** traits (see 5.5); «present your experiment» → the science fair.
- **Weeks 51–01 start the nervous system** (aim 21), which continues into the unknown spring. It is left out of the autumn acts and sketched in section 2.
- **Field work in week 36** is the very first naturfag activity in 8th grade: the game's first quest should mirror it, so it can be played as preparation or follow-up.

---

## 2. Competence aims after 10th grade: where they go

✅ = main coverage in the autumn acts. ◐ = partly (touched, not fully covered). ○ = left for 9th grade or a spring term (no plans exist; only a sketch).

| # | Aim (short) | Where | |
|---|---|---|---|
| 1 | Questions, hypotheses, dependent/independent variables, collect data | 8-A2 q1, q3, q5 (and every experiment bench in later acts) | ✅ |
| 2 | Analyse data, explain, judge the quality of own and others' investigations | 8-A2 q3–q6; 10-A2 q2 (ratios) | ✅ |
| 3 | Use and make models; strengths and limitations | 8-A1 q2 (food web), 10-A1 q1 (balloon universe), q3 (globe and lamp), 10-A3 q3 (simulation) | ✅ |
| 4 | Risk assessment for experiments, follow safety measures | 8-A2 q2; a short risk check before every later experiment | ✅ |
| 5 | Current research; new knowledge through cooperation and critical approach | 10-A1 q5 (Wegener rejected, then accepted), 10-A2 q5 (gene technology today), 10-A3 q3 (snow hare research); 8-A2 q6 (peer review at the fair) | ✅ |
| 6 | Technological systems with a sender and a receiver | Sketch: 9th grade – «Nyvik-radioen» (micro:bit-style radio blocks, light/sound signals) | ○ |
| 7 | Use programming to explore phenomena | 10-A3 q3 (selection simulation in blocks); optional pulse counter in 8-A2 q3 | ✅ |
| 8 | Chemical reactions, conservation of mass, combustion | 8-A1 q3–q4 treat photosynthesis/respiration as reactions (◐). Sketch: 9th grade – the smithy and the bonfire (Tiril's family's forge) | ◐ |
| 9 | Atomic models and the periodic table | 10-A1 q2 (elements made in stars) (◐). Sketch: 9th grade | ◐ |
| 10 | Greenhouse effect and climate change | Sketch: 9th grade or 10th spring; ties to samfunnsfag 10 Akt 3 (Storfjellet) | ○ |
| 11 | Energy conservation and quality; convert, transport, store | Sketch: 9th grade – the wind farm and the power line | ○ |
| 12 | Energy production and the environment, locally and globally | Sketch: as 11, cross-link to Storfjellet | ○ |
| 13 | How scientists arrived at evolution; explain biodiversity | 10-A3 (all), prepared by 10-A2 | ✅ |
| 14 | Compare cells of different organisms; structure and function | 10-A2 q1 (cell zoom: plant, animal, bacterium) (◐); 8-A1 q3 (chloroplast) | ◐ |
| 15 | Abiotic and biotic factors; energy and matter in cycles | 8-A1 q1, q2, q4 | ✅ |
| 16 | Dilemmas: natural resources and loss of biodiversity | 8-A1 q6 (the pond case); 10-A3 q4 | ✅ |
| 17 | Sami traditional knowledge of nature and sustainable management | 8-A1 deep dive + optional station (◐, needs Sami review). Main coverage later, with the Sara family | ◐ |
| 18 | Photosynthesis and cellular respiration through the carbon cycle | 8-A1 q3, q4 | ✅ |
| 19 | Plate tectonics explains Earth's development; supporting observations | 10-A1 q4–q7 | ✅ |
| 20 | Sexual and reproductive health | Sketch: spring term, behind a teacher switch (see 5.3) | ○ |
| 21 | Nervous and hormone systems; drugs, medicines, toxins, doping | Started at school in weeks 51–01. Sketch: 10th spring «Signalene» (see 5.3) | ○ |
| 22 | Immune system, vaccines and public health | Sketch: spring term – an outbreak in Nyvik, with Guro at the helsehus | ○ |

**Possible later acts (sketch only, not designed):** 9th grade «Energien» (11, 12, 10, 8 at the wind farm, the smithy and the fish farm), «Stoffene» (9, 8), «Signalet» (6); 10th spring «Signalene» (21), «Forsvaret» (22), «Kropp og grenser» (20); a Sami ecology act with the Sara family (17, 16).

---

## 3. Narrative frame: «Nyvik, naturfag»

- **Where and when.** The same Nyvik and the same timeline as samfunnsfag. The 8th-grade naturfag acts happen in **today's Nyvik in the pupil's 8th-grade year** (the same year as samfunnsfag Act IV); the 10th-grade acts happen **two years later**, the year of the samfunnsfag 10th-grade track. The landscape is the science lab: the fjord, the forest pond **Myrtjernet**, the mountain **Storfjellet**, the shore cliffs and the old law stone.
- **Why the player is there.** The player is a pupil at Nyvik skole in the host family (`heim`, nb). Naturfag teacher **Ingvild Dale** runs a project: the class is Nyvik's **«forskarlag»**, and the kommune has asked it for answers (8th grade: should Myrtjernet be filled in for a new car park? 10th grade: the class is building an exhibition for the reopened library, «Nyvik gjennom 4,6 milliarder år»).
- **The law stone.** Still the portal, but in naturfag it is also **a rock**. Its carvings tell Nyvik's story; its grains and folds tell Earth's. In 10-A1 the pupil «reads» the stone geologically, and its time hops go to **deep time** (Nyvik 400 million years ago, when continents collided; the ice sheet 20 000 years ago). Historical scientists (Wegener, Darwin, Mendel, Franklin, Tharp) **do not appear as characters**: they appear in deep dives, clearly marked as real, and the pupil reconstructs *their evidence*, not their dialogue.
- **Each act stands alone.** No act needs another act's save or a samfunnsfag save. Each act opens with a 20-second recap and introduces returning characters in one line. A naturfag save may add optional callbacks («Fortsatt den samme vasspesten?»).
- **Driving threads.**
  - 8th grade: **«Myrtjernet»** – the kommune wants to fill in the pond. The class's field data decide what it recommends (8-A1), and in 8-A2 a rumour about the pond water becomes the first hypothesis to test.
  - 10th grade: **«Utstillinga»** – each act adds a room to the library exhibition (Earth, inheritance, evolution). The last quest of each act fills one display case; the pupil's own explanations become the labels.

### Characters and written standards

| Family id | People | Standard | Role |
|---|---|---|---|
| `heim` (existing) | the player; **oldemor Gudrun** (greenhouse, in 10th grade); Guro (nurse student, 10th grade, only a cameo) | nb | Gudrun's greenhouse hosts the pea crosses and the snapdragons (10-A2). |
| `dale` (**new**) | **naturfaglærar Ingvild Dale** | nn | The class's teacher in all naturfag acts. Asks most of the questions. |
| `natur` (existing) | **Vilde Myren**, biologist in an environmental organisation | nn | Leads the field work at Myrtjernet (8-A1); returns as a source in 10-A3 (snow hare). |
| `sigrid` (existing) | **Solveig Lie**, mayor | nn | Wants the car park; receives the class's recommendation (8-A1). |
| `smed` (existing) | **Tiril** (classmate); Eirik (bike workshop) | nn | Tiril breeds rabbits (10-A2 crosses); practical, careful in the lab. |
| `sindre` (existing) | **Sander** (classmate) | nb | Quick conclusions; his sloppy lab report is the one to improve (8-A2 q4). |
| `nabo_kari` (existing) | **Kaja** (classmate) | nn | Measures everything; the class data keeper. |
| `nabo_per` (existing) | **Petter** (classmate) | nb | Sporty; the pulse experiment's test subject. |
| `tilflytt` (existing) | **Even** (classmate) | nb | Curious, asks «men hvordan vet vi det?». |
| `fiskar` (existing) | **Mari** (fish-farm apprentice in 10th grade) | nn | The fjord and its fish (8-A1 food web; 10-A3 isolated populations). |
| `sara` (existing) | **Ánde Sara** (classmate) | nb, North Sami words in italics | Only in the optional Sami station/deep dive (8-A1), pending Sami review. |
| `lab` (**new**) | **forsker Nadia Rahimi**, a geneticist at a university lab | nb | Current research in gene technology (10-A2 q5). |
| `geo` (**new**) | **geolog Kristian Nes**, from the Geological Survey's field team | nb | Seismometers and the cliff (10-A1 q4–q7). |

---

## 4. The acts

Internal ids use the `nat8_*` / `nat10_*` prefix; on the start page they are numbered per grade (Akt 1, Akt 2 …), like samfunnsfag 10th grade.

### 8. trinn · Akt 1 – Myrtjernet (living nature) · weeks 36–42 · id `nat8_tjernet`

- **Setting:** Nyvik today, the forest pond Myrtjernet (new small terrain addon), the school's naturfag room.
- **Hook:** Solveig wants to fill in Myrtjernet for a car park by the new sports hall. Ingvild: «Før nokon bestemmer noko, skal vi vite kva som bur der.»

| # | Quest | Aims | What the player does | Questions (2–3) |
|---|---|---|---|---|
| 1 | **Feltarbeid** | 15 | Mirrors the week-36 field work. With Vilde, mark out a 1×1 m square (*ruteanalyse*) on the shore, in the water and in the forest. Use tools as props: thermometer, pH strip, light meter, a dip net, a magnifier. Each find goes into the **field notebook** (new `ui/nat/feltbok.js`, a simple table). Sort finds: biotic / abiotic (reuse `sorter.js`). | «Er et dødt blad en biotisk eller abiotisk faktor?» · «Hva er et økosystem?» |
| 2 | **Hvem spiser hvem?** | 15, 3 | Drag arrows between the pond's species to build a food chain, then a food web (new `ui/nat/nett.js`). Then «remove» one species (the frog population crashes) and watch the arrows: who gets more, who gets less? Name producers, consumers, decomposers. The web is called a **model**: what does it leave out? | «Hvorfor peker pila fra mygglarven til abboren?» · «Hva skjer med nettet uten nedbrytere?» · «Hva viser ikke modellen?» |
| 3 | **Bobler i lyset** | 18, 1 | Photosynthesis by doing: Canadian waterweed (*vasspest*) in a beaker under a lamp. On the **experiment bench** (new `ui/nat/forsok.js`) move the lamp (one variable), count oxygen bubbles per minute, and see a table and a line graph appear. Then build the word equation from cards (karbondioksid + vann + lys → sukker + oksygen). | «Hva var den uavhengige variabelen?» · «Hvorfor flyttet vi bare lampa?» |
| 4 | **Pusten** | 18, 15 | Cellular respiration: blow through a straw into bromothymol blue (it turns yellow), and run yeast balloons at three temperatures on the bench. Then the **carbon-cycle loop**: drag CO₂ and O₂ tokens between a plant, a person, the air and a rotting log until the loop closes. Sort processes into *fotosyntese / celleånding / begge*. | «Hvor kommer energien i maten din fra til slutt?» · «Hvilken prosess skjer i både planter og dyr?» |
| 5 | **Kampen om plassen** | 15, 16 | Competition: sow cress densely and sparsely in two trays (time-lapse), and see the dense tray grow tall and thin. Then at the pond: the waterweed spreads and shades out native plants. Sort examples into competition within a species, between species, predation, cooperation. | «Hva konkurrerer plantene om?» · «Hvorfor er det et problem at en art sprer seg raskt?» |
| 6 | **Mangfoldet** | 16, 15 | Count species in two squares: a mixed forest and a spruce plantation; compare numbers (biological diversity). Then genetic diversity: a field of identical potato clones hit by blight vs a varied field (link to the potato famine deep dive). Finally write the class's **recommendation to Solveig** (2–3 sentences with at least 2 concepts). | «Hva er forskjellen på biologisk og genetisk mangfold?» · «Hvorfor tåler et variert felt sykdom bedre?» |
| 7 | **Tjernmøtet** | revision | Revision before the week-42 test, like Høstfesten: the class presents at a kommune meeting by the pond. Four stations: the food-web puzzle, «biotisk eller abiotisk?», the photosynthesis/respiration loop, competition examples. Then Solveig decides; her decision depends on the class's recommendation, and the summary shows both sides (car park vs pond). | revision (from the act's questions) |

- **Deep dives:**
  - **Van Helmonts pil** (1600s): a tree grew 74 kg while the soil hardly lost weight. Where did the mass come from? (A taste of mass conservation, aim 8.)
  - **Potetpesten i Irland** (1840s): genetic uniformity and famine.
  - **Snø og beite – samisk kunnskap** (aim 17, optional station with Ánde): how reindeer herders read snow layers and grazing conditions, with North Sami terms. **Draft until reviewed by a Sami consultant** (see 5.4).
- **New places/props:** Myrtjernet (small pond terrain, reeds, bog, a fallen log, a jetty); the naturfag room (interior: benches, sink, fume cupboard, eye-wash station); field tools; beaker, lamp, waterweed; cress trays.
- **People:** Ingvild Dale (nn), Vilde Myren (nn), Solveig Lie (nn), Kaja (nn), Sander (nb), Even (nb), optional Ánde (nb).
- **Begrepsboka:** økosystem, biotisk faktor, abiotisk faktor, produsent, konsument, nedbryter, næringskjede, næringsnett, fotosyntese, celleånding, karbonkretsløp, konkurranse, fremmed art, biologisk mangfold, genetisk mangfold, modell.
- **Ending:** the pond meeting (q7) and the summary with the recommendation text; the summary lists the learning goals of the period.

### 8. trinn · Akt 2 – Forskarlaget (becoming a researcher) · weeks 43–51 · id `nat8_forskar`

- **Setting:** the naturfag room, the gym, the school hall (the science fair), Myrtjernet again.
- **Hook:** a rumour on the school's chat: «Vatnet i Myrtjernet gjer deg sjuk» and «fullmåne gjer alle urolege». Ingvild: «Korleis kan vi vite det?»

| # | Quest | Aims | What the player does | Questions (2–3) |
|---|---|---|---|---|
| 1 | **Korleis kan vi vite?** | 1 | Sort claims into *can be tested / cannot be tested / already known* (reuse `sorter.js`). Turn two of them into testable questions and a hypothesis («Hvis …, så …»). Kildelupen (reuse) on the rumour's source. | «Hva er en hypotese?» · «Hvilket av disse spørsmålene kan vi teste med et forsøk?» |
| 2 | **Labben** | 4 | A safety walkthrough of the naturfag room: find 6 hazards (a bottle without a label, long hair near a flame, a blocked eye-wash station …), match **hazard pictograms** to bottles, choose protective equipment, and fill in a simple **risk form** (new `ui/nat/risiko.js`: what can go wrong, how likely, how bad, what we do). The form returns as a 3-click check before every later experiment. | «Hva betyr dette faresymbolet?» · «Hva gjør du først hvis du får noe i øyet?» |
| 3 | **Pulsen** | 1, 2 | The week-45 experiment. Hypothesis, then measure Petter's and four classmates' pulse at rest and after 1 minute of jumping jacks: count beats for 15 seconds while a pulse animation plays (tap to count) and multiply by 4. Independent variable = activity, dependent = pulse, controlled = time, method. Table → bar chart on the bench. Optional: a 4-block pulse counter (stretch goal for aim 7). | «Hva var den avhengige variabelen?» · «Hvorfor måler vi flere personer, ikke bare én?» |
| 4 | **Rapporten** | 2 | The **lab report builder** (new `ui/nat/rapport.js`): drag the pulse experiment's pieces into *problemstilling, hypotese, utstyr, framgangsmåte, resultater, konklusjon, feilkilder*. Then mark 4 mistakes in Sander's report (a conclusion the data do not support, no control, a missing unit, results mixed with opinions) – judging others' investigations. | «Hva hører hjemme under feilkilder?» · «Støtter dataene konklusjonen til Sander?» |
| 5 | **Mitt eget forsøk** | 1, 2, 3 | Plan your own experiment from 4 choices on the bench: which paper towel absorbs most, does salt make ice melt faster, does music change reaction time, does a plant grow towards the light. Pick variables, run the risk check, run trials (with realistic noise), and judge whether the data support the hypothesis. Then test the rumour from q1 (the pond water, with a simple bacteria test kit, result: «ikke grunnlag for ryktet»). | «Hva holdt du likt i forsøket ditt?» · «Hva ville du gjort annerledes neste gang?» |
| 6 | **Forskarmessa** | 2, 5 | The class presents (weeks 49–51). Build a poster from your report (title, question, graph, conclusion), then answer 2 questions from the audience and give feedback to one classmate's poster. Ending: why researchers check each other's work (peer review, replication). | «Hvorfor er det viktig at andre kan gjenta forsøket ditt?» |

- **Deep dives:**
  - **Semmelweis og håndvasken** (1840s): a hypothesis that others rejected.
  - **Hvordan blir forskning til?** Hypothesis → experiment → peer review → new questions.
  - **Fullmånen** (what studies say about the full moon and behaviour; status Åpen until checked).
- **New places/props:** the gym (small interior or a corner of the school yard); the school hall with poster stands; pictogram labels, goggles, lab coats, eye-wash; a stopwatch; four experiment kits.
- **People:** Ingvild Dale (nn), Petter (nb), Sander (nb), Kaja (nn), Tiril (nn), Even (nb).
- **Begrepsboka:** hypotese, problemstilling, uavhengig variabel, avhengig variabel, kontrollert variabel, forsøk, observasjon, måling, gjennomsnitt, feilkilde, konklusjon, labrapport, risikovurdering, farepiktogram, verneutstyr, fagfellevurdering.
- **Ending:** the science fair; the summary shows the pupil's report and poster for the teacher.

### 10. trinn · Akt 1 – Jorda (the universe and plate tectonics) · weeks 34–39 · id `nat10_jorda`

- **Setting:** Storfjellet at night (reuse the samfunnsfag mountain with a night sky), the shore cliff with folded rock, the library exhibition room, time hops: Nyvik 400 million years ago and 20 000 years ago.
- **Hook:** the class builds the first room of the exhibition, «Kvar kjem Nyvik frå?». Geologist Kristian Nes has put seismometers on Storfjellet.

| # | Quest | Aims | What the player does | Questions (2–3) |
|---|---|---|---|---|
| 1 | **Stjernekvelden** | 3, 5 | Night on Storfjellet. A **balloon model** of the expanding universe: draw dots on a balloon, inflate it, measure distances before/after on the bench; distant dots move away faster (Hubble). Then: what the model gets right and wrong (the universe has no «rubber» and no outside). | «Hvorfor er rødforskyvning et bevis for Big Bang?» · «Hva er en svakhet ved ballongmodellen?» |
| 2 | **Stjernestøv** | 9 ◐ | Star and planet formation: gather a gas cloud (gravity minigame), let the star ignite, see heavier elements form and spread in a supernova, then build Earth by accretion. Collect the element cards for your own body (carbon, oxygen, iron). | «Hvor ble jernet i blodet ditt laget?» · «Hvorfor er jorda en spesiell planet?» |
| 3 | **Årstidene** | 3 | Globe-and-lamp model: tilt the axis and orbit the lamp; measure the sun's height and day length at Nyvik in June and December. Bust the misconception: «summer is when Earth is closest to the sun». Then explain it to Gudrun in your own words (the homework «explain to a parent»; short free text checked for concepts). | «Hvorfor har vi sommer?» · «Hvorfor er det mørketid lenger nord, men ikke i Nyvik?» |
| 4 | **Jordskjelvet** | 19 | A small earthquake shakes Nyvik (harmless). With Kristian, read three seismometers and **triangulate** the epicentre (new `ui/nat/seismo.js`, circles on a map). Then: S-waves do not pass through the liquid outer core – how we know the inside of a planet nobody has visited. Build the layers. | «Hvordan vet vi at ytterkjernen er flytende?» · «Hva er et episenter?» |
| 5 | **Puslespillet** | 19, 5 | Wegener's evidence: fit the continents, then match fossils (*Mesosaurus*, *Glossopteris*), rock types and glacier scratches across oceans (puzzle UI). He was rejected: what was missing? A mechanism – found later (mid-ocean ridges, magnetic stripes on the sea floor). Timeline sort of the discoveries. | «Hvilke observasjoner støttet Wegener?» · «Hvorfor ble teorien godtatt først etter 1960?» |
| 6 | **Platene** | 19 | Plate-boundary simulator (new `ui/nat/plater.js`): push two plates apart, together or past each other and see the result (rift and volcanoes, mountains and trenches, earthquakes). Place real places on the map: Iceland, the Himalaya, the Andes, the San Andreas Fault. | «Hva skjer der to plater møtes?» · «Hvorfor har Island vulkaner?» |
| 7 | **Steinen fortel** | 19, revision | Through the law stone to **Nyvik 400 million years ago** (continents colliding, the Caledonian mountains rising) and **20 000 years ago** (the ice sheet carving the fjord). Back today, read the shore cliff's folds and the scratches on the law stone. Then fill the exhibition case: write labels for 3 objects with at least 3 concepts (revision quiz stations first). | revision |

- **Deep dives:**
  - **Marie Tharp og havbunnskartet** (1950s).
  - **Wegener** (1912 theory; died on the Greenland ice in 1930).
  - **Lemaître og Hubble** (the expanding universe, 1920s).
  - **Den kaledonske fjellkjeden** – why Norway has mountains.
- **New places/props:** night-sky preset with stars; seismometers; shore cliff with folded layers (texture); the library exhibition room (small interior, reused by all three 10th-grade acts); time-hop palettes: a barren collision landscape (palette + rock props) and the ice sheet (snow material over the fjord). No second terrain.
- **People:** Ingvild Dale (nn), Kristian Nes (nb), Gudrun (nb), Even (nb), Tiril (nn), Kaja (nn).
- **Begrepsboka:** Big Bang, rødforskyvning, galakse, stjerne, supernova, grunnstoff, jordakse, årstid, skorpe, mantel, ytterkjerne, innerkjerne, jordskjelv, episenter, vulkan, kontinentalplate, havbunnsplate, Pangea, kontinentaldrift, platetektonikk, midthavsrygg, fjellkjede.
- **Ending:** the exhibition's first room opens; the summary shows the pupil's labels.

### 10. trinn · Akt 2 – Arven (genetics) · weeks 41–46 · id `nat10_arven`

- **Setting:** the naturfag room, Gudrun's greenhouse, Tiril's rabbit hutches, a university lab (small interior, visited by video call to keep it light).
- **Hook:** the second exhibition room: «Kvifor liknar vi – og kvifor ikkje?».

| # | Quest | Aims | What the player does | Questions (2–3) |
|---|---|---|---|---|
| 1 | **Oppskrifta** | 14 ◐ | Zoom from an organism to a cell to a chromosome to a gene to DNA, for a plant, an animal and a bacterium (compare: cell wall, chloroplasts, nucleus). Then **build a DNA ladder**: pair A–T, C–G (the homework «draw a DNA molecule»). | «Hvilken base passer med A?» · «Hva har en plantecelle som en dyrecelle mangler?» |
| 2 | **Erteforsøket** | 2, 13 | In Gudrun's greenhouse, cross yellow and green peas, then the offspring. Count the next generation (≈ 3:1) on the bench. Punnett squares in new `ui/nat/krysning.js` (H/h, homozygous/heterozygous). Then Tiril's rabbits: predict a cross before the litter arrives. | «Hva er forskjellen på genotype og fenotype?» · «Kan to brune kaniner få en hvit unge? Hvorfor?» |
| 3 | **Tre generasjonar** | 2 | A **three-generation pedigree** for a fictional trait in a fictional family (the school's goal): fill in genotypes, find where the phenotype «hides» the genotype. Then two special cases: **sex-linked** inheritance (red-green colour blindness) and **intermediate** inheritance (Gudrun's red × white snapdragons give pink). | «Hvorfor er rød-grønn fargeblindhet vanligere hos gutter?» · «Hva er intermediær arv?» |
| 4 | **Arv og miljø** | 13 | Mutations as «typos» in the recipe (some harmless, some harmful, a few useful). Identical twins (natural clones) raised in different places: what differs? Short, careful intro to **epigenetics** (the assigned article) as a current, partly unsettled field. | «Er alle mutasjoner skadelige?» · «Hvorfor er eneggede tvillinger ikke helt like?» |
| 5 | **Genlaben** | 5 | Video call with Nadia Rahimi: gene technology today (CRISPR, gene-modified crops, cloning as a technique, gene tests). The pupil sorts uses into a «dilemma grid» (benefit/risk) and checks an ad for a gene test with Kildelupen (reuse). | «Hva er kloning?» · «Nevn én fordel og én risiko ved genmodifisering.» |
| 6 | **Arverommet** | revision | Revision stations (crosses, pedigree, concepts), then write the exhibition labels for «arv» with at least 3 concepts. | revision |

- **Deep dives:** **Mendel og ertene** (1860s, rediscovered 1900); **Rosalind Franklin og «foto 51»** (1952); **Dolly** (1996); **Genteknologiloven** – how Norway regulates GMO (Åpen).
- **New places/props:** Gudrun's greenhouse (small interior), pea plants in two colours, snapdragons, rabbit hutches with instanced rabbits, the lab on a laptop screen (2D picture, no 3D room).
- **People:** Ingvild Dale (nn), Gudrun (nb), Tiril (nn), Nadia Rahimi (nb), Sander (nb), Kaja (nn).
- **Begrepsboka:** DNA, gen, kromosom, celle, cellekjerne, genotype, fenotype, dominant, recessiv, homozygot, heterozygot, krysningsskjema, arveskjema, kjønnsbunden arv, intermediær arv, mutasjon, klon, genteknologi, genmodifisering, epigenetikk.
- **Ending:** the second room opens. The summary shows the pedigree and the labels.

### 10. trinn · Akt 3 – Slektstreet (evolution) · weeks 47–50 · id `nat10_evolusjon`

- **Setting:** the exhibition room, Storfjellet in early winter, the fjord and two inland lakes, the law stone's hop to Nyvik just after the ice.
- **Hook:** the last room: «Alt levande er i slekt».

| # | Quest | Aims | What the player does | Questions (2–3) |
|---|---|---|---|---|
| 1 | **Like bein** | 13 | Compare the forelimb bones of a human, a bat, a whale and a bird; colour the matching bones (homologous structures). Compare ways of life (anatomy, physiology). | «Hvorfor har flaggermusvingen og armen din de samme knoklene?» · «Hva forteller likheter om slektskap?» |
| 2 | **Notatboka** | 13, 5 | How scientists got there: order the evidence cards on a timeline (Linnaeus' classification, Lamarck, Lyell's deep time from Act 1, Darwin's and Wallace's observations, Mendel, DNA). Lamarck's giraffe vs Darwin's: which explanation fits the data? | «Hva var feil med Lamarcks forklaring?» · «Hvorfor trengte Darwin at jorda var veldig gammel?» |
| 3 | **Seleksjonsspillet** | 7, 3, 5 | **Programming.** A snow-hare population on Storfjellet; snow arrives later each year. In new `ui/nat/kode.js` (dropdown blocks, ≤8 lines, runs locally) the pupil sets *mutasjonsrate*, *hvor godt rovdyret ser kontrast* and *antall generasjoner*, presses ▶ and sees fur colour change over generations in a graph. Change one parameter at a time. Then: what does the model leave out? Link to real research on colour mismatch in hares. | «Hva skjedde da du økte mutasjonsraten?» · «Nevn én ting modellen ikke tar med.» |
| 4 | **Isolert** | 13, 16 | After the ice: through the law stone to Nyvik ~10 000 years ago; fish colonise the lakes. Split one population between two lakes (one deep, one shallow), run generations, see them diverge. Back today: a dam threatens one lake – what is lost? | «Hvordan kan én art bli til to?» · «Hvorfor kan tap av en bestand være tap av mangfold?» |
| 5 | **Livets tre** | 13, revision | Build a tree of life from shared traits and DNA similarity (drag organisms onto branches). Revision stations, then the final exhibition labels, and the opening night with the whole class. | «Hvorfor er mennesket og sjimpansen nære slektninger, men ikke «etterkommere» av hverandre?» |

- **Deep dives:** **Darwin på Galápagos** (1835) and **Wallace** (1858); **Bjørkemåleren og industrien** (peppered moth); **Røya i norske innsjøer** (Åpen).
- **New places/props:** early-winter preset for Storfjellet; instanced hares; the two lakes (reuse terrain with water planes); the post-ice landscape (palette + bare rock); exhibition cases; skeleton props (simple bone meshes).
- **People:** Ingvild Dale (nn), Vilde Myren (nn), Mari (nn), Even (nb), Petter (nb).
- **Begrepsboka:** evolusjon, naturlig utvalg, variasjon, tilpasning, mutasjon, art, artsdannelse, isolasjon, homologe organer, felles stamform, slektstre, biologisk mangfold, modell, simulering.
- **Ending:** the exhibition opens. The summary collects the labels from all three 10th-grade acts if those saves exist (optional; nothing breaks without them).

**Weeks 51–01 (nervous system):** not in the autumn acts. The start page shows 10th-grade spring as «ikke planlagt ennå». A spring act «Signalene» (aim 21) can pick up where school left off.

### Technical notes

- **Registry:** a separate `js/acts/nat.js` (`ACTS`, `ACT_ORDER`) with `subject: 'nat'`; in `catalog.js` the `nat` entry gets `status: 'klar'` (when the first act is ready), `registry: () => import('./acts/nat.js')`, `play: 'game.html'`, `curriculum: 'NAT01-05'`. Saves `nyvik-nat8_tjernet-lagring` etc.
- **Written standard of titles and questions:** a quest title follows the character who gives the quest (Ingvild's quests have nynorsk titles such as «Korleis kan vi vite?»); questions asked by the narrator are in bokmål, questions asked `by: 'ingvild'` are rewritten in nynorsk when built. The questions in the tables above are drafts in the narrator's bokmål.
- **Content layout:** `content/nat8/tjernet/…`, `js/quests/nat8/tjernet/…`; new families (`dale`, `lab`, `geo`) appended to `content/familier.js`.
- **The shared experiment bench `ui/nat/forsok.js`** is the one big new UI: choose variable → set value → run → table row → graph (SVG) → conclusion pick. Used in 8-A1 q3–q5, 8-A2 q3, q5, 10-A1 q1, 10-A2 q2. Data include a little random noise so results look real. Plus smaller UIs, each loaded on first use: `feltbok`, `nett`, `risiko`, `rapport`, `seismo`, `plater`, `krysning`, `kode`.
- **Reuse:** `sorter.js`, `kildelupen.js`, `summary.js`, `tally.js` (counting bubbles, offspring), the practice mode («Øv til prøven» collects the questions automatically).
- **Fact lists:** `docs/fakta/nat8_tjernet.json` … with ids `n8-1-01`, `n10-2-05`, and a «Fakta, begreper og kilder – naturfag» page.

---

## 5. Subject-specific care points

### 5.1 Safety and risk assessment (aim 4)
- Everything in the game is virtual, but it must **teach real habits**: goggles, hair tied back, label bottles, know the eye-wash station, report accidents.
- Hazard pictograms follow the CLP/GHS system; all symbol names and meanings go on the fact-check list.
- No experiment shown in the game should be dangerous to copy at home. Nothing with fire, acids or electricity outside the lab setting; experiments the pupil *could* repeat at home (cress, paper towels, pulse) are chosen deliberately.
- The risk form is a short, recurring habit (3 clicks), not a lecture.

### 5.2 Programming (aim 7)
- One activity in the autumn: 10-A3 q3. Blocks with dropdowns (`gjenta`, `hvis`, `sett … til`), at most ~8 lines, a ▶ button and a graph. Runs entirely in the browser in plain JS; no external services, no Blockly download (a small home-made block UI, ≤15 KB).
- The «code» is shown as readable text too, so the pupil sees that blocks = code.
- Optional stretch in 8-A2 q3: a 4-block pulse counter.

### 5.3 Sensitive topics (aims 20 and 21 – not in the autumn, rules for later)
- Acts covering aim 20 (sexual and reproductive health) and aim 21 (drugs, medicines, doping) are **behind a teacher switch** (shown on the start page only when enabled, e.g. via a teacher setting), so the teacher decides when and whether.
- **No medical advice.** Facts about how the body works; for personal questions the game points to the school nurse (*helsesykepleier*), ung.no and the GP.
- No free text about the pupil's own body, sexuality or drug use; reflection tasks use fictional characters and dilemmas. Nothing personal is stored (saves are in localStorage on a shared laptop).
- Inclusive and neutral language about bodies, gender and relationships; consent is central.
- Drugs: mechanisms and consequences, never «how to», never glamorised; doping as a fairness and health topic.
- The texts are reviewed by the teacher (and ideally the school nurse) before release.

### 5.4 Sami traditional knowledge (aim 17)
- The same rules as in samfunnsfag 10th grade (`docs/10trinn-samisk-faktasjekk.md`): Ánde's family is North Sami; every Sami word, spelling and practice is reviewed by a Sami consultant before release; no costume caricatures; the joik is never a sound effect.
- Traditional knowledge is presented as **knowledge** (observation-based, tested over generations), not as folklore, and as alive today alongside GPS collars and snowmobiles.
- Candidate content: snow and grazing conditions (North Sami snow terms), the eight seasons of the reindeer year, *árbediehtu* as a concept. Sources to fact-check: Sametinget's teaching resources, Samisk høgskole (Sámi allaskuvla) on *árbediehtu*, SNL «reindrift», Miljødirektoratet / Naturmangfoldloven § 8 (knowledge basis includes traditional knowledge).
- In the autumn only a deep dive and an optional station (8-A1). Full coverage waits for an act made with Sami input.

### 5.5 Genetics without stigma
- Real human traits from «genetic wheels» (tongue rolling, earlobes) are **not** simple dominant/recessive traits. The game uses peas, rabbits, snapdragons and fictional traits for crosses, and says so in a deep-dive note. Real human examples only for well-established cases (red-green colour blindness).
- No pedigree of the pupil's own family. No hereditary disease in a named character. Eugenics, if mentioned, only as history in a deep dive with teacher notes.

---

## 6. Fact-check list (proposed statuses)

All facts go into `docs/fakta/<act-id>.json` when built. Proposed status: **Å** = Åpen – må faktasjekkes, **F** = Fiksjon.

| Act | Claim | Status |
|---|---|---|
| all | Myrtjernet, Storfjellet's seismometers, the exhibition, Ingvild Dale, Nadia Rahimi, Kristian Nes and the car-park case are fictional | F |
| 8-A1 | Biotic = living or once living; abiotic = non-living factors (light, temperature, water, pH) | Å |
| 8-A1 | Photosynthesis word equation: karbondioksid + vann + lysenergi → glukose + oksygen | Å |
| 8-A1 | Cellular respiration: glukose + oksygen → karbondioksid + vann + energi | Å |
| 8-A1 | Bromothymol blue turns yellow with CO₂ | Å |
| 8-A1 | Waterweed gives more oxygen bubbles with stronger light (up to a limit) | Å |
| 8-A1 | Canadian waterweed (*Elodea canadensis*) is an invasive alien species in Norway (Fremmedartslista) | Å |
| 8-A1 | Typical Norwegian pond food web species (mosquito larvae, perch, frog, heron …) | Å |
| 8-A1 | Van Helmont's willow: ~74 kg gain, soil lost ~57 g (figures vary by source) | Å |
| 8-A1 | Irish potato famine (1845–52): low genetic diversity and late blight | Å |
| 8-A1 | Sami snow terms and grazing knowledge (each term separately, Sami review) | Å (samisk) |
| 8-A2 | Hazard pictograms and their meanings (CLP/GHS) | Å |
| 8-A2 | First aid for chemicals in the eye: rinse with water for a long time (minutes), get help | Å |
| 8-A2 | Resting pulse for teenagers is roughly 60–100 beats/min | Å |
| 8-A2 | Semmelweis and handwashing (1840s), resistance from colleagues | Å |
| 8-A2 | What studies show about the full moon and behaviour | Å |
| 10-A1 | The universe is about 13.8 billion years old; Earth about 4.6 billion | Å |
| 10-A1 | Redshift and Hubble's observations (1929) support an expanding universe | Å |
| 10-A1 | Elements heavier than iron mainly form in supernovae/neutron-star mergers; iron forms in massive stars | Å |
| 10-A1 | Seasons come from the tilt of Earth's axis (~23.4°), not the distance to the sun | Å |
| 10-A1 | S-waves do not pass through the liquid outer core | Å |
| 10-A1 | Wegener proposed continental drift in 1912; evidence: fit, fossils (*Mesosaurus*, *Glossopteris*), rocks, glacial traces | Å |
| 10-A1 | Sea-floor spreading and magnetic stripes (1960s) gave the mechanism; Tharp's maps (1950s) | Å |
| 10-A1 | The Caledonian mountains formed ~400 million years ago when Baltica and Laurentia collided | Å |
| 10-A1 | The ice sheet ~20 000 years ago covered Norway and carved the fjords | Å |
| 10-A1 | Nyvik's latitude (proposed ~64° N, south of the Arctic Circle) | F |
| 10-A2 | Base pairing A–T, C–G | Å |
| 10-A2 | Mendel's pea crosses gave ≈3:1 in the second generation | Å |
| 10-A2 | Red-green colour blindness is X-linked recessive, more common in boys | Å |
| 10-A2 | Snapdragon red × white gives pink (intermediate inheritance) | Å |
| 10-A2 | Rabbit coat colours used in crosses (simplified) | F (simplified model, say so) |
| 10-A2 | Tongue rolling and earlobes are not simple Mendelian traits | Å |
| 10-A2 | Dolly the sheep (1996); Franklin's photo 51 (1952) | Å |
| 10-A2 | How Norway regulates GMO (genteknologiloven) | Å |
| 10-A3 | Homologous forelimbs in human, bat, whale and bird | Å |
| 10-A3 | Darwin on the Galápagos (1835); Darwin and Wallace presented together (1858); *On the Origin of Species* (1859) | Å |
| 10-A3 | Snow hares change colour by day length; later snow gives colour mismatch (current research) | Å |
| 10-A3 | Arctic char in Norwegian lakes can form different morphs after the ice age | Å |
| 10-A3 | Peppered moth and industrial melanism | Å |

---

## 7. Build order and risks

1. **Registry and catalogue:** `js/acts/nat.js`, the `nat` entry in `catalog.js`, new families. Coordinate with the KRLE and Norsk plans so all three subjects register the same way.
2. **Vertical slice: 8-A1 q1–q3** (Feltarbeid, Hvem spiser hvem?, Bobler i lyset). It is the first thing 8th grade does in the autumn, it proves the Myrtjernet place, the field notebook, the food-web UI and — most importantly — the **experiment bench** that all later acts reuse. Then finish 8-A1.
3. **8-A2** (the bench + report builder + risk form; mostly interiors, small world cost).
4. **10-A1** (new UIs seismo and plater; the time-hop palettes).
5. **10-A2**, then **10-A3** (the block-code UI is the last new piece).

Rough effort: 8-A1 4 sessions (bench included), 8-A2 3, 10-A1 4, 10-A2 3, 10-A3 3, registry 1.

**Risks:**
- **The bench becomes a giant component.** Keep it data-driven (one config per experiment) and small; build it in the slice and resist adding features later.
- **Too much text in a science game.** Each quest must have a hands-on step before the questions; cut text first.
- **Scientific simplifications that are wrong.** The fact list is long; the simulations (selection, plate boundaries, bubble counts) must say they are models.
- **Performance:** the pond, instanced hares/rabbits and night sky must stay within the Act III budget (~150 draw calls on «lav»).
- **Sami content** cannot ship without review; it is kept optional so it never blocks an act.
- **Overlap with samfunnsfag** (Storfjellet, climate): cross-link, don't duplicate.

---

## 8. Open questions for the teacher

1. **Two 8th-grade acts and three 10th-grade acts** – is this split right, or should genetics and evolution be one 10th-grade act?
2. **The 8th-grade driving case** (fill in Myrtjernet for a car park): good, or should the field work stay free of a conflict?
3. **Free-text answers** (the «explain to a parent» homework, the recommendation, exhibition labels): should the game check them for concepts, as in samfunnsfag, or only collect them for the teacher?
4. **The «genetic wheel»:** OK to replace real human traits with peas, rabbits and fictional traits (see 5.5), or do you want the school's own wheel recreated?
5. **Programming:** is a home-made block editor in the evolution act enough for aim 7, or do you want a programming task in 8th grade too?
6. **Sensitive topics (aims 20–21):** do you want a teacher switch to unlock those future acts, and who besides you should review them (the school nurse)?
