const path = require('node:path');

process.env.NEXT_TEST_WASM_DIR = path.dirname(
  require.resolve('@next/swc-wasm-nodejs')
);

require('next/dist/bin/next');
