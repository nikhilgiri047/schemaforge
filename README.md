# schemaforge

> **Most schema tools validate or mock. SchemaForge does both, plus diff.**

Offline JSON Schema workbench: validate data, generate deterministic mock data, and diff schemas with breaking-change detection and impact score. Zero dependencies. Runs entirely offline.

**Who it's for:** developers working with JSON Schema, QA engineers generating test data, and teams reviewing schema changes before release.

<p align="center">
  <a href="https://github.com/nikhilgiri047/schemaforge/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/schemaforge/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/schemaforge/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/schemaforge?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/dependencies-zero-0ea5e9" alt="Zero dependencies" />
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="SchemaForge dashboard: schema editor, validation, and diff views" width="100%" />
</p>

### The 3 capabilities

Work with JSON Schema and receive:

- **Validation** — validate JSON data against a schema with clear error paths
- **Mock generation** — deterministic mock data from a schema
- **Schema diff** — diff two schemas with impact score and breaking-change classification

### What you'll get

Work with your schemas and receive:

- **JSON Schema validation** — with clear error paths
- **Deterministic mock data generation** — from schema constraints
- **Schema diff** — with impact score
- **Breaking-change classification** — breaking, non-breaking, or info
- **Local dashboard** — with schema editor, validation, and diff views
- **Light and dark themes**, keyboard shortcuts, 360px layout, strict CSP
- **CLI** for terminals and scripts
- **Zero runtime dependencies**

## Contents

- [Why schemaforge?](#why-schemaforge)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Example output](#example-output)
- [The 3 capabilities](#the-3-capabilities)
- [How it works](#how-it-works)
- [API](#api)
- [Dashboard](#dashboard)
- [Limitations](#limitations)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Contributing](#contributing)
- [License](#license)
- [Roadmap](#roadmap)

## Why schemaforge?

Most tools only validate or only generate mock data. SchemaForge does validation, deterministic mock generation, and schema diffing together — offline in one Node process, with no network needed.

| | SchemaForge | Typical alternative |
| --- | :---: | :---: |
| Validate, mock, and diff in one tool | Yes | One feature per tool |
| Impact score for schema changes | Yes | Raw diff only |
| Runs offline with zero dependencies | Yes | Online or heavy library |
| Deterministic mock generation | Yes | Random data only |

## Key features

- Validate JSON data against a schema with clear error paths
- Generate deterministic mock data from a schema
- Diff two schemas with impact score
- Classify every change as breaking, non-breaking, or info
- Local dashboard with schema editor, validation, and diff views
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

1. Install:

   ```bash
   npm install
   ```

2. Start the dashboard:

   ```bash
   npm start
   ```

   A local dashboard opens on port 8120 with validation, mock generation, and diff tools.

3. Serve from CLI:

   ```bash
   node src/cli.js serve --port 8120
   ```

## Example output

```
SchemaForge v1.0.0
Schema: user.json (JSON Schema draft-07)

Validation:
  ✅ Valid: {"name": "Alice", "age": 30, "email": "alice@example.com"}
  ❌ Invalid: {"name": "Bob", "age": "thirty"}
     Error: /age — expected number, got string

Mock generation:
  Generated: {"name": "string", "age": 0, "email": "string@example.com", "active": true}

Schema diff (v1 → v2):
  Changes: 4 total (1 breaking, 2 non-breaking, 1 info)
  Impact score: 6.5/10
  Breaking: removed required field "email"
  Non-breaking: added optional field "phone"
  Non-breaking: added optional field "address"
  Info: description updated
```

## The 3 capabilities

**Validation** — validate JSON data against a schema with clear error paths. See exactly which field failed and why.

**Mock generation** — deterministic mock data from a schema. Generate reproducible test data from your schema constraints.

**Schema diff** — diff two schemas with impact score. Classify every change as breaking, non-breaking, or info.

## How it works

The analysis is deterministic and explainable. Core building blocks:

- JSON Schema validation rules
- Deterministic mock generation from schema constraints
- Breaking-change classification and impact scoring
- Schema diff with path-level detail

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## API

```js
import { validate, generateMock, diffSchemas } from 'schemaforge';

const result = validate(data, schema);
console.log(result.valid, result.errors);

const mock = generateMock(schema);
console.log(mock);

const diff = diffSchemas(schemaA, schemaB);
console.log(diff.changes, diff.impactScore, diff.breaking);
```

Advanced helpers are available on the same instance: `getValidationErrors, getMockConstraints, getChangeClassification, getImpactScore`.

## Dashboard

The local dashboard (`ui/dashboard.html`) shows the schema editor, validation, and diff views. It supports light and dark themes and keyboard shortcuts. It runs fully offline: no CDNs, no network calls.

## Limitations

- Input must be JSON Schema (draft-07 supported).
- Mock generation uses deterministic values; random data is not supported.
- Schema diff uses path-based matching; renamed fields may not match.
- The dashboard shows sample data; load your own schemas to see real numbers.

## Documentation

- [`docs/`](docs/) — architecture, API, and benchmarks (BENCHMARKS.md, DESIGN.md)
- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## FAQ

**Does it run in a browser?** The dashboard is plain HTML/CSS/JS and works offline. The schemaforge engine runs on Node.js.

**Can I use it in CI?** Yes. Call the API functions in a Node script and fail the build on validation errors or breaking changes.

**Does it send data anywhere?** No. All computation runs on your machine.

**Why not just use ajv?** ajv validates. SchemaForge validates, generates mocks, and diffs schemas with impact scores.

## Getting help

- Open an [issue](https://github.com/nikhilgiri047/schemaforge/issues) for bugs or feature requests.
- Start a [discussion](https://github.com/nikhilgiri047/schemaforge/discussions) for questions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

```bash
npm install
npm test
```

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/schemaforge). See [LICENSE](LICENSE). This project is free to use, modify, and distribute.

## Roadmap

- [ ] GitHub Action for CI schema validation
- [ ] More JSON Schema drafts (draft-2019-09, draft-2020-12)
- [ ] VS Code extension with inline validation
- [ ] More mock data types (dates, emails, UUIDs)

## Star this repo

If schemaforge helps you work with JSON Schema, please star the repo. It helps others discover the project.

## Star history

<p align="center">
  <a href="https://star-history.com/#nikhilgiri047/schemaforge&Date"><img src="https://api.star-history.com/svg?repos=nikhilgiri047/schemaforge&type=Date" alt="Star history chart" width="600" /></a>
</p>
