# Nyvik

Browser games that gamify **Samfunnsfag** for Norwegian ungdomsskole (LK20, SAF01-05).

- **`game/`**: the game, «Nyvik – et samfunn blir til», with Acts I–IV. Start here. See `game/README.md`.
- `prototype1/` – `prototype4/`: the earlier prototypes the game grew out of.
- `prototype5/`: a walkaround in five graphics styles (refined, anime, realistic, watercolour, low poly) for choosing the game's look. See `prototype5/README.md`.
- `docs/`: the plans for 8th and 10th grade, the facts pages for teachers and the fact-check workflow (`docs/faktasjekk.md`).

To run the game: in this folder, run `python3 -m http.server 8000 --bind 127.0.0.1`, then open <http://127.0.0.1:8000/game/>.
