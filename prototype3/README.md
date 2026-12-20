# Prototype 3 – Wilds & Characters

A WebGL tech exploration. It's a first-person walk through a more natural-looking world, and you can greet a cast of RPG characters and creatures.
It has no gameplay yet and no curriculum content.

## Run

The page uses ES modules, so it has to be served over HTTP rather than opened as a file:

```bash
cd /home/tommyg/src/github/Jerazol/gametests
python3 -m http.server 8000 --bind 127.0.0.1
# open http://localhost:8000/prototype3/
```

Three.js 0.160 and its addons load from unpkg, so the page needs internet access.

## Controls

| Key | Action |
|-----|--------|
| W A S D / arrows | Move. With the mouse captured, A/D strafe; otherwise they turn |
| Click | Capture the mouse to look around (Esc releases it) |
| Shift / Space | Run / jump |
| E | Say hi to the character you're facing |
| G | Open or close the character gallery (← → browse, E wave, drag to rotate) |

## What's in it

- **`js/world.js`**:
  - Terrain from fBm noise, with a flattened clearing, a lake basin, a sunken dirt path and a mountain rim.
  - Vertex-coloured biomes: grass, dry grass, dirt, sand, mud, rock on slopes, snow at altitude.
  - A physical sky (`Sky`) that's also converted into an environment map, so every material picks up sky lighting.
  - Exponential fog, ACES tone mapping, and soft shadows from a sun that follows the player.
  - Instanced vegetation: about 2,300 pines and birches, rocks, bushes, 70k grass tufts that sway in a vertex shader, and flowers.
  - A water plane with a generated, animated normal map.
  - Camp props: tents, log benches, a cart and a signpost.
  - A campfire with sprite flames and smoke and a flickering point light.
- **`js/characters.js`**: 13 procedural characters built from primitives, on a shared humanoid rig (hips, knees, shoulders, elbows) plus custom rigs for the wolf and the slime.
  - People: knight, mage, ranger, dwarf smith, cleric, merchant, rogue.
  - Creatures: goblin, orc, forest troll, skeleton, wolf, slime.
  - Animations for idle, walking, waving, tail-wagging and hopping.
  - Each character's look, name, description and greeting live in the `ROSTER` entry.
- **`js/gallery.js`**: a turntable "character gallery" stage with studio lighting (`RoomEnvironment`).
- **`js/main.js`**: the player controller (collision, terrain following, jumping, pointer lock), NPC behaviour (wandering, turning towards the player), and interaction with speech bubbles.

All textures are generated on canvases at startup, so there are no asset files.

## Adding a character

Add an entry to `ROSTER` in `js/characters.js` with `id`, `name`, `title`, `desc`, `hi` and a `build()` that returns a rig. Most entries start from `humanoid({...})` and attach gear to `c.head`, `c.torso`, `c.hands[0|1]` or `c.elbows[0|1]`.
Then place it in the world through `PLACEMENT` in `js/main.js`. It shows up in the gallery automatically.
