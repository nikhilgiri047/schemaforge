# SchemaForge

**Offline JSON Schema workbench.** Validate data against a schema, generate
mock data from a schema, and diff two schemas with breaking-change detection
and an impact score. One Node process, zero network.

```
$ schemaforge serve
# open http://127.0.0.1:8120
```

## World-first

Deterministic mock-data generation + schema-diff impact scoring alongside
validation. ajv validates; quicktype generates; json-schema-diff diffs.
SchemaForge does all three together, offline, in the browser.

## Quickstart

```bash
cd schemaforge
npm test          # 10 tests
npm run lint
npm start         # http://127.0.0.1:8120
```

## Docker

```bash
docker compose up --build
```

## License

MIT
```