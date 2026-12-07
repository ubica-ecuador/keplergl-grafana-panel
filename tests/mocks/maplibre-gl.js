// maplibre-gl 6 ships only an ESM build (its "exports" name "import" alone), which jest's
// CommonJS require cannot load. kepler.gl 3.3.0-alpha.30's annotations import its LngLat when
// @kepler.gl/components loads (annotation-terrain, to read the relief under an elevation
// callout); no jest test draws a map, so a LngLat is enough. A test that needs more of MapLibre
// mocks it itself (src/panel/maplibreWorker.test.ts).
class LngLat {
  constructor(lng, lat) {
    this.lng = lng;
    this.lat = lat;
  }
}

module.exports = { LngLat };
