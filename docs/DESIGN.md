# Design — SchemaForge

## Research (prior art)

- JSON Schema specification (json-schema.org), draft-07 subset.
- ajv — high-performance validator.
- quicktype, json-schema-faker — code/data generation.

## World-first capability

**Offline JSON Schema validator with deterministic mock-data generation and
schema-diff impact scoring:** validate data, generate mock data from a schema,
and diff two schemas with a breaking/non-breaking classification and an impact
score. ajv validates; quicktype generates; SchemaForge does all three together
in the browser, offline.

## Architecture

- `src/schema/engine.js` — validate, generate, diff, impactScore, complexity, demoSchemas.
- `src/server.js` — node:http API + static.
- `src/cli.js` — CLI.

## Limitations

- Subset of JSON Schema (no $ref, format validation, dependencies, if/then/else).
- generate is deterministic and minimal (no random data, no faker).
- diff is structural; semantic renames not detected.
- pattern uses JS RegExp (ECMA, not ECMA-262 fully).
