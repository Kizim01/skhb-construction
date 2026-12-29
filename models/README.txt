# 3D models

`heath-car.glb` and `quarry.glb` are shown on `design-technology.html` by our own viewer, `assets/model-viewer.js`.

- **Models**: made from the original photogrammetry meshes, reduced to about 150,000 and 250,000 triangles with
  `gltf-transform simplify`, a 4096 px WebP texture (`gltf-transform webp`) and `gltf-transform meshopt`.
- **Viewer**: the source is `src/model-viewer.js`. After changing it, rebuild with three 0.187.0:
  `npm i three@0.187.0 esbuild && npx esbuild models/src/model-viewer.js --bundle --minify --format=esm --target=es2020 --legal-comments=inline --outfile=assets/model-viewer.js`
- **Add a model**: put the `.glb` here and give an "Explore in 3D" button `data-model="models/name.glb"`, a `data-title`,
  and optionally `data-view="turn,tilt,distance"` for the opening angle (radians, then 1 = whole model in view).

`heath-pond.glb` is shown on `heath-ponds.html` by the same viewer (about 255,000 triangles, plus flat shapes for the water).
