# SchemaForge

Offline JSON Schema workbench. Built for developers who need to validate data, generate mock data, and diff schemas — all in one Node process without network access.

![tests](https://img.shields.io/badge/tests-10%20passing-brightgreen)
![runtime deps](https://img.shields.io/badge/runtime%20deps-0-blue)
![network](https://img.shields.io/badge/network-offline-lightgrey)
![license](https://img.shields.io/badge/license-MIT-green)

Offline JSON Schema workbench. Built for developers who need to validate data, generate mock data, and diff schemas — all in one Node process without network access.

## Quickstart

```bash
cd schemaforge
npm test           # 10 tests
npm run lint       # syntax check
npm start          # http://127.0.0.1:8120
```

Expected: a local dashboard opens with schema validation, mock data generation, and diff tools.

## Why it exists

Most tools only do one of validation or mock generation. SchemaForge does all three together offline — in the browser, no network needed.

## Who it's for

- Developers working with JSON Schema who need validation
- Teams generating mock data for testing without external APIs
- QA engineers diffing schema changes before shipping
- Anyone who needs offline JSON Schema tools

## Key features

- Validate data against a JSON Schema with clear error messages
- Generate deterministic mock data from a schema
- Diff two schemas with breaking-change detection and an impact score
- Classify every change as breaking, non-breaking, or info
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Badges

![tests](https://img.shields.io/badge/tests-10%20passing-brightgreen)
![runtime deps](https://img.shields.io/badge/runtime%20deps-0-blue)
![network](https://img.shields.io/badge/network-offline-lightgrey)
![license](https://img.shields.io/badge/license-MIT-green)

## Documentation

- `docs/` — rule reference, mock data guide, diff method

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).


## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nikhilgiri047/schemaforge&type=Date)](https://star-history.com/#nikhilgiri047/schemaforge&Date)

## License

MIT