# Prior Art and Gap Analysis: SchemaForge

SchemaForge sits next to established tools in this space. This page describes what common
alternatives cover and where SchemaForge adds value.

## Capability comparison

| Capability | SchemaForge | Typical alternative |
| --- | :---: | :---: |
| Validate, mock, and diff in one tool | Yes | One feature per tool |
| Impact score for schema changes | Yes | Raw diff only |
| Runs offline with zero dependencies | Yes | Online or heavy library |

## The gap this project closes

Most tools only validate or only generate mock data. SchemaForge does validation, deterministic mock generation, and schema diffing together — offline in one Node process, with no network needed.

## What is intentionally out of scope

- No hosted service, user accounts, or cloud sync.
- No telemetry: all analysis runs locally on your machine.
- Input formats and languages are limited to those listed in the README.

## Status

This gap analysis is reviewed with each release. Comments and corrections are welcome in
[Discussions](https://github.com/nikhilgiri047/schemaforge/discussions).
