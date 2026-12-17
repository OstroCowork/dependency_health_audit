# Package Dependency & Script Auditor (`dependency_health_audit`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![Version](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type](https://img.shields.io/badge/Type-tools-7c3aed.svg)](https://marketplace.ostrojs.com/tools/dependency_health_audit)
[![Category](https://img.shields.io/badge/Category-diagnostics-f59e0b.svg)](https://marketplace.ostrojs.com/tools/dependency_health_audit)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-0ea5e9.svg)](https://marketplace.ostrojs.com/tools/dependency_health_audit)
[![Team](https://img.shields.io/badge/Team-%40OstroCowork%2Ftools-1f2937.svg)](https://github.com/OstroCowork/dependency_health_audit)

Audits workspace `package.json` dependencies, `devDependencies`, Node engines, and lockfile presence.

---

## Package Files

| File | Purpose |
| :--- | :--- |
| [`tool.json`](./tool.json) | Canonical tool manifest, JSON parameter schema, permissions, and repository metadata |
| [`handler.js`](./handler.js) | Node.js `execute(args, ctx)` & `getDefinition()` implementation |
| [`CHANGELOG.md`](./CHANGELOG.md) | Release history (`1.0.0` baseline) |
| [`README.md`](./README.md) | Package overview and documentation |

---

## Tool Runtime Specification

- **Extension Type:** `tools` (`diagnostics`)
- **Publisher Tier:** `official_optional` · **Audience:** `agent_callable` · **Removable:** `true`
- **Runner Type:** `script` (`handler.js`)
- **Execution Mode:** `read_only`
- **Permissions:** `fs.workspace`

---

## Parameters Schema

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `subDir` | `string` | No | Optional relative subdirectory containing `package.json` (defaults to `.`). |

---

## Behavior (`handler.js`)

1. Resolves the target directory from `ctx.workspacePath` (or `process.cwd()`) combined with `args.subDir` (default `.`).
2. Reads and parses `package.json` in that directory.
3. Checks `fs.access` for `pnpm-lock.yaml`, `package-lock.json`, and `yarn.lock`.
4. Returns `{ name, version, engines, dependencyCount, devDependencyCount, scripts, lockFiles }`.

Invoke in chat via `@tools:dependency_health_audit` or automatic agent tool selection.

---

## Install & Links

- **Ostro Marketplace:** [https://marketplace.ostrojs.com/tools/dependency_health_audit](https://marketplace.ostrojs.com/tools/dependency_health_audit)
- **Repository:** [https://github.com/OstroCowork/dependency_health_audit](https://github.com/OstroCowork/dependency_health_audit)
- **Issues:** [https://github.com/OstroCowork/dependency_health_audit/issues](https://github.com/OstroCowork/dependency_health_audit/issues)

---

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
