# Nyvik for 10. trinn – expansion plan (samfunnsfag)

Status: **plan approved, building started** (Akt V vertical slice on branch `10trinn-akt5`). Open questions are resolved in section 6. Based on the 10th-grade weekly plans for weeks 34–01 (autumn term). The spring-term plans are missing (see section 6).

The same rules apply as for Acts I–IV:
- At most 2–3 questions per interaction.
- Optional deep dives (the blue stones, «tidsglimt»).
- Learning by doing.
- Each act loads on demand and runs on low-end laptops.
- Each family keeps one written standard (bokmål or nynorsk).
- No borrowing from The Bloodline.

---

## 1. What the 10th-grade autumn covers

| Weeks | Goals for the period (paraphrased) | Work at school | Work at home |
|---|---|---|---|
| 34–35 | Know how Norway became a welfare state after 1945. Explain the key features of the Norwegian welfare state. Reflect on what the welfare state does for you and what you do for it. | Pick up the thread from 1945 and follow the welfare state's development. | In one day, find **3 things you meet that are part of the welfare state**. For each: *what is it, how does it help people, who really pays, what would happen if it did not exist?* |
| 36–37 | Challenges for the welfare state and how it shapes our lives. Separation of powers (*maktfordelingsprinsippet*), the justice system, *rettssikkerhet*. | Welfare-state challenges. How power is divided in Norway. How the justice system works. | – |
| 38–39 | Separation of powers, the justice system, *rettssikkerhet*, *rettsstat*. | Few lessons because of a culture/identity week and a school trip. | – |
| 41 | – | **Test on the welfare society** (Friday). | Revise for the test. |
| 42–46 | Sustainable development and its three dimensions (economic, social, environmental). How climate change and the use of natural resources affect people and society. Human rights and Indigenous rights. The Sami as an Indigenous people. The Norwegianisation policy (*fornorskingspolitikken*) and its consequences. How Indigenous rights affect political decisions today. **Discuss conflicts of interest between encroachment on nature, business development and Indigenous rights.** | Indigenous peoples and minorities, the Norwegianisation policy, the legal protection of Indigenous peoples. | Textbook reading with exercises. |
| 47–48 | Same goals. | Continue with Norwegianisation, Indigenous legal protection and **current cases**. | **Rehearse a role-play** (learn the script, meet to rehearse). |
| 49–01 | Same goals. | Finish the topic: **presentations on current cases about Indigenous rights**. | Prepare the presentation. |

Observations that shape the design:
- **Three blocks:** the welfare state (4 weeks plus a test), the rule of law (2–3 short weeks), and sustainability + Indigenous rights (9 weeks). The last block is the biggest and needs the most game.
- **The 8th-grade Act III overlaps:** it already teaches the separation of powers, the Storting, the government and the three court levels, and has a Sameting deep dive. The 10th-grade content must **build on** this, not repeat it:
  - *rettssikkerhet* principles;
  - the rule of law;
  - the police and prosecution;
  - how the powers check each other in practice;
  - the Sameting's real influence (the duty to consult).
- **The homework becomes gameplay:**
  - «Find 3 welfare things today» becomes a walk-around hunt.
  - The «role-play» becomes a hearing that the player takes part in.
  - The «presentation of a current case» becomes a news piece that the player produces, reusing the front page from Act IV.

