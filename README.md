# SchemaForge

![tests](https://img.shields.io/badge/tests-?%20passing-brightgreen)
![runtime deps](https://img.shields.io/badge/runtime%20deps-0-blue)
![network](https://img.shields.io/badge/network-offline-lightgrey)
![license](https://img.shields.io/badge/license-MIT-green)

Offline JSON Schema workbench.

One Node process. Zero network.

## What it does

Validate data against a JSON Schema, generate deterministic mock data from a schema, and diff two schemas with breaking-change detection and an impact score.

## Quickstart

```bash
cd schemaforge
npm test           # 10 tests
npm run lint       # syntax check
npm start          # http://127.0.0.1:8120
```

## Key features

- Validate data against a JSON Schema with clear error messages
- Generate deterministic mock data from a schema
- Diff two schemas with breaking-change detection and an impact score
- Classify every change as breaking, non-breaking, or info
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Why it matters

## Contributing
See CONTRIBUTING.md.

Most tools only do one of validation or mock generation. SchemaForge does all three together offline — in the browser, no network needed.

## License

MIT
