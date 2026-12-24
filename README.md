# Nyvik

Browser games that gamify ungdomsskole subjects for Norwegian schools (LK20): **samfunnsfag** (SAF01-05) and **naturfag** (NAT01-05), with KRLE and norsk planned.

- **`game/`**: the game, «Nyvik – et samfunn blir til», for samfunnsfag and naturfag, 8th and 10th grade. Start here. See `game/README.md`.
- `prototype1/` – `prototype4/`: the earlier prototypes the game grew out of.
- `prototype5/`: a walkaround in five graphics styles (refined, anime, realistic, watercolour, low poly) for choosing the game's look. See `prototype5/README.md`.
- `docs/`: the plans for 8th and 10th grade, the facts pages for teachers and the fact-check workflow (`docs/faktasjekk.md`).

To run the game: in this folder, run `python3 -m http.server 8000 --bind 127.0.0.1`, then open <http://127.0.0.1:8000/game/>.

## License

Everything in this repository (code, text and pictures) is licensed under
[Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/); see `LICENSE`.
You may share and adapt it, also commercially, as long as you credit «Nyvik» (link to this repository) and share
your changes under the same license. Three.js, which the game loads from a CDN, has its own MIT license.
