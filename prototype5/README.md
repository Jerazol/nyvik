# Prototype 5 – grafikkstiler

A small walkaround, not the game: the farm village by the fjord from Act II, with five villagers, drawn in five
graphics styles. It is meant for choosing the look of the game going forward.

| Key | Style | What it is |
|---|---|---|
| **1** | Forfinet | The game's current look with more detail: laftede log walls with corner overhangs, real windows, turf roofs with tufts, faces with eyes, brows, mouth and blinking, hands with a thumb, braids, a physical sky, grass and waves with shore foam. |
| **2** | Anime | Semi-realistic anime: cel shading, outlines, a rim light on people, big painted eyes, hair made of locks, blush, saturated colours, a painted sky with clouds, foam in bands. Bloom on «Høy». |
| **3** | Realistisk | Leans towards realistic humans: 7.5-heads proportions, sculpted faces (eye sockets, nose, cheekbones, lips) with painted shading, eyeballs with iris and blinking lids, a hairline, hands with fingers, PBR materials with bump maps, card trees with needles and leaves. Ambient occlusion (GTAO) on «Høy». |
| **4** | Akvarell | A storybook in watercolour: the scene is drawn softly and then painted by a full-screen filter (colour patches, pigment at the edges, ink lines, paper grain). |
| **5** | Lavpoly pastell | Flat faces, pastel colours, no textures and no grass. The cheapest style, for weak school laptops. |

The village, the terrain, the people's looks and the animation are shared; each style only decides materials,
how detailed the geometry is, trees, water, sky, light, post-processing and the heads.

## Running it

From the repository root:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/prototype5/>. `?stil=anime` opens a style directly, `&kvalitet=lav|hoy` sets the
graphics level (it is also a button in the lower right; the first visit guesses from the hardware).

Controls: **WASD** to walk, **Shift** to run, click and use the mouse to look around (or the arrow keys), the
**wheel** to zoom, **Space** to jump. **E** talks to the nearest person, **C** is the portrait camera (a close-up of
one face; press again for the next person, **Esc** to leave), **V** switches to first person, **H** hides the HUD.
On a touch screen: the left half is a stick, the right half turns the camera, and there are buttons.

The frame rate and draw calls are shown in the lower right.

## Files

- `js/main.js` – start, style switcher, controls, camera, people's behaviour.
- `js/terrain.js`, `js/world.js`, `js/trees.js`, `js/water.js` – the place, built once for every style.
- `js/rig.js`, `js/body.js`, `js/heads.js`, `js/cast.js` – people: skeleton and animation, body kit
  (proportions, limbs, hands, feet, clothes), the refined game head, the looks.
- `js/stiler/<style>.js` – one module per style, loaded on demand; `js/stiler/felles.js` has shared textures,
  sky/sun and outlines.

Only the chosen style's module, and the add-ons it needs (Sky, bloom, GTAO), are loaded.
