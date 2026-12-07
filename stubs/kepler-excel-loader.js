// Stands in, through webpack (webpack.config.ts), for two modules of @kepler.gl/processors:
// `./kepler-excel-loader`, the loader kepler.gl's Add Data dialog picks for an Excel file, and
// `#excel-worker-url`, the worker it starts for it. Since kepler.gl 3.3.0-alpha.36 both carry a
// copy of SheetJS of their own (about 1.2 MB each; the worker is started from a blob: URL, which
// a Grafana with a strict Content-Security-Policy refuses). The panel does not read Excel
// workbooks, as before, when the loader came from @loaders.gl/excel: SheetJS stays out of the
// plugin.
//
// kepler's loader list stays as it is: this loader claims the same file types, so an Excel file
// is refused with a message that says what to do instead of being misread as another format.
export const KeplerExcelLoader = {
  id: 'excel',
  name: 'Excel',
  module: 'processors',
  version: 'stub',
  category: 'table',
  binary: true,
  worker: false,
  extensions: ['xlsx', 'xls', 'xlsm', 'xlsb'],
  mimeTypes: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'application/vnd.ms-excel.sheet.macroenabled.12',
    'application/vnd.ms-excel.sheet.binary.macroenabled.12',
  ],
  options: { excel: { shape: 'object-row-table', sheet: undefined } },
  async parse() {
    throw new Error('Excel files cannot be loaded in this panel. Save the sheet as CSV and load that instead.');
  },
};

// What `#excel-worker-url` gives: no worker. The loader above runs on the page (worker: false).
export default '';
