# Prototype 2 – «Hvem er jeg?»

A first-person 3D game (Three.js, building on prototype1) for samfunnsfag in ungdomsskolen.
It covers the goals in `Goal_period_1`. To play, open `index.html` in a browser. It needs internet access, because Three.js loads from unpkg.

## Story and learning goals

| Act | What happens | Period goal | LK20 link (after 10. trinn) |
|----|----|----|----|
| 1 | You wake up with no memory. **Ragnhild** by the lake explains *identitet*: the word comes from Latin *idem*, and there is personal and social identity. Then 4 quiz questions. | Forklare begrepet «identitet» | KM: «identitet, sjølvbilete … i ulike fellesskap» |
| 2 | Collect 9 glowing memory pieces in the village: family, friends, language, culture, interests, religion/worldview, home place, experiences, digital communities. Then a quiz, and the student picks their own 3 most important building blocks. | Eksempler på hva som bygger identitet | KM: «likskapar og ulikskapar i identitetar, levesett og kulturuttrykk» |
| 3 | A storm is coming. The log is too heavy for one person, so you have to recruit Mira, Amir and Siri. Each one asks a question (arbeidsdeling, flokkdyr, utenforskap). Together you build a shelter, then a closing quiz and a written reflection. | Mennesker som flokkdyr, hvorfor vi bor i samfunn | Kjerneelement *Identitetsutvikling og fellesskap*, theme *Folkehelse og livsmestring* |

The end screen sums up points, the student's chosen building blocks and their written reflection. The student can copy or print it to hand in.

## Editing the content

All text, questions and memory pieces are in **`content.js`**. A teacher can change questions there without touching the engine. The format is described at the top of the file.

## Controls

W A S D / arrow keys to walk, Shift to run, drag with the mouse to look around, E to talk.
In dialogs: 1–4 to choose an answer, Enter to continue.

Points: 10 for a correct answer on the first try, 4 after a retry, 5 per memory piece.
