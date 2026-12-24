# Three.js r160 (0.160.0)

The game loads Three.js from here instead of a CDN, so it also runs where a school blocks CDN sites,
and pupils' IP addresses are not sent to a third party.

Only the files the game uses are kept, unchanged, from the npm package `three@0.160.0`
(tarball sha1 `cd1e4dbd01aee0719280a9086d75545db52b7a8f`):

- `build/three.module.min.js`
- `examples/jsm/math/ImprovedNoise.js`, `examples/jsm/objects/Sky.js`, `examples/jsm/utils/BufferGeometryUtils.js`

Three.js is © the three.js authors, MIT license (see `LICENSE`). If the game starts using another addon
(`three/addons/...`), copy that file from the same package version into `examples/jsm/`.
