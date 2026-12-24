# 8th grade workplans vs. Nyvik (Acts I–IV)

A review of the autumn workplans for 8th grade (weeks 36–51), Samfunnsfag rows only,
against what the game teaches today. Goals are paraphrased; no names or class details are copied.

**Short version:** the game already follows the plans almost goal for goal, and in the same order.
The acts' `GOALS` lists in `content/aktN/begreper.js` are close paraphrases of the plans' «Mål for perioden».
There is no need to change the storyline. A few small gaps are worth closing, and the
two tests in the plans suggest one cross-cutting feature: a revision mode.

## 1. The plans, period by period

| Weeks | Theme (as the plan names it) | Goals (paraphrased) | Work |
|---|---|---|---|
| 36–37 | «Sammen i samfunn» | Explain *identitet*; examples of what builds our identity; reflect on why humans are herd animals and why we choose to live in societies | Class work; homework on the subject team, due Friday wk 37 |
| 38–39 | «Sammen i samfunn» | Explain *rolle* and give examples of your own roles; reflect on expectations in roles; explain *kjønnsroller* | Homework «uke 38 og 39» on the team |
| 41–42 | «Sammen i samfunn» | Kjønnsroller and why they can be problematic; *norm*, formal/written vs informal/unwritten; *rollekonflikt* with examples from own life; *gruppepress*; what a society is, **with examples of different societies**; *sosialisering*; examples of different values | Teacher review, group work, individual work |
| 43–44 | «Sammen i samfunn» → (later) sources and digital traces | Everything above plus *identitet* again and *sanksjon* with examples | **Test in week 43** (revise with the PowerPoint and an «øveark» with own examples) |
| 45–46 | «Hvordan styres Norge?» | *Demokrati*/*diktatur* with example countries; *monarki*/*republikk* with example countries; *maktfordelingsprinsippet* (what, who, how) and how it looks in Norway | Class review, pair/group tasks, individual work |
| 47–48 | «Hvordan styres Norge?» | Maktfordeling in Norway; the Storting, the government and the courts (tingrett, lagmannsrett, Høyesterett) and their tasks | **Test in week 48** (øveark + PowerPoint) |
| 49–51 | «Kildekritikk og digital bevissthet» | Judge whether sources are credible; opinion vs fact; explore and reflect on **your own** digital traces and the **possibility of getting them deleted**; own and others' right to privacy, also online | Homework given by the teacher |

## 2. Mapping to the game

| Plan goal | Where in the game | Verdict |
|---|---|---|
| Identity, building blocks, herd animals, why societies | Act I q1–q4, glimpse «behov» | Covered well |
| Roles and expectations | Act II q1 (role switching, expectation sort) | Covered, but **«examples of roles *you* have»** is only implicit |
| Kjønnsroller, why problematic | Act II q3 (Tuva, «velg alle som passar») | Covered well |
| Norms, formal/informal | Act II q2 (+ glimpse «normer»), law stone from Act I | Covered well |
| Rollekonflikt from own life | Act II q5 (timer + free text «fra eget liv») | Covered well |
| Gruppepress, sanksjon | Act II q4 (+ sanction sort, Sanksjonsbua at Høstfesten) | Covered well |
| Sosialisering | Act II q6 (teaching Eilif) | Covered well |
| Values | Act II q7 (value sort + vote) | Covered well |
| **What a society is + examples of different societies** | Act II q7 `q_samfunn` (one question; the explanation mentions Nyvik/Norway/the world) | **Partly.** Definition yes, examples barely. The game's own eras (camp → village → town) are the perfect example, but this is never said out loud |
| Test wk 43 incl. identity | Act II q8 Høstfesten (revision stations, Identitetsveggen, Krøniken) | Covered well |
| Demokrati/diktatur + countries | Act III q1, q2; countries in q3's sort | Covered well |
| Monarki/republikk + countries | Act III q3 (four-group country sort, Nord-Korea question) | Covered well |
| Maktfordeling what/who/how, in Norway | Act III q4 (three keys, «who has executive power today»), glimpse Montesquieu | Covered; the **«how»** (the powers check each other) is stated in the codex more than played |
| Storting, government, courts | Act III q5, q6 (+ glimpses Sameting, Statsbudsjett) | Covered well |
| Test wk 48 | — | **No revision step** at the end of Act III (Act II has Høstfesten, Act IV has Forsida) |
| Source credibility | Act IV q1 Kildelupen (+ glimpse Faktasjekk) | Covered well |
| Opinion vs fact | Act IV q2 | Covered well |
| **Your own** digital traces | Act IV q3 uses the in-game location log — a clever stand-in, but there is no step where pupils think about their *real* traces | Partly |
| **Getting traces deleted** | Only the optional glimpse «Retten til å bli glemt» (Datatilsynet, Slettmeg.no); q3's question says traces are «hard to remove» | **Partly — optional only**, although it is a plan goal |
| Privacy, own and others' | Act IV q4 (Petter's photo, Even and the age limit) | Covered well |
| (Not in the plans) Ytringsfrihet | Act IV q2 | Extra. Not named in SAF01-05; LK20 has it in KRLE after 7th grade (RLE01-04) — keep |

