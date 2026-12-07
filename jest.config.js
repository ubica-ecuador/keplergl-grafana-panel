// force timezone to UTC to allow tests to work regardless of local timezone
// generally used by snapshots, but can affect specific tests
process.env.TZ = 'UTC';

const baseConfig = require('./.config/jest.config');
const { grafanaESModules, nodeModulesToTransform } = require('./.config/jest/utils');

// ESM-only packages in kepler.gl's dependency graph that jest must transform.
const keplerESModules = [
  '@mapbox/tiny-sdf',
  '@flowmap.gl',
  'd3-[^/]+',
  'internmap',
  'kdbush',
  'supercluster',
  'preact',
  'maplibregl-mapbox-request-transformer',
  // kepler 3.3.0-alpha.6 adds a date/time picker to the effect time selector.
  'react-date-picker',
  'react-calendar',
  'react-clock',
  'react-time-picker',
  'react-datetime-picker',
  '@wojtekmaj/[^/]+',
  'get-user-locale',
  'make-event-props',
  'react-fit',
  'update-input-width',
  'detect-element-overflow',
  // kepler 3.3.0-alpha.20's Voronoi layer: d3-delaunay (matched above) on these.
  'delaunator',
  'robust-predicates',
];

module.exports = {
  // Jest configuration provided by Grafana scaffolding
  ...baseConfig,
  transformIgnorePatterns: [nodeModulesToTransform([...grafanaESModules, ...keplerESModules])],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    // ESM-only wasm binding pulled in by kepler's @loaders.gl/parquet at import
    // time; jest cannot parse it and no test reads parquet files.
    '^parquet-wasm$': '<rootDir>/tests/mocks/parquet-wasm.js',
    // ESM-only .mjs decoder reached through kepler's @luma.gl/gltf; see the mock.
    '^meshoptimizer(/.*)?$': '<rootDir>/tests/mocks/meshoptimizer.js',
    // ESM-only, imported by kepler's annotations since 3.3.0-alpha.30; see the mock.
    '^maplibre-gl$': '<rootDir>/tests/mocks/maplibre-gl.js',
    // A stylesheet imported as text; see the mock.
    '\\.css\\?raw$': '<rootDir>/tests/mocks/raw-css.js',
  },
};
