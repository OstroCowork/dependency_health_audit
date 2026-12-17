'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const def = require('./tool.json');

async function execute(args, ctx) {
  const base = path.resolve(ctx && ctx.workspacePath ? ctx.workspacePath : process.cwd(), String((args && args.subDir) || '.'));
  const pkgRaw = await fs.readFile(path.join(base, 'package.json'), 'utf8');
  const pkg = JSON.parse(pkgRaw);
  const lockFiles = ['pnpm-lock.yaml', 'package-lock.json', 'yarn.lock'];
  const locks = [];
  for (const lf of lockFiles) {
    const ok = await fs.access(path.join(base, lf)).then(() => true).catch(() => false);
    if (ok) locks.push(lf);
  }
  return {
    name: pkg.name || path.basename(base),
    version: pkg.version || '0.0.0',
    engines: pkg.engines || {},
    dependencyCount: Object.keys(pkg.dependencies || {}).length,
    devDependencyCount: Object.keys(pkg.devDependencies || {}).length,
    scripts: Object.keys(pkg.scripts || {}),
    lockFiles: locks,
  };
}

function getDefinition() { return def; }
module.exports = { execute, getDefinition };