Relevant LK20 competence aims after 10th grade ([SAF01-05](https://www.udir.no/lk20/saf01-05), 19 aims, paraphrased; the numbers follow the order in the curriculum):
- **19** – Describe features of the political system and the welfare society in Norway **today** and reflect on central challenges. (The aim does not mention the historical development; the 1945–67 part of Akt 1 is background.)
- **9** – What human rights and Indigenous rights mean. **16** – Actors with power in society. **18** – Laws, rules and norms, and what breaking them leads to. These are the nearest aims for the rule of law: *maktfordeling*, *rettsstat* and *rettssikkerhet* are **not** named in any aim. They come from the school's period plan.
- **10** – The Norwegianisation policy towards the Sami **and the national minorities**, and its consequences. (Akt 4 is about the Sami; the national minorities get little room.)
- **11** – Dimensions of sustainable development and how they affect each other, and measures. (Conflicts of interest about land use are our angle, not the wording of the aim.)
- **1–2** – Use methods and sources critically in social-science exploration. Act IV's source-criticism tools can be reused here.

Not covered by the 10th-grade autumn acts: 4–8 (among them the aims on Holocaust and terror) and 12.

---

## 2. Narrative frame: «Nyvik, to år etter»

- **Time.** The 10th-grade track takes place **two years after Act IV**, in today's Nyvik. The 8th-grade classmates are now in 10th grade:
  - Tiril (smed, nn)
  - Sander (sindre, nb)
  - Kaja (nabo_kari, nn)
  - Petter (nabo_per, nb)
  - Even (tilflytt, nb)

  This leaves **«ett år etter»** free for a future 9th-grade track.
- **The player.** As before, the player belongs to the host family (heim, nb). Guro has moved on from the local paper and works as a **nurse at Nyvik helsehus** (*helsehus* is a local health and care centre). That gives a natural way into the welfare state.
- **The time portal.** The law stone (Act I) is still the portal. Its carvings now include **«Alle skal med»**, Nyvik's welfare-state motto, so the stone keeps tying the eras together.
- **The new driving conflict.** Nyvik kommune and an energy company plan **Storfjellet vindkraftverk** on the mountain behind Nyvik. That mountain is the **spring/calving land and migration route (flyttlei)** of a Sami reindeer-herding family who have used it for generations; their winter pasture is inland on the vidda and their summer pasture by the coast (decision on checklist item 5.5, see below). The conflict runs through the whole track:
  - it starts as a background rumour in Act V (it would bring jobs and tax money for the welfare state);
  - it gets a legal angle in Act VI;
  - it is the main story in Acts VII–VIII.
- **It must be fictional.** It is inspired by real types of cases, such as wind power on reindeer pasture and mines and dumping in the fjords. The real Fosen judgment (Høyesterett 2021) appears only as a deep dive, clearly marked as real.
- **Each act stands alone (confirmed requirement).** Grade 8 is never a prerequisite. A 10th grader who never played Acts I–IV gets a 30-second recap at the law stone, each returning classmate is introduced in one line the first time they speak, and nothing depends on the 8th-grade saves or on earlier 10th-grade acts. If an 8th-grade save exists, small optional callbacks appear: «Sander har slutta å skrive anonymt …».

### New people and families (written standard set per family, as in `content/familier.js`)

| Family id | People | Standard | Role |
|---|---|---|---|
| `heim` (existing) | Guro (nurse), **oldemor Gudrun**, born 1938 | nb | Gudrun's memories drive the time hops to 1945 and 1967 in Act V. |
| `sigrid` (existing) | Solveig Lie, still mayor | nn | Wants the wind farm: jobs and tax money. |
| `vakt` (existing) | Hallgeir, police officer | nn | Act VI arrest and the rights of the accused. |
| `sara` (**new**) | **Ánde Sara** (a classmate, reindeer herder's son), his mother **Elle Sara**, grandmother **Biret** | nb, with North Sami words in italics | The herding family. Biret's boarding-school story is the core of the Norwegianisation quest. |
| `kraft` (**new**) | **Project manager Terje Holm** (energy company) | nb | Fair, not a villain. |
| `natur` (**new**) | **Vilde Myren** (environmental organisation) | nn | Environmental side. |
| `konflikt` (**new**) | **Mediator Randi Aas** (konfliktrådet) | nb | Act VI. |

Sensitivity rules for the Sami content (very important):
- Write with Sami input before release, for example from a Sami teacher, or by checking against Sametinget's teaching resources and the Truth and Reconciliation Commission's report (2023).
- No costume caricatures.
- The *gákti* only on Sami characters and at the right occasions.
- The joik is never used as a sound effect.
- Sami words are spelled correctly, and every one has a glossary entry.
- The herding family is not only victims. They argue, disagree among themselves and run a modern business: snowmobiles, GPS collars, a phone.

How the track differs from The Bloodline:
- It is not generational family drama.
- The structure comes from the curriculum and the class's own activities (the hunt, the hearing, the presentation).
- The look is our own low-poly Nyvik.

---

## 3. The acts

Proposed as a separate track, **«10. trinn»**, with its own numbering on the start page (Akt 1–4 for 10. trinn). Internal ids use the `saf10_*` prefix (see section 4). The working titles below call them **Akt V–VIII** to set them apart from the 8th-grade Acts I–IV.

### Akt V – Fellesskapet (the welfare state) · weeks 34–37 (+ the test in week 41)

- **Setting:** Nyvik today. Nyvik helsehus, NAV, the school, the library and the bus are new buildings added to `town.js`.
- **Time hops:** Nyvik **1945** (burnt houses, ration cards) and **1967** (the National Insurance Act, folketrygden).
- **Main mechanic:** finding things, and «what if it didn't exist?» before/after views.

| # | Quest | What the player does | Concepts |
|---|---|---|---|
| 1 | **Hverdagsjakten** | Spend one day in Nyvik (the homework assignment): find at least 5 of about 10 welfare «things»: a free school, the health clinic, the bus card, the library, a pension, child benefit, sick pay, the doctor, a ramp. For each one you pick: *who it helps*, and *who pays* (tax, fees or the user). Pressing «Hva om det ikke fantes?» turns the scene grey and shows the alternative. | velferdsstat, universelle ordninger, skatt |
| 2 | **Gudruns 1945** | Through the law stone to 1945. Oldemor Gudrun, aged 7, in the rebuilding. Help rebuild (carry, distribute), and see what people did *without* a welfare state: family, charity, the poorhouse. Choose 3 of 6 reforms to give Nyvik (child benefit 1946, folketrygden 1967, kindergarten, free health care …) and watch the town change. | gjenreisning, fattigforsorg, Arbeiderpartistaten (in brief) |
| 3 | **Spleiselaget** | Budget minigame (reuse `budget.js`): Nyvik kommune's welfare budget, with tax income, oil-fund money and expenses. Then Gudrun, now 88, needs a place at the nursing home, Ánde's family needs to borrow money for the farm, and the school needs a teacher. Not everything fits. | skatt, omfordeling, prioritering, Oljefondet/handlingsregelen (deep dive) |
| 4 | **Eldrebølgen** | The challenges, *learned by doing*: a 10-second time-lapse of Nyvik's population pyramid 2025→2060, then a dilemma at the helsehus (too few nurses: Guro has to choose). Sort challenges into *demography*, *economy*, *abuse/fairness* and *immigration/labour*. The wind-farm money is offered as a «solution»: the hook into the next acts. | utfordringer, dugnad, samfunnskontrakt |
| 5 | **Prøven** | Revision before the week-41 test, «Velferdsquizen» (like Høstfesten, Act II). Stations around the town square, then a short text: «Hva gjør velferdsstaten for deg – og hva gjør du for den?» (the stated goal for the period). | revision |

- **Deep dives:**
  - **Gerhardsen og gjenreisinga** (1945–65);
  - **Oljefondet**: a 30-second interactive «spend 3% or 10%?»;
  - **Velferdsstater i verden**: Norway / USA / a country without a welfare state, compared.
- **New in the world:**
  - helsehus and NAV buildings (exteriors with simple interiors);
  - a 1945 variant of the town (burnt facades and temporary barracks, *brakker*, as a palette swap plus a few extra models);
  - a population-pyramid UI (SVG).

### Akt VI – Rettsstaten (rule of law and *rettssikkerhet*) · weeks 36–39

Short (4 quests), because the 8th-grade Act III already covers the courts and the separation of powers.

- **Setting:** Nyvik today, the police station and Nyvik tingrett. Reuse the courtroom interior from Act III.
- **The case:** Someone has spray-painted «NEI TIL VINDKRAFT» on the town hall. Ánde is suspected because «it's obvious who's against it».

| # | Quest | What the player does | Concepts |
|---|---|---|---|
| 1 | **Om Brand hadde vært politi** | A callback to Act III's «what if». Brand-style justice (punishment without a trial, guilt by association) vs the rule of law. Collect 5 *rettssikkerhet* principles as «keys»: no punishment without law; presumed innocent; the right to a defence lawyer; open trials; equality before the law. Each key is found by seeing it **broken** first. | rettsstat, rettssikkerhet, uskyldspresumsjon |
| 2 | **Arrestasjonen** | Hallgeir brings Ánde in. You are his friend at the police station: read his rights, the role of the prosecution, and what the police may and may not do (search, custody). Source-criticism callback: the «evidence» on social media is a rumour. Use Kildelupen. | politi, påtalemyndighet, bevis |
| 3 | **Konfliktrådet** | The real culprit (a 15-year-old) is found. Mediation meeting: as the mediator's helper, ask the 2–3 right questions so the parties reach an agreement. Compare conflict council / youth sentence / prison. | konfliktråd, ungdomsstraff, gjenopprettende rett |
| 4 | **Maktene passer på hverandre** | The mayor wants to «fast-track» the wind farm. Show the checks in practice: the Storting's control of the government (*kontrollhøring*), the courts' review of a decision (*domstolskontroll*), the media and the Sameting as a «fourth power». Place 4 «stop signs» on a diagram. | maktfordeling, kontroll, Grunnloven |

- **Deep dives:**
  - **22. juli-rettssaken** as a test of the rule of law. A sensitive topic, so text only, written carefully, with teacher notes;
  - **Menneskerettighetene / EMK**.
- **New in the world:** a police-station interior (small). Everything else is reused.

### Akt VII – Storfjellet (sustainable development) · weeks 42–46

- **Setting:** Nyvik and the mountain above it. New terrain «Storfjellet»: a plateau with lakes, a reindeer fence, a wind-measuring mast, and a fish farm in the fjord.
- **Pasture decision (checklist 5.5, decided while building Akt VII):** winter pastures are usually inland, so Storfjellet is **not** the Sara family's winter pasture. It is their **spring/calving land and the migration route (flyttlei)** between the winter pasture on the inland vidda and the summer pasture by the coast. The planned wind farm sits on the calving land and across the flyttlei. «Låste beiter» therefore takes place on the inland winter pasture (a winter-holiday trip), and the app view shows Storfjellet with turbines. Akt VIII and the hearing must use the same geography. Recorded at the top of `docs/fakta/saf10_berekraft.json`.
- **Built order:** Tre sirkler (October) → Fjorden → Låste beiter (February winter holiday) → Fotavtrykket. Fjorden comes before Låste beiter so the seasons run in order.
- **Main mechanic:** the **three-dimension sorter**, sorting into three overlapping circles (economic / social / environmental), used throughout. A consequence can land in an overlap.

| # | Quest | What the player does | Concepts |
|---|---|---|---|
| 1 | **Tre sirkler** | Walk the planned wind-farm area with Terje Holm (energy company) and Vilde Myren (environment). Pick up consequence cards (jobs, roads, birds, power prices, noise, property tax, reindeer pasture) and sort them into the three circles. No single right answer for the overlaps: explain your choice. | bærekraftig utvikling, tre dimensjoner |
| 2 | **Låste beiter** | Winter with Elle Sara: rain on snow has turned into ice (climate change). Steer the herd (simple follow mechanic) to pasture that is not ice-locked, then see the same pasture with the wind farm on it. | klimaendringer, naturressurser |
| 3 | **Fjorden** | The fish farm: jobs and export money vs lice and wild salmon. Measure, report, decide. Mirrors quest 1, but here the player builds the argument on their own. | ressursbruk, interessekonflikt |
| 4 | **Fotavtrykket** | Personal choices vs system choices: the player's own day as a footprint (transport, food, phone). Then: what can one person do, and what must the Storting and the world do? The Paris Agreement and the UN Sustainable Development Goals, briefly. | bærekraft globalt, FNs bærekraftsmål |

- **Deep dives:**
  - **Brundtland-rapporten 1987**;
  - **Alta-saken 1979–82**, the bridge to Act VIII.
- **New in the world:**
  - a `storfjellet.js` terrain (heightmap plus snow material);
  - instanced reindeer (a simple 4-legged rig with ≤200 triangles, merged into one InstancedMesh);
  - wind turbines (instanced, animated blades);
  - a fish-farm ring.

### Akt VIII – Sápmi (Indigenous peoples, Norwegianisation, rights) · weeks 46–01

- **Setting:** the Sara family's *siida*: the reindeer camp, Biret's house, the school in 1935 (time hop: a boarding school, *internatskole*), the Sameting plenary chamber (a reskin of the Storting interior) and the Nyvik kommunestyre hall.

| # | Quest | What the player does | Concepts |
|---|---|---|---|
| 1 | **Hva er et urfolk?** | Ánde shows the herd, the GPS collars and the family's year. Sort statements into *urfolk* / *nasjonal minoritet* / *both* / *neither* (Sami, Kvens, Forest Finns, Roma, Romani people, Jews). The criteria come from ILO 169: the people who were there first, their own culture, not the dominant group. | urfolk, nasjonal minoritet, ILO 169 |
| 2 | **Biret og internatet** | Through the law stone to the 1930s. You are a new pupil at the boarding school with young Biret. The Sami language is forbidden, and you get scolded for using it. You have to choose between helping Biret and following the rules. Then back to old Biret today: «Jeg mistet språket mitt der.» Consequences: language loss, shame, and the revival. The 2023 Truth and Reconciliation Commission (Sannhets- og forsoningskommisjonen). | fornorskingspolitikk, konsekvenser, forsoning |
| 3 | **Rettsvernet** | Collect the four «shields» that protect Indigenous rights: Grunnloven §108, ILO 169, the Sami Act and the Sameting, and the **duty to consult**. Visit the Sameting (a reskinned interior) and see a consultation about Storfjellet. | urfolks rettsvern, Sametinget, konsultasjonsplikt |
| 4 | **Høringa** (the role-play) | Mirrors the class role-play in weeks 47–48. The kommunestyre holds a **hearing** on Storfjellet. Pick a role: reindeer herder, energy company, mayor, environmental organisation, or a young person who needs a job. Build your case from 3 of 6 arguments, answer one counter-argument, then hear the others. The council votes, and the result depends on the arguments and the legal shields, not on a «right» answer. **Outcomes (confirmed: several endings):** (a) the permit is granted as planned; (b) granted with conditions after consultation (smaller area, compensation, seasonal limits); (c) rejected; (d) granted, then taken to court by the herders, as in the Fosen deep dive. Which one happens depends on how strong the player's arguments were, whether they used the legal shields from quest 3, and whether they answered the counter-argument. Every ending is followed by the other parties' reactions, and the summary shows all sides. | interessekonflikt, drøfting |
| 5 | **Aktuell sak** (the presentation) | Mirrors the presentations in weeks 49–01. With Guro's old editor at Nyvik Tidende (reuse `q5_avisa`): pick one of 3 fictionalised current cases, check 2 sources in **Kildelupen**, and write the case as a front page or presentation slide with at least 3 concepts. The teacher summary shows the text. | presentasjon, kildekritikk |

- **Deep dives:**
  - **Fosen-dommen 2021** (real, presented as such);
  - **Alta-aksjonen**;
  - **Samefolkets dag, 6. februar**;
  - **Kvenene og skogfinnene** (national minorities).
- **New in the world:**
  - lavvu, *goahti* and a reindeer fence (low-poly);
  - the boarding-school interior (a classroom and dormitory);
  - Sameting colours on the Storting interior;
  - a kommunestyre hall (a new small interior);
  - North Sami glossary entries in the concept book (begrepsboka);
  - snow/winter sky presets.

Optional (if the spring plans call for it): **Akt IX – Globalt** (international cooperation, conflicts, the UN, the economy and working life). Not planned until the spring plans exist.

---

## 4. Technical plan

### Registering acts per grade and subject
Extend `ACTS` in `js/acts.js` with metadata that the planned multi-grade, multi-subject start page can group by:
```js
saf10_velferd: { id: 'saf10_velferd', subject: 'saf', grade: 10, term: 'h', order: 1,
  weeks: [34, 41], number: '1', title: 'Fellesskapet', kicker: 'Velferdsstaten', ... }
```
- Keep the existing ids `akt1`–`akt4` so current saves still work. Add `subject: 'saf', grade: 8, term: 'h', order: 1..4` to them.
- `next` links stay within a track.
- `ACT_ORDER` becomes a function: `tracks()` returns `{ saf: { 8: [...], 9: [], 10: [...] } }`.
- **Better still:** split the registry into `js/acts/saf8.js`, `js/acts/saf10.js` and so on, plus a tiny `js/acts/index.js` with just the track list. The start page then only loads the metadata for the track the user picks.
- **Save keys:** unchanged scheme, `nyvik-${id}-lagring`, so `nyvik-saf10_velferd-lagring`. Bump `VERSION` only if the state shape changes.
- **Content layout:**
  - `content/saf10/velferd/…`, `js/quests/saf10/velferd/…`;
  - new families are appended to `content/familier.js`. One shared file, so the «one standard per family» rule stays checkable by `js/core/lang.js`.
- **Optional move for consistency:** `content/akt1`… → `content/saf8/akt1`. Not needed now.

### The world: reuse vs new

| Need | Reuse | New module (loaded on demand) |
|---|---|---|
| Nyvik today | `town.js` (era `by`) | `world/addons/velferd.js` (helsehus, NAV, nursing home), `world/addons/politi.js` |
| Nyvik 1945 | `town.js` + palette | `world/addons/etterkrig.js` (burnt-house props, barracks) |
| The mountain | `terrain.js`, `nature.js`, `sky.js` | `world/storfjellet.js` (new era `fjell`), `world/reindeer.js` (InstancedMesh), `world/turbines.js` |
| Sápmi camp | `nature.js` | `world/siida.js` (lavvu, goahti, fence) |
| Interiors | `interiors.js` (`retten`, `storting`) | **Split `interiors.js` into one module per room** (`interiors/retten.js` …). Add `politi`, `kommunestyre`, `internat`, `sameting` (reskin). Today all rooms are in one file. |
| UI | `budget.js`, `sorter.js`, `kildelupen.js`, `tally.js`, `phone.js`, `summary.js`, the act-4 front page | `ui/venn3.js` (three-circle sorter), `ui/hearing.js` (role-based argument builder plus vote), `ui/pyramid.js` (population time-lapse, SVG), `ui/whatif.js` (grey «without it» overlay, mostly CSS) |

### Performance (low-end laptops)
- Each act should stay ≤ the current Act III budget: ~150 draw calls on «lav», one world plus at most 2 interiors.
- Reindeer, turbines and trees: InstancedMesh, ≤1 draw call per type.
- The winter terrain is a material/sky preset, not a second terrain.
- The 1945 hop reuses the town geometry with a different palette and a prop overlay. Do not build a second town.
- All new SVG pictures are 3–8 KB, as in `img/`.

### Rough effort per act (Claude-assisted sessions, including the test playthrough)

| Act | New world | New UI | Quests | Estimate |
|---|---|---|---|---|
| V Fellesskapet | medium (buildings + 1945 overlay) | pyramid, whatif | 5 | **3–4 sessions** |
| VI Rettsstaten | small | – | 4 | **2 sessions** |
| VII Storfjellet | large (new terrain, reindeer, turbines) | venn3 | 4 | **4 sessions** |
| VIII Sápmi | medium (siida, 2 interiors) | hearing | 5 | **4 sessions, plus external Sami review** |
| Registry and start page | – | – | – | 1 session (coordinated with the start-page task) |

### Build order
1. **Registry metadata (grade/subject/term) plus splitting the act registry.** This is a prerequisite for the new start page, so coordinate it there.
2. **Vertical slice: Act V, quests 1–2** (Hverdagsjakten + Gudruns 1945). It is early in the school year (weeks 34–35), mostly reuses `town.js`, and proves the 10th-grade frame, the new families and the «what if» mechanic. Then finish Act V.
3. Act VI (small, reuses the court).
4. Act VII (the new terrain is the biggest technical risk, so prototype the reindeer/turbine instancing first).
5. Act VIII (start the Sami content review early, in parallel with Act VII).

---

## 5. Test plan (same as today)
- Add every act to the automatic playthrough (`test.html?akt=<id>&autostart=ny&q=lav&fast=1`). It must pass with 0 errors.
- `?sjekk=1` language check: new families' standards are enforced. Sami words go in a whitelist so the bokmål/nynorsk checker ignores them.
- Run touch tests on the new UI (venn3, hearing).

---

## 6. Gaps and assumptions
- **The spring term of 10th grade is missing.** Typical LK20 spring themes are economy and working life, international cooperation, globalisation and conflict, plus exam revision. **Assumption:** the track ends with Act VIII before Christmas. The start page shows «Vårhalvåret – kommer» for 10. trinn. Nothing is designed for the spring until the plans exist.
- **The test in week 41 and the culture/identity week (38–39)** are school events. The game only offers revision (Act V, quest 5) and a short Act VI that fits the few lessons.
- **The role-play script and the «current cases»** are chosen by the teacher. Act VIII's hearing has fixed roles, but the 3 «current cases» in quest 5 should be easy to swap: put them in `content/saf10/sapmi/saker.js` and let the teacher edit that file.
- **9th grade is missing.** The frame (two years after Act IV) leaves «one year after» free, and the families and the law stone carry over.
- **Sami cultural review is required before launch** (see section 2). Until then, Act VIII is marked «utkast» on the start page.
- **Decisions (confirmed by the teacher, 2026-12-21):**
  1. **The 8th-grade classmates return as 10th graders**, but **grade 8 is never a prerequisite.** Every 10th-grade act must be fully playable from a fresh browser: every act opens with a short recap (who these people are, what the law stone is), introduces each returning character in one line, and reads no 8th-grade save. If an 8th-grade save exists, it only adds optional callback lines.
  2. **The Sara family is North Sami** (davvisámegiella). Names, greetings and every Sami word in the game go on the fact-check list in `10trinn-samisk-faktasjekk.md` and are reviewed by a Sami consultant before release.
  3. **The hearing outcome depends on the player's arguments**, with several possible endings (see Akt VIII, quest 4). The summary always shows all sides, so no ending is presented as «the right answer».
