# Install

## Requirements

**Grafana `>=12.0.10 <12.1 || >=12.1.7 <12.2 || >=12.2.5`.**

Those floors are not arbitrary and they are not conservatism. Grafana only added
`react/jsx-runtime` to its module import map in exactly those patches; below them the plugin does
not fail gracefully, it fails to load at all. If the panel shows a module error on a 12.0.x
install, the patch level is the first thing to check.

There is no backend component and nothing to install on the server beyond the plugin itself.

## Installing the plugin

The plugin is listed in the
[Grafana plugin catalog](https://grafana.com/grafana/plugins/ubica-keplergl-panel/), signed, since
1 December 2026 (version 1.12.1). Install it like any other catalog plugin: from **Administration →
Plugins and data → Plugins** inside Grafana (search for *Kepler*), or from a terminal:

```bash
grafana cli plugins install ubica-keplergl-panel
```

1. After the command line install, restart Grafana.
2. Confirm it loaded under **Administration → Plugins and data → Plugins**, and that **Kepler
   Geospatial Maps** appears in the visualisation picker when you edit a panel.

::: tip Installing without grafana.com
A Grafana that cannot reach grafana.com can install the same signed build by hand. Download the
release archive from
[GitHub Releases](https://github.com/ubica-ecuador/keplergl-grafana-panel/releases), check it against
the `.sha1` beside it, unpack it into Grafana's plugin directory — so that you end up with a
`ubica-keplergl-panel` folder there; the default location is `/var/lib/grafana/plugins` on a package
install, and `data/plugins` relative to the working directory otherwise, whatever your
`paths.plugins` setting says wins — and restart Grafana.

Every release from 1.12.1 on carries the catalog's signature, so no `allow_loading_unsigned_plugins`
entry is needed. Releases before it are unsigned: an install still on one needs

```ini
[plugins]
allow_loading_unsigned_plugins = ubica-keplergl-panel
```

or, better, an upgrade.
:::

### With Docker

```yaml
services:
  grafana:
    image: grafana/grafana:12.0.10
    environment:
      GF_INSTALL_PLUGINS: ubica-keplergl-panel
```

Without access to grafana.com, mount the unpacked release archive instead:

```yaml
services:
  grafana:
    image: grafana/grafana:12.0.10
    volumes:
      - ./ubica-keplergl-panel:/var/lib/grafana/plugins/ubica-keplergl-panel
```

### Grafana Cloud

The plugin is published in the catalog with a community signature, so a Grafana Cloud stack installs
it like any other catalog plugin, from **Administration → Plugins and data → Plugins**.

## Hardened Grafana

With `content_security_policy = true` the map loads and its Web Workers start, but the base map
goes blank: MapLibre fetches styles, sprites, glyphs and tiles over XHR, so every one of them falls
under `connect-src`.

```ini
content_security_policy_template = """… connect-src 'self' grafana.com https://basemaps.cartocdn.com https://*.basemaps.cartocdn.com https://services.arcgisonline.com https://tiles.mapterhorn.com https://tiles.openwaters.io https://tiles.versatiles.org …;"""
```

If your template also sets `worker-src`, it has to allow `'self'`: MapLibre's worker is a file served
with the plugin, under `public/plugins/ubica-keplergl-panel/maplibre/`, not a `blob:` URL.

No code is fetched from a CDN, so `script-src` needs nothing added. The decoders that 3D tiles,
glTF models and Parquet files need — Draco, Basis/KTX2 and parquet-wasm — and the SQLite that
kepler's **Export data** writes a GeoPackage with (sql.js) are files served with the plugin, under
`public/plugins/ubica-keplergl-panel/loaders/`, and loaders.gl parses on the main thread rather than
starting Web Workers from unpkg.com.

Each host serves only what its name suggests:

| Host                        | What it serves                                       |
| --------------------------- | ------------------------------------------------------ |
| `basemaps.cartocdn.com`     | Carto's Dark Matter, Positron and Voyager base maps   |
| `services.arcgisonline.com` | Esri's satellite and topographic imagery              |
| `tiles.mapterhorn.com`      | Elevation tiles behind the two relief styles          |
| `tiles.openwaters.io`       | Open Waters' Seamap: its style, seamarks and depths   |
| `tiles.versatiles.org`      | Seamap's land, sprites and land elevation             |

Leave out the ones whose base maps you never select — or point **Base map** at a `style.json` on
your own network and skip the list entirely. See [Base maps and relief](./map/basemaps-and-relief).

Note that these hosts are for the _base map_. Your own data never leaves Grafana: it arrives
through the data source you already configured, and the panel draws it locally.

### Imagery adds its own hosts

A query that draws [imagery](./data/rasters) points the browser at somewhere new, so it needs an
entry of its own. Which host depends on the path:

| What you draw               | Host that needs the `connect-src` entry                             |
| --------------------------- | ------------------------------------------------------------------- |
| A COG, through a tile server | the **tile server** — it reads the file, so the bucket is never contacted by the browser |
| A `.pmtiles` archive        | wherever the archive is served from                                 |
| A [WMS](./data/wms)         | the service itself                                                  |

::: warning `connect-src`, never `img-src`
Tiles and WMS pictures are fetched and parsed as data rather than pointed at by an `<img>`, so the
directive that looks right is the wrong one. The symptom is a map that draws nothing, silently, with
no CSP message about images.
:::

Imagery is also the one case where the paragraph above wants qualifying. Your rows still never leave
Grafana — but the **address** of a raster does reach whichever tile server you configure. None is
configured by default: a query that needs one draws nothing, and says so, until you set it. See
[Rasters](./data/rasters#something-has-to-read-the-file).

## Esri's terms of use

The satellite and topographic imagery come from Esri's public `services.arcgisonline.com`
endpoint, whose terms ask for an ArcGIS account for production use. An install that needs a
cleaner footing should point **Base map** at its own `style.json`.

## Next

[Quickstart →](./quickstart)
