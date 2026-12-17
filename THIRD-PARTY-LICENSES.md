# Third-party licences

`ubica-keplergl-panel` is licensed under Apache-2.0 (see `LICENSE`). The published archive bundles
compiled third-party code and vendored assets. Their notices follow.

## Bundled libraries

| Library                                                                                                                                                                                                                                          | Version         | Licence              | Copyright                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| kepler.gl and its `@kepler.gl/*` packages                                                                                                                                                                                                        | 3.3.0-alpha.39  | MIT                  | Copyright contributors to the kepler.gl project                                                                     |
| @grafana/assistant                                                                                                                                                                                                                               | 0.1.34          | Apache-2.0           | Copyright Grafana Labs                                                                                              |
| @deck.gl/core, /layers, /geo-layers and the rest                                                                                                                                                                                                 | 9.3.11          | MIT                  | Copyright Vis.gl contributors.                                                                                      |
| @luma.gl/core and the rest                                                                                                                                                                                                                       | 9.3.6           | MIT                  | Copyright (c) 2020 vis.gl contributors                                                                              |
| @deck.gl-community/editable-layers                                                                                                                                                                                                               | 9.3.8           | MIT                  | Copyright (c) 2020 vis.gl a Series of LF Projects, LLC                                                              |
| @flowmap.gl/data, @flowmap.gl/layers                                                                                                                                                                                                             | 9.4.0           | Apache-2.0           | See the package's own LICENSE                                                                                       |
| @hubble.gl/react, @hubble.gl/core                                                                                                                                                                                                                | 2.0.0-alpha.4   | MIT                  | Copyright (c) 2021 Uber Technologies, Inc.; Copyright Vis.gl contributors.                                          |
| mediabunny (kepler.gl 3.3.0-alpha.25's WebM video export; unmodified, its source at https://github.com/Vanilagy/mediabunny)                                                                                                                      | 1.66.1          | MPL-2.0              | Copyright Vanilagy; the files keep their own MPL-2.0 headers                                                        |
| styled-components                                                                                                                                                                                                                                | 6.4.3           | MIT                  | Copyright (c) 2016-present Glen Maddern and Maximilian Stoiber                                                      |
| @loaders.gl/core and the rest (30+ sub-packages)                                                                                                                                                                                                 | 4.4.1 – 4.5.2   | MIT                  | Copyright (c) vis.gl contributors                                                                                   |
| FlatGeobuf (the copy vendored inside `@loaders.gl/flatgeobuf`)                                                                                                                                                                                   | 3.27.2          | BSD-2-Clause AND ISC | Copyright (c) 2018, Björn Harrtell                                                                                  |
| proj4 (the copy nested under `@math.gl/proj4`)                                                                                                                                                                                                   | 2.6.2           | MIT                  | Copyright (c) 2014, Mike Adair, Richard Greenwood, Didier Richard, Stephen Irons, Olivier Terral and Calvin Metcalf |
| thrift (the Apache Thrift Node.js library, under `@loaders.gl/parquet`)                                                                                                                                                                          | 0.23.0          | Apache-2.0           | Copyright (C) 2006 - 2019, The Apache Software Foundation                                                           |
| draco3d (Google's Draco decoder: its JavaScript compiled into the bundle, `loaders/draco_decoder.wasm` shipped beside it)                                                                                                                        | 1.5.7           | Apache-2.0           | The Draco Authors, Google; the package ships no LICENSE file, its package.json declares Apache-2.0                  |
| Basis Universal transcoder and encoder (`loaders/basis_{transcoder,encoder}.{js,wasm}`, as `@loaders.gl/textures` 4.4.5 publishes them)                                                                                                          | 1.15            | Apache-2.0           | Binomial LLC, per the README beside the files in `@loaders.gl/textures/dist/libs/`                                  |
| sql.js (SQLite compiled to WebAssembly, for kepler's GeoPackage export: its JavaScript compiled into the bundle, `loaders/sql-wasm.wasm` shipped beside it)                                                                                      | 1.13.0          | MIT                  | Copyright (c) 2017 sql.js authors; the SQLite inside it is in the public domain                                     |
| @math.gl/core, /web-mercator, /culling and the rest                                                                                                                                                                                              | 4.1.0           | MIT                  | Copyright (c) 2017 Uber Technologies, Inc.                                                                          |
| @probe.gl/log, /env, /stats                                                                                                                                                                                                                      | 4.1.2           | MIT                  | Copyright Vis.gl contributors.                                                                                      |
| mjolnir.js                                                                                                                                                                                                                                       | 3.1.1           | MIT                  | Copyright (c) 2017 Uber Technologies, Inc.                                                                          |
| react-map-gl                                                                                                                                                                                                                                     | 8.1.3           | MIT                  | Copyright Vis.gl contributors.                                                                                      |
| @vis.gl/react-maplibre                                                                                                                                                                                                                           | 8.1.3           | MIT                  | Copyright Vis.gl contributors.                                                                                      |
| maplibre-gl                                                                                                                                                                                                                                      | 6.11.1          | BSD-3-Clause         | Copyright (c) 2023, MapLibre contributors                                                                           |
| mapbox-gl (the 1.13.1 copy nested under `@kepler.gl/utils`)                                                                                                                                                                                      | 1.13.1          | BSD-3-Clause         | Copyright (c) 2020, Mapbox                                                                                          |
| lodash, lodash-es                                                                                                                                                                                                                                | 4.17.21, 4.18.1 | MIT                  | Copyright OpenJS Foundation and other contributors \<https://openjsf.org/\>                                         |
| d3-array, d3-axis, d3-brush, d3-color, d3-dispatch, d3-drag, d3-dsv, d3-format, d3-geo, d3-interpolate, d3-path, d3-scale, d3-scale-chromatic, d3-selection, d3-shape, d3-time, d3-time-format, d3-timer, d3-transition (19 packages)            | 3.0.0 – 4.1.0   | ISC                  | Copyright 2010–20XX Mike Bostock (end year varies by package/release, holder and licence text identical)            |
| d3-ease                                                                                                                                                                                                                                          | 3.0.1           | BSD-3-Clause         | Copyright 2010-2021 Mike Bostock; Copyright 2001 Robert Penner                                                      |
| d3-array, d3-axis, d3-dsv, d3-format, d3-geo, d3-interpolate, d3-path, d3-scale, d3-scale-chromatic, d3-selection, d3-shape, d3-time, d3-time-format — the older majors nested under `@kepler.gl/*`, `@hubble.gl/react` and others (13 packages) | 1.0.9 – 3.3.0   | BSD-3-Clause         | Copyright 2010–20XX Mike Bostock (end year varies; d3-selection 2.0.0 says "Michael Bostock")                       |
| internmap                                                                                                                                                                                                                                        | 1.0.1, 2.0.3    | ISC                  | Copyright 2021 Mike Bostock                                                                                         |
| d3-delaunay                                                                                                                                                                                                                                      | 6.0.4           | ISC                  | Copyright 2018-2021 Observable, Inc.; Copyright 2021 Mapbox                                                         |
| delaunator                                                                                                                                                                                                                                       | 5.1.0           | ISC                  | Copyright (c) 2026, Mapbox                                                                                          |
| robust-predicates                                                                                                                                                                                                                                | 3.0.3           | Unlicense            | Public domain (Vladimir Agafonkin)                                                                                  |
| @noble/hashes                                                                                                                                                                                                                                    | 1.4.0           | MIT                  | Copyright (c) 2022 Paul Miller (https://paulmillr.com)                                                              |

`lodash` is the single heaviest package in the bundle by sourcemap reference count (1051, ahead of
`@kepler.gl/components` at 421); `lodash-es`'s `LICENSE` is byte-identical to `lodash`'s, confirmed by
`diff`, so both ship under one row. The nineteen ISC `d3-*` packages above share one licence text
verbatim (confirmed by diffing each against `d3-array/LICENSE` with the copyright line stripped) —
except that `d3-geo`'s `LICENSE` additionally embeds a separate MIT-style notice for a bundled
GeographicLib excerpt ("Copyright 2008-2012 Charles Karney"), and `d3-scale-chromatic`'s additionally
embeds an Apache-style notice for its ColorBrewer color data ("Copyright 2002 Cynthia Brewer, Mark
Harrower, and The Pennsylvania State University") — the same colorbrewer text `chroma-js`'s own copy
carries and that is already reproduced in `LICENSE.txt`'s chroma.js banner, but attached here to a
different, separately-licensed package's own file, so it is named rather than assumed covered. Neither
embeds a standalone `NOTICE` file, so they are called out here rather than in the Apache NOTICE
section below. `d3-ease` is not part of the ISC family at all: its own `LICENSE` is BSD-3-Clause with
a second copyright holder (Robert Penner, for the original easing equations), confirmed by reading it
in full, not by its filename resembling its siblings'.

Every line above was read from that package's own `LICENSE` file in `node_modules` on 2026-08-31, and
re-read on 2026-09-11 for every row whose version moved with the kepler.gl 3.3.0-alpha.11 bump — each
copyright line came back unchanged. The kepler.gl 3.3.0-alpha.12 bump on 2026-09-17 moved no row but
kepler's own, whose notice was re-read then, the new Flow Field layer's compiled header included. The
3.3.0-alpha.13 bump on 2026-09-21 moved kepler's row and the top of the loaders.gl range, and brought in
three rows with kepler's new Shapefile, Excel and FlatGeobuf loaders, each read from its own file:
`xlsx`; `proj4`, pulled in by `@math.gl/proj4`; and FlatGeobuf, which `@loaders.gl/flatgeobuf` does not
depend on but carries compiled inside its own `dist/flatgeobuf/3.27.2/` — so the MIT `LICENSE` of the
loaders.gl package around it is not its licence, and the row takes the SPDX header of those files. On
2026-09-23 the `xlsx` row went again, because kepler's Excel loader is now replaced by a stub
(`stubs/loaders-gl-excel`) and SheetJS is no longer bundled; `maplibre-gl` moved to 6.11.1 and
`@vis.gl/react-maplibre` to 8.1.3, both notices re-read and unchanged; and `thrift`, bundled all along
through loaders.gl's Parquet reader but missing from the table, got a row of its own. The
3.3.0-alpha.15 bump on 2026-09-28 moved kepler's row, and its new `@kepler.gl/charts` package brought
one more copy each of `d3-array` 2.12.1 and `d3-time` 2.1.1. Following them up showed that the older
d3 majors — which are **BSD-3-Clause**, not ISC like their 3.x successors — had been in the bundle all
along, nested under `@kepler.gl/*`, `@hubble.gl/react` and a few others, and missing from the table,
with `internmap` beside them. Each of the thirteen was read from its own file: ten share one
BSD-3-Clause text verbatim with the copyright line stripped, the one `d3-ease` has; `d3-selection`
2.0.0 words it differently ("Copyright (c) 2010-2018, Michael Bostock", and names him in the
endorsement clause) but grants the same; and `d3-geo` 2.0.2 and `d3-scale-chromatic` 2.0.0 carry the
same Karney and Brewer notices as their 3.x siblings described above. The
`@kepler.gl/*` packages published to npm do not ship a `LICENSE` file individually; their notice is
confirmed instead by the `// SPDX-License-Identifier: MIT` / `// Copyright contributors to the
kepler.gl project` header carried in their own compiled output, and by `node_modules/kepler.gl/LICENSE`
for the project as a whole. Re-read them if the versions have moved — several of these differ from
what one would guess (kepler and deck.gl both attribute to contributors rather than to a company, and
within the loaders.gl/math.gl/probe.gl family the copyright line is not even uniform: math.gl and
mjolnir.js still say "Uber Technologies, Inc.", loaders.gl says "vis.gl contributors" in lower case,
and probe.gl / react-map-gl / @vis.gl/react-maplibre say "Vis.gl contributors" with a capital V — each
was read from its own file rather than assumed from its neighbours). On 2026-09-29, `@grafana/assistant` was added; its copyright and licence were read from the package.json `author` and `license` fields. The
3.3.0-alpha.17 bump on 2026-10-19 moved kepler's row, and its new Export data formats brought in
`sql.js`, for GeoPackage, which kepler loads from cdn.jsdelivr.net and the plugin bundles instead
(`src/panel/exportSqlJs.ts`); its row was read from its own `LICENSE`. The rest of what the bump
added — six more `@turf/*` packages and `geojson-equality-ts`, all MIT, for kepler's dataset
operations — joins the turf family already bundled below the table's line. The 3.3.0-alpha.19 bump
on 2026-11-04 moved kepler's row again; its experimental Zarr layer brought in `zarrita`,
`@zarrita/storage`, `numcodecs`, `reference-spec-reader`, `unzipit` and the
`@developmentseed/*` raster packages (deck.gl-raster, deck.gl-zarr, geozarr, affine, morecantile,
proj, raster-reproject), all MIT, read from their package.json `license` fields. The plugin keeps
that layer on (Add Data → Tileset → Zarr), so they are bundled. The 3.3.0-alpha.20 bump on
2026-11-08 moved kepler's row again; its Voronoi layer brought in `d3-delaunay`, which has a row of
its own (ISC like the d3 family, but its `LICENSE` adds Mapbox to the copyright), and through it
`delaunator` (ISC) and `robust-predicates` (Unlicense), each read from its own `LICENSE`. The
3.3.0-alpha.36 bump on 2026-12-07 moved kepler's row; its remote-file loader brought in
`@noble/hashes` (MIT), read from its own `LICENSE`. kepler's Excel loader now carries a SheetJS of its
own; the plugin replaces it with `stubs/kepler-excel-loader.js` (see `webpack.config.ts`), so SheetJS
is still not bundled. The 3.3.0-alpha.39 bump on 2026-12-17 moved kepler's row and brought in no
new package.

`mapbox-gl` is the only package name in this table with two unrelated copies historically in the
dependency tree: a top-level copy (3.35.0 as of the kepler.gl 3.3.0-alpha.21 bump) under Mapbox's
proprietary Terms of Service, and this 1.13.1 BSD-3-Clause copy nested under `@kepler.gl/utils`. The
top-level copy is excluded from the build (see
`webpack.config.ts`); only the 1.13.1 copy above ships, in `dist/32.js`.

The full text of the MIT and Apache-2.0 licences is in `LICENSE.txt` alongside this file, along with
whatever smaller packages' notices survived terser's banner extraction — but that extraction is a
coincidence of authoring style (only packages that wrote their notice as a `/*!` or `@license`
comment show up there), not a completeness guarantee, and it does not cover everything absent from
the table above. A row above was earned by one of three things: real weight in the compiled bundle
(measured as source-file count in `dist/*.js.map` — the threshold that pulled in `lodash`, `d3-*`,
and the loaders.gl/math.gl/probe.gl/mjolnir.js/react-map-gl family even though most of their
copyright lines are unsurprising), an Apache-2.0 `NOTICE`-file obligation (the next section), or a
copyright line a reader would not have guessed from the package name alone. Beneath that line is a
long tail of smaller, single-author or single-foundation MIT/BSD/ISC utility and UI packages that are
genuinely bundled but not individually named here or in `LICENSE.txt` — `@babel/runtime`,
`@popperjs/core`, `react-color`, `react-virtualized`, the date/time-picker family, and dozens more.
That is a recorded scope decision, not an oversight: this document exists to carry the notices for
the code that dominates the bundle, not to reproduce `package-lock.json` in prose.

## Apache NOTICE files

Apache-2.0 §4(d) requires an included `NOTICE` file's content to be reproduced in derivative
distributions. Of the Apache-2.0-licensed packages that ship in this bundle, two carry a `NOTICE`
file; the rest do not (checked directly in `node_modules/<pkg>/`, package by package, on 2026-08-31):

**apache-arrow** (21.2.0), `node_modules/apache-arrow/NOTICE.txt`:

```
Apache Arrow JavaScript
Copyright 2017-2025 The Apache Software Foundation

This product includes software developed at
The Apache Software Foundation (http://www.apache.org/).
```

**h3-js** (4.5.0), `node_modules/h3-js/NOTICE`:

```
Copyright 2017-2021 Uber Technologies, Inc.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```

`@flowmap.gl/data`, `@flowmap.gl/layers`, `long`, `a5-js`, `@grafana/assistant`, `thrift`, `draco3d` and the Basis Universal
libraries are also Apache-2.0 and bundled, but none of the eight ships a `NOTICE` file (`thrift` checked on 2026-09-23, when its row was added; `draco3d` and
Basis on 2026-10-16, when theirs were) (`long`'s own `@license` banner is carried verbatim in `LICENSE.txt`
regardless). `chroma-js` is dual BSD-3-Clause/Apache-2.0 for the small portion of it derived from
colorbrewer2.org; that portion's Apache notice is already reproduced verbatim inside `LICENSE.txt`'s
chroma.js banner, so it is not repeated here. `parquet-wasm` and `s2-geometry` are each licensed
"MIT OR Apache-2.0" / "MIT or Apache-2 or ISC" — used here under the MIT branch, so the Apache
NOTICE obligation does not attach.

## Vendored assets

These are copied from the kepler.gl repository (MIT, Copyright contributors to the kepler.gl project)
and served from the plugin's own asset path so that no install has to call an external CDN:

- `icons/svg-icons.json` — kepler.gl's icon library.
- `images/effects/*.png` — 18 post-processing effect preview thumbnails.
- `raster/colormaps/*.png` — 71 colour ramps for `RasterTileLayer`. These originate from
  matplotlib (Copyright (c) 2012-2024 Matplotlib Development Team, matplotlib licence, a
  BSD-style licence) by way of kepler.gl.

These are extracted from the icon libraries' own files and compiled into the bundle rather than
served as files. The symbol and markers layers offer them as shapes:

- `src/icons/maki-paths.json` — the SVG path of each of the 215 icons of Maki, `@mapbox/maki`
  8.2.0 (CC0-1.0, Mapbox). Written by `scripts/vendor-maki.mjs`; nothing else of the package is
  shipped. CC0 asks for no attribution — the entry is here so the origin of the shapes is on
  record.
- `src/icons/temaki-paths.json` — the SVG paths of 556 of the 557 icons of Temaki,
  `@rapideditor/temaki` 5.13.0 (CC0-1.0, the Temaki contributors), offered as `temaki:<name>`.
  Written by `scripts/vendor-temaki.mjs`; nothing else of the package is shipped. One icon,
  `crossing_markings-zebra_bicolour`, is left out because its stripes' translucency has no
  equivalent in this plugin's flat-fill glyph model.
- `src/icons/ocha-paths.json` — 272 of the OCHA Humanitarian Icons v2 (CC0-1.0, United Nations
  Office for the Coordination of Humanitarian Affairs), from
  https://github.com/UN-OCHA/humanitarian-icons at commit `f7613d5`, offered as `ocha:<name>`.
  Written by `scripts/vendor-ocha.mjs`, which turns each icon's circles, rectangles and polygons
  into paths and rounds them to two decimals; the icons meant for office documents rather than maps
  are left out. OCHA asks to be credited where feasible, and this entry is that credit. As OCHA's
  own notice says, the icons do not imply endorsement by the United Nations.

`src/icons/symbol-categories.json`, which sorts all of them into the picker's categories, is this
project's own.

## Sample data

Sample datasets under `testdata/` are for the development benches and are not part of the published
archive.