**Order:** the plans run Act I (wk 36–37) → Act II (38–44) → Act III (45–48) → Act IV (49–51), exactly the
game's order. The only difference is inside Act II: the plan introduces *kjønnsroller* right after roles
(wk 38–39), while the game puts norms first (q2) and gender roles third (q3). Not worth changing:
the whole act is done before the week 43 test either way, and q3 builds on the norms from q2.
Act II gets the most school time (about six weeks), which fits it having the most quests (8).

## 3. Recommendations

### Must (small, closes a stated plan goal)

1. **Examples of different societies** — Act II q7 (`content/akt2/q7_verdier.js`, `js/quests/akt2/q7_verdier.js`).
   After `q_samfunn`, add a short sort (reuse the sorter): «Hvilket samfunn er dette?» with items for
   *small vs big* (familien, klassen, Nyvik, Noreg, verda) or *then vs now* (jeger- og sankersamfunn = the
   camp in Act I, bondesamfunn = Nyvik now, moderne bysamfunn = Act IV). One line from Sigrid tying it to
   the story: «Flokken vart ei bygd. Ein dag blir bygda kanskje ein by.» Keeps the 2–3-question limit if it
   replaces nothing and the vote stays the only other interaction in that step.
2. **Deleting traces in the main path** — Act IV q3 (`content/akt4/q3_spor.js`). Change `q_spor`'s
   explanation or add one question: «Sander vil slette profilen. Kva kan du gjere om noko om deg ligg ute?»
   (ask the one who posted it, report to the platform, Slettmeg.no, Datatilsynet / the right to be forgotten).
   The glimpse stays as the optional deep dive. Today the only main-path message is «hard to remove».
3. **Revision before the tests** — the plans have tests after Act II and after Act III, and pupils revise with
   an «øveark». Add a **«Øv til prøven»** mode: from the act card or the ☰ menu, replay the act's `ask` and `sort`
   questions (already in `content/aktN/q*.js`) in random order, without walking, and show the codex
   definitions for wrong answers. Loaded on demand like the other mini-games. This also gives Act III the
   revision step it lacks, without a new quest. (Alternative: a small «Tingfest» revision quest at the end of
   Act III, but the mode is cheaper and works for every act.)

### Nice

4. **«Roles you have»** — Act II q1. After the expectation sort, a pick like Act I's memory choice:
   «Kva roller har du sjølv?» (elev, venn, søsken, barnebarn, lagkamerat, nabo, kunde, nettbruker …), choose
   any. Stored in the summary, reused as a reminder in q5 (rollekonflikt from own life). No right answer, so it
   does not count against the question limit in spirit.
5. **Own digital traces** — Act IV q3, after the settings step: one optional free-text box
   «Kva digitale spor har du sjølv lagt igjen i dag?» (min ~20 characters). Stays local, like the other texts.
6. **Make the «how» of maktfordeling explicit** — Act III q4. Sigrid's closing line could give one concrete
   check per power in Norway: the Storting can force the government to resign (links to q5's
   parliamentarism), the courts can set aside a law that breaks the Grunnlov, the government proposes laws
   and the budget. One `explain` line; no new question.
7. **Teacher hints per act** — show the matching period («passer til uke 45–48: Hvordan styres Norge?») in
   the act description or the README. This belongs to the start-page work (task 3), so only noted here.

### Skip

- Reordering Act II to put gender roles second: little gain, breaks q3's link to norms.
- More country examples in Act III: already covered by the four-group sort.
- Removing ytringsfrihet from Act IV because it is not in the plan: it is not named in the samfunnsfag aims (SAF01-05), but LK20 has it in KRLE after 7th grade, and it fits the story.

## 4. What the plans do not tell us

- **The spring term** (weeks 2–25) for 8th grade is missing, so we don't know whether the year continues with
  new themes (likely history or geography blocks) that would need Acts V+ or a different world.
- **Level 9** is missing entirely.
- The **homework, PowerPoints and øveark** are on the school's Teams and not in the plans, so the exact
  concept lists and example types the tests use are unknown. The revision mode should therefore draw only
  on the game's own questions.
- **Test format and assessment criteria** (multiple choice, short answers, essays) are not stated. Høstfesten's
  Krøniken and Act IV's Forsida already practise writing with concepts, which is likely close.
- How much time per week goes to Samfunnsfag, so whether a 30–45 minute act segment fits one lesson.
