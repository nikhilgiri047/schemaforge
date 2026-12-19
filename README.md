<div align="center">
  <img src="docs/banner.svg" alt="SchemaForge banner" width="100%" />
</div>

<p align="center">
  <a href="https://github.com/nikhilgiri047/schemaforge/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/schemaforge/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/schemaforge/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/schemaforge?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <a href="https://github.com/nikhilgiri047/schemaforge/stargazers"><img src="https://img.shields.io/github/stars/nikhilgiri047/schemaforge?style=social" alt="GitHub stars" /></a>
</p>

<h3 align="center">Validate, mock, and diff JSON Schemas offline — with breaking-change scoring.</h3>

<p align="center">Offline JSON Schema workbench: validate data, generate deterministic mock data, and diff schemas with breaking-change detection and impact score.</p>

<p align="center">
  <a href="#quick-start"><strong>Quick start</strong></a> &middot;
  <a href="#key-features"><strong>Features</strong></a> &middot;
  <a href="#how-it-works"><strong>How it works</strong></a> &middot;
  <a href="https://github.com/nikhilgiri047/schemaforge/discussions"><strong>Discussions</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="SchemaForge dashboard" width="100%" />
</p>

## Why SchemaForge?

Most tools only validate or only generate mock data. SchemaForge does validation, deterministic mock generation, and schema diffing together — offline in one Node process, with no network needed.

| | SchemaForge | Typical alternative |
| --- | :---: | :---: |
| Validate, mock, and diff in one tool | Yes | One feature per tool |
| Impact score for schema changes | Yes | Raw diff only |
| Runs offline with zero dependencies | Yes | Online or heavy library |

## Who it's for

- Developers working with JSON Schema
- QA engineers generating test data
- Teams reviewing schema changes before release

## Key features

- Validate JSON data against a schema with clear error paths
- Generate deterministic mock data from a schema
- Diff two schemas with impact score
- Classify every change as breaking, non-breaking, or info
- Local dashboard with schema editor, validation, and diff views
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

```bash
npm install
npm test
npm start
```

A local dashboard on port 8120 with validation, mock generation, and diff tools.

## Usage

```bash
node src/cli.js serve --port 8120
npm run lint
```

## How it works

The analysis is deterministic and explainable. Core building blocks:

- JSON Schema validation rules
- Deterministic mock generation from schema constraints
- Breaking-change classification and impact scoring

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## Documentation

- [`docs/`](docs/) — architecture, API, and benchmarks (BENCHMARKS.md, DESIGN.md)
- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/schemaforge). See [LICENSE](LICENSE).
