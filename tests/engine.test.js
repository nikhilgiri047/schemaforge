import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate, generate, diff, impactScore, complexity, demoSchemas } from '../src/schema/engine.js';

test('validate valid', () => {
  const s = { type: 'object', required: ['id'], properties: { id: { type: 'integer', minimum: 1 } } };
  const r = validate(s, { id: 5 });
  assert.equal(r.length, 0);
});

test('validate invalid type', () => {
  const s = { type: 'object', required: ['id'], properties: { id: { type: 'integer' } } };
  const r = validate(s, { id: 'x' });
  assert.ok(r.length > 0);
});

test('validate required missing', () => {
  const s = { type: 'object', required: ['id'] };
  const r = validate(s, {});
  assert.ok(r.length > 0);
});

test('validate enum', () => {
  const s = { type: 'string', enum: ['a', 'b'] };
  assert.equal(validate(s, 'a').length, 0);
  assert.ok(validate(s, 'c').length > 0);
});

test('validate pattern', () => {
  const s = { type: 'string', pattern: '^a+$' };
  assert.equal(validate(s, 'aaa').length, 0);
  assert.ok(validate(s, 'bbb').length > 0);
});

test('validate array items', () => {
  const s = { type: 'array', items: { type: 'integer' } };
  assert.equal(validate(s, [1, 2]).length, 0);
  assert.ok(validate(s, [1, 'x']).length > 0);
});

test('generate', () => {
  const s = { type: 'object', required: ['id', 'name'], properties: { id: { type: 'integer', minimum: 5 }, name: { type: 'string', minLength: 3 } } };
  const d = generate(s);
  assert.equal(typeof d, 'object');
  assert.equal(d.id, 5);
  assert.equal(d.name, 'aaa');
});

test('diff breaking', () => {
  const { a, b } = demoSchemas();
  const changes = diff(a, b);
  assert.ok(changes.length > 0);
  const impact = impactScore(changes);
  assert.ok(impact.breaking > 0);
});

test('complexity', () => {
  const { a } = demoSchemas();
  assert.ok(complexity(a) > 1);
});

test('demo schemas valid', () => {
  const { a, b } = demoSchemas();
  assert.ok(validate(a, generate(a)).length === 0);
});
