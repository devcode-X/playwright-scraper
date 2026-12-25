// Exercise the retry and cleanup paths without contacting the target service.
const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(__dirname + '/scrape.js', 'utf8');

async function test(alwaysFail) {
  let hits = 0, closed = false;
  const page = {
    async goto() {
      if (++hits === 1 || alwaysFail) throw new Error('offline');
      return { ok: () => true };
    },
    async waitForSelector() {},
    async evaluate() { return 2; }
  };
  const browser = { newPage: async () => page, close: async () => { closed = true; } };
  const logs = [], state = {};
  await vm.runInNewContext(source, {
    require: () => ({ chromium: { launch: async () => browser } }),
    console: { log: line => logs.push(line), error() {} },
    process: state, setTimeout: fn => fn()
  });
  assert.equal(closed, true);
  assert.equal(hits, alwaysFail ? 3 : 11);
  if (alwaysFail) assert.equal(state.exitCode, 1);
  else assert.ok(logs.includes('Total sum across all pages: 20'));
}
Promise.all([test(false), test(true)]).then(() => console.log('Retry checks passed'));
