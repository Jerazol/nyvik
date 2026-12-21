# Samisk innhold i Nyvik 10. trinn – faktasjekk og antakelser

**Status: ikke verifisert.** This is a checklist of every fact, assumption and design choice about the Sami that the 10th-grade plan (`10trinn-plan.md`) relies on, mainly in Akt VII «Storfjellet» and Akt VIII «Sápmi», plus the Sami thread that starts in Akt V–VI. Nothing below has been checked against sources yet; the claims are written the way we *intend* to use them in the game.

**A Sami consultant must review this list and the finished Sami content before release** (for example a Sami teacher, Samisk senter / a regional Sami language centre, or Sametinget's education department). Until then, Akt VIII is shown as «utkast» on the start page.

How to use the list:
- **Status** says what kind of item it is:
  - **F** = fact to verify against a source;
  - **A** = assumption we made that may be wrong;
  - **S** = design choice that needs Sami input (not something a source can settle alone).
- **Risk** is what goes wrong if the item is wrong: **H** = hurtful, misleading or factually wrong in a way pupils will learn; **M** = noticeably wrong to people who know; **L** = small detail.
- Tick **✓** and add the source and date when verified. Change the game text if the source says otherwise.

Suggested sources, used by number below:
1. Sametinget (sametinget.no): facts about the Sameting, elections, the electoral roll, consultation agreements, language.
2. Store norske leksikon (snl.no) and Norsk biografisk leksikon.
3. NRK Sápmi (nrk.no/sapmi): current cases, language, the Fosen case.
4. Sannhets- og forsoningskommisjonen, report to the Storting 1 June 2023 («Sannhet og forsoning – grunnlag for et oppgjør med fornorskingspolitikk og urett overfor samer, kvener/norskfinner og skogfinner»).
5. Lovdata: Grunnloven § 108, sameloven (especially chapter 4 on consultations), reindriftsloven, finnmarksloven.
6. ILO Convention 169 (ilo.org) and the UN Declaration on the Rights of Indigenous Peoples (UNDRIP, 2007).
7. Høyesterett, HR-2021-1975-S (Fosen), and later news on the settlement.
8. Udir / NDLA teaching material on the Sami, Norwegianisation and Indigenous rights (samfunnskunnskap and samfunnsfag).
9. Samisk senter / Sámi allaskuvla (Kautokeino), Divvun/Giellatekno (spelling and dictionary), Sátni.org (North Sami dictionary).
10. Landbruksdirektoratet / Reindriftsforvaltningen: «Ressursregnskap for reindriftsnæringen», reindeer numbers, siida districts.
11. Riddu Riđđu, Sámi Dáiddaguovddáš and Sami museums (RiddoDuottarMuseat, Saemien Sijte) for culture, duodji and gákti.
12. Statistisk sentralbyrå (ssb.no): «Samisk statistikk».

---

## 1. Names and North Sami language

| # | Claim as we intend to use it | Why it matters in the game | Status | Sources | Risk |
|---|---|---|---|---|---|
| 1.1 | **Ánde**, **Elle** and **Biret** are real North Sami first names, spelled this way, and fit a boy of ~15, his mother (~45) and his grandmother (~95, born ~1928). | The main Sami characters. | F + S | 9, 1, 2 | M |
| 1.2 | **Sara** is a common Sami family name in inner Finnmark (Kautokeino / Guovdageaidnu). | Family name «Sara». Should not accidentally point at one real, well-known family. | F + S | 2, 12 | M |
| 1.3 | Greetings: **«Buorre beaivi»** (good day), **«Bures»** (hi), **«Giitu»** (thanks), **«Mo manná?»** (how are you). Spelling with á, č, đ, ŋ, š, ŧ, ž. | Ánde and Elle greet the player in North Sami. | F | 9 | M |
| 1.4 | Words we plan to use, with meanings: **boazu** (reindeer), **siida** (herding community / work unit), **guohtun** (winter grazing, also «grazing conditions»), **duodji** (Sami handicraft), **gákti** (Sami garment), **lávvu** (tent), **goahti** (turf/wood hut), **sápmi / Sápmi** (the Sami area, also «Sami person»), **joik / juoigan**, **eallu** (herd), **beaivi** (day/sun). | Codex (begrepsboka) entries and dialogue. | F | 9, 8 | M |
| 1.5 | The family's everyday language mix: Elle speaks North Sami at home and Norwegian with outsiders; Ánde understands but speaks it less well; Biret lost much of her Sami at boarding school and got it back late in life. | Shows language loss across generations. Must be plausible, not a cliché. | A + S | 4, 3 | H |
| 1.6 | The family writes **bokmål** when speaking Norwegian (set per family in `content/familier.js`), with Sami words in italics. | Language rule in the codebase. Bokmål vs nynorsk is our choice; check it doesn't feel wrong for inner Finnmark. | S | – | L |
| 1.7 | Sami words in game text are never used for comic effect and every one has a glossary entry. | Respect, and learning. | S | – | H |
| 1.8 | North Sami is one of several Sami languages (also Lule, South, Pite, Ume, Inari, Skolt, Kildin, Ter), some critically endangered. | One line in the codex. | F | 2, 1, 9 | M |
| 1.9 | Sami is an official language alongside Norwegian, with a «forvaltningsområde for samisk språk» (municipalities where Sami has special status; Kautokeino and Karasjok among them). | Codex/quest line in Akt VIII. Check the current list of municipalities. | F | 5 (sameloven ch. 3), 1 | M |

## 2. Reindeer herding

| # | Claim as we intend to use it | Why it matters in the game | Status | Sources | Risk |
|---|---|---|---|---|---|
| 2.1 | A **siida** is a group of families who herd reindeer together on a shared area. In Norwegian law the term is used in reindriftsloven. | Ánde's family belongs to a siida; it is a codex term. | F | 5, 10, 2 | M |
| 2.2 | Herding follows a yearly cycle with seasonal pastures: **winter pasture** inland (lichen), **spring** calving land, **summer pasture** by the coast/islands, and autumn slaughter/sorting. Eight seasons in the Sami year. | The mountain «Storfjellet» was planned as the winter pasture; changed in Akt VII to spring/calving land and flyttlei (see 5.5). | F | 10, 2, 11 | M |
| 2.3 | In winter reindeer dig through snow to reach lichen. When rain falls on snow and freezes, an **ice crust** locks the grazing (**låste beiter**; Sami *bodneguohtun* / *čuokki* or similar — check the exact terms). | Akt VII quest 2 «Låste beiter». The Sami terms must be checked. | F | 9, 10, 3 | H |
| 2.4 | Ice-locked pastures have become more frequent with climate change, forcing extra feeding or moving the herd. | Ties herding to climate change. Check it is stated by a reliable source and not overstated. | F | 10, 3, 2 | M |
| 2.5 | Herders today use snowmobiles, ATVs, GPS collars, drones and phones. Reindeer herding is a business with budgets and regulations (reindeer numbers are regulated). | The family is modern, not «exotic». | F | 10, 3 | M |
| 2.6 | Only people of Sami descent (with herding in the family) can own reindeer in the Sami reindeer-herding area, with exceptions. | One codex line, if used. | F | 5 (reindriftsloven § 9), 2 | M |
| 2.7 | Wind farms, roads and power lines on reindeer pasture disturb the animals; reindeer avoid the area, so the pasture is lost in practice beyond the turbine footprint. | The core of the Storfjellet conflict. The size of the effect is debated; present it as the herders' argument with the court's view. | F | 7, 3, 10 | H |
| 2.8 | A reindeer fence, a separation corral (*gărdi*?) and lávvu are plausible on our fictional mountain. | 3D world objects. Check the Sami word for the corral. | F + S | 9, 11 | L |
| 2.9 | Not all Sami are reindeer herders. Only about 10% (check figure) of Sami live from herding; most live like other Norwegians, many in cities. | Must be said in Akt VIII quest 1, so pupils don't conclude «Sami = reindeer». | F | 12, 2, 8 | H |

## 3. Boarding schools and the Norwegianisation policy

| # | Claim as we intend to use it | Why it matters in the game | Status | Sources | Risk |
|---|---|---|---|---|---|
| 3.1 | The **Norwegianisation policy** (*fornorskingspolitikken*) ran from about **1850 to about 1960–1980** (check the start and end years the textbooks use). | Akt VIII quest 2 and the codex. | F | 4, 2, 8 | H |
| 3.2 | The school instruction of 1880 («Instruks for lærerne») and **«Wexelsen-plakaten» (1898)** required Norwegian as the language of instruction; Sami and Kven could only be used as an aid. | Codex / tidsglimt. | F | 4, 2 | M |
| 3.3 | Many Sami children were sent to **state boarding schools (internatskoler)**, especially after **«Finnmarksvedtaket» (1936)** (check name and year), and were forbidden or discouraged from speaking Sami. | The 1930s time hop with young Biret. If Biret is born ~1928, she starts school ~1935. Dates must fit. | F | 4, 2, 8 | H |
| 3.4 | Punishment for speaking Sami varied: from being scolded or shamed to physical punishment; experiences differed a lot between schools. | What we show in the scene. Do not exaggerate or understate. | F + S | 4 | H |
| 3.5 | The **Land Sale Act of 1902** (jordsalgsloven) required Norwegian language and a Norwegian name to buy state land in Finnmark. | Possible codex line. | F | 4, 2 | M |
| 3.6 | Consequences: language loss, people hiding their Sami background, shame, broken ties between generations — and a revival from the 1970s (Alta, language centres, Sami schools). | Biret's story and the quest explanation. | F | 4, 2, 3 | H |
| 3.7 | The **Truth and Reconciliation Commission** (Sannhets- og forsoningskommisjonen) was appointed by the Storting in **2018** and delivered its report on **1 June 2023**. It covered Sami, Kvens/Norwegian Finns and Forest Finns. | Akt VIII quest 2 ending, codex. | F | 4 | M |
| 3.8 | The Norwegianisation also hit **Kvens/Norwegian Finns** and **Forest Finns** (and Romani/tater people in other ways). | Should be mentioned so pupils don't think it was only the Sami. | F | 4, 2 | M |
| 3.9 | King Harald's apology (1997) and the state's later statements. | Possible tidsglimt. Check wording and year. | F | 2, 1 | M |

## 4. Legal rights and political bodies

| # | Claim as we intend to use it | Why it matters in the game | Status | Sources | Risk |
|---|---|---|---|---|---|
| 4.1 | The Sami are recognised as an **Indigenous people** in Norway. Criteria (ILO 169 art. 1): descent from the people who lived in the area before the present state borders; kept some or all of their own social, economic, cultural and political institutions; self-identification. | Akt VIII quest 1 sorting task. | F | 6, 2, 8 | H |
| 4.2 | Norway ratified **ILO 169 in 1990**, as the first country. | Codex. | F | 6, 2 | M |
| 4.3 | **Grunnloven § 108** (formerly § 110 a, adopted 1988): the state shall create conditions for the Sami people to secure and develop its language, culture and way of life. | One of the four «shields» in quest 3. Check current wording. | F | 5 | H |
| 4.4 | **Sameloven** (1987) established the Sameting and covers Sami language. **Chapter 4** (in force 2021) sets the **duty to consult** (*konsultasjonsplikt*) for state, county and municipal bodies on matters that may directly affect Sami interests. | The «duty to consult» shield and the hearing. Check that municipalities are covered and since when. | F | 5, 1 | H |
| 4.5 | The **Sameting** opened in **1989** in Karasjok, has **39 representatives**, elected every four years together with the Storting election, by people on the **Sami electoral roll** (samemanntallet). | Akt III already says 1989 / Karasjok / 39 (`content/akt3/begreper.js`), so check that too. | F | 1 | M |
| 4.6 | The Sameting is an elected body with advisory power on most issues and decision power over some areas (e.g. parts of culture, language and education funding); it is not a «parliament» with law-making power. | Must not overstate its power. | F | 1, 2 | H |
| 4.7 | The **Fosen judgment**, Høyesterett **11 October 2021** (HR-2021-1975-S): the licence and expropriation for Roan and Storheia wind farms on Fosen were **invalid** because they violated the herders' right to enjoy their culture under **SP art. 27** (the UN Covenant on Civil and Political Rights). The turbines kept running for years afterwards; settlements with the siidas came in **2023–2024** (check details). | Deep dive and the «court» ending of the hearing. Very well known; must be exactly right. | F | 7, 3 | H |
| 4.8 | **SP art. 27** protects minorities' right to enjoy their own culture, and in Norwegian law it takes precedence over ordinary law via menneskerettsloven. | The legal reasoning in 4.7. | F | 5, 7 | M |
| 4.9 | **UNDRIP** (2007) and the principle of **free, prior and informed consent** — it is a declaration, not binding like ILO 169. | Possible codex line; do not mix up with the duty to consult. | F | 6 | M |
| 4.10 | The **Alta case** (1979–82): protests, hunger strikes outside the Storting, the dam was built, but the case led to the Sami Rights Committee, Grunnloven § 110 a, sameloven and the Sameting. | Deep dive bridging Akt VII and VIII. | F | 2, 3 | M |
| 4.11 | **Finnmarksloven** (2005) and Finnmarkseiendommen (FeFo). | Only if used; probably too detailed. | F | 5, 2 | L |
| 4.12 | **National minorities** in Norway: Kvens/Norwegian Finns, Forest Finns, Jews, Roma, Romani people/tater. The Sami are an Indigenous people, **not** a national minority. | Sorting task in quest 1: must be exactly right. | F | 2, 8 | H |
| 4.13 | **Samefolkets dag**, 6 February (from the first Sami national meeting in Trondheim, 6 February 1917). | Tidsglimt. | F | 1, 2 | L |
| 4.14 | The Sami flag (1986) and national anthem «Sámi soga lávlla». | Possible visual detail. | F | 1, 2 | L |

## 5. Culture: duodji, gákti, joik, places

| # | Claim as we intend to use it | Why it matters in the game | Status | Sources | Risk |
|---|---|---|---|---|---|
| 5.1 | **Gákti** differs by region and family; the colours and cut show where you come from. It is worn on special occasions (confirmations, weddings, Samefolkets dag, church, the Sameting opening), by some also daily. | We show gákti only on Sami characters and only at fitting moments. A low-poly gákti must not be a caricature. **Which region's gákti (Kautokeino?) do we model, and is it acceptable to model one at all?** | F + S | 11, 1 | H |
| 5.2 | **Duodji** is Sami handicraft (knives, cups/guksi, textiles, silver), with rules and a trademark (Sámi Duodji). | Possible prop or codex line. | F | 11, 2 | M |
| 5.3 | **Joik** is personal (you joik a person, a place or an animal, not «about» them) and has been stigmatised and even banned in churches/schools. | We never use joik as a sound effect or background music. If joik appears at all, it is only described, or a real artist is credited with permission. | F + S | 11, 2 | H |
| 5.4 | The fictional mountain «Storfjellet» and the family's district need a Sami name too (e.g. a North Sami name for the mountain). Many places in Sápmi have official Sami names alongside Norwegian ones (stadnamnlova). | Place naming in the world and on signs. The Sami name must be correct North Sami, not invented nonsense. | F + S | 9, 5 | M |
| 5.5 | Nyvik is fictional and placed somewhere on the coast. If Storfjellet is a winter pasture, the family probably has their **summer** pasture on the coast near Nyvik, not winter. **Geography check:** winter pastures are usually inland (Finnmarksvidda), so a wind farm on Nyvik's coastal mountain fits **summer/autumn pasture or a migration route** better — or the conflict must be moved. | Affects the whole Storfjellet story. Decide before building Akt VII. | A | 10, 7 | H |
| 5.6 | The lávvu and goahti models, the reindeer fence and the camp look plausible for today (not 1800s). | 3D world. | S | 11 | M |

## 6. What NOT to depict (stereotypes and harm)

These are design rules, to be confirmed by the Sami consultant:
- **S** Not all Sami wear gákti every day, herd reindeer or live in lávvu. Most Sami characters should appear in everyday clothes, with modern jobs, in towns too.
- **S** No «noble native» or «victim only» portrayal. The Sara family argues, disagrees internally, and runs a business.
- **S** No fake Sami words, no joik as a sound effect, no sacred items (e.g. the *goavddis* drum) used as props or game items.
- **S** No mocking or quiz options that make fun of Sami culture, even as «wrong answers». Wrong options must be plausible misunderstandings, not jokes.
- **S** The boarding-school scene must not be gamified so that the player «wins» by speaking Norwegian. The choice is between helping Biret and following the rules, and both have consequences; no points for following the rules.
- **S** Pupils who are Sami themselves may be in the class. Text must work for them: no «they», «them» othering in the narrator's voice; use «samer» and «samisk» respectfully and as their own words.
- **S** The wind-farm conflict is fictional. It must not look like a specific real ongoing case (e.g. one named siida), except in deep dives that are clearly marked as real (Fosen, Alta).
- **F** Avoid the outdated words «lapp» / «finn» except when quoting history, and then explain them.

## 7. Process

1. Before writing Akt VII–VIII dialogue: check sections 2.3, 2.7, 3.1, 3.3, 4.1, 4.4–4.7, 4.12 and 5.5 against the sources (the **H** items that the story depends on).
2. Write the first draft with all Sami words marked so they are easy to find (the language lint gets a whitelist for them).
3. Send the draft text and screenshots to a Sami consultant with this list.
4. Fix, mark the items ✓ with source and date, and only then remove «utkast» from Akt VIII on the start page.
