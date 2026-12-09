// src/schema/engine.js
// JSON Schema subset: validate, generate mock data, diff with impact scoring.
// Pure functions, zero deps.

function typeOf(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (typeof v === 'number') return Number.isInteger(v) ? 'integer' : 'number';
  return typeof v;
}

export function validate(schema, data, path = '') {
  const errors = [];
  if (schema === true) return errors;
  if (schema === false) { errors.push({ path: path || '/', message: 'schema is false' }); return errors; }
  if (typeof schema !== 'object' || schema === null) return errors;
  if (schema.type) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.includes(typeOf(data))) {
      errors.push({ path: path || '/', message: `expected ${types.join('|')}, got ${typeOf(data)}` });
    }
  }
  if (schema.enum && !schema.enum.some(x => JSON.stringify(x) === JSON.stringify(data))) {
    errors.push({ path: path || '/', message: 'value not in enum' });
  }
  if (schema.const !== undefined && JSON.stringify(data) !== JSON.stringify(schema.const)) {
    errors.push({ path: path || '/', message: `expected const ${JSON.stringify(schema.const)}` });
  }
  if (typeof data === 'string') {
    if (schema.minLength !== undefined && data.length < schema.minLength) errors.push({ path: path || '/', message: `minLength ${schema.minLength}` });
    if (schema.maxLength !== undefined && data.length > schema.maxLength) errors.push({ path: path || '/', message: `maxLength ${schema.maxLength}` });
    if (schema.pattern) {
      try { if (!new RegExp(schema.pattern).test(data)) errors.push({ path: path || '/', message: `pattern ${schema.pattern}` }); } catch (e) { /* ignore bad regex */ }
    }
  }
  if (typeof data === 'number') {
    if (schema.minimum !== undefined && data < schema.minimum) errors.push({ path: path || '/', message: `minimum ${schema.minimum}` });
    if (schema.maximum !== undefined && data > schema.maximum) errors.push({ path: path || '/', message: `maximum ${schema.maximum}` });
    if (schema.exclusiveMinimum !== undefined && data <= schema.exclusiveMinimum) errors.push({ path: path || '/', message: `exclusiveMinimum ${schema.exclusiveMinimum}` });
    if (schema.exclusiveMaximum !== undefined && data >= schema.exclusiveMaximum) errors.push({ path: path || '/', message: `exclusiveMaximum ${schema.exclusiveMaximum}` });
    if (schema.multipleOf !== undefined && data % schema.multipleOf !== 0) errors.push({ path: path || '/', message: `multipleOf ${schema.multipleOf}` });
  }
  if (Array.isArray(data)) {
    if (schema.minItems !== undefined && data.length < schema.minItems) errors.push({ path: path || '/', message: `minItems ${schema.minItems}` });
    if (schema.maxItems !== undefined && data.length > schema.maxItems) errors.push({ path: path || '/', message: `maxItems ${schema.maxItems}` });
    if (schema.uniqueItems) {
      const seen = new Set(data.map(x => JSON.stringify(x)));
      if (seen.size !== data.length) errors.push({ path: path || '/', message: 'items must be unique' });
    }
    if (schema.items) {
      data.forEach((item, i) => {
        errors.push(...validate(schema.items, item, `${path}[${i}]`));
      });
    }
  }
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    const props = schema.properties || {};
    const required = schema.required || [];
    for (const r of required) {
      if (!(r in data)) errors.push({ path: path ? `${path}.${r}` : r, message: 'required' });
    }
    for (const [k, v] of Object.entries(data)) {
      if (props[k]) {
        errors.push(...validate(props[k], v, path ? `${path}.${k}` : k));
      } else if (schema.additionalProperties === false) {
        errors.push({ path: path ? `${path}.${k}` : k, message: 'additional property not allowed' });
      } else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        errors.push(...validate(schema.additionalProperties, v, path ? `${path}.${k}` : k));
      }
    }
    if (schema.minProperties !== undefined && Object.keys(data).length < schema.minProperties) errors.push({ path: path || '/', message: `minProperties ${schema.minProperties}` });
    if (schema.maxProperties !== undefined && Object.keys(data).length > schema.maxProperties) errors.push({ path: path || '/', message: `maxProperties ${schema.maxProperties}` });
  }
  if (schema.allOf) for (const s of schema.allOf) errors.push(...validate(s, data, path));
  if (schema.anyOf) {
    const ok = schema.anyOf.some(s => validate(s, data, path).length === 0);
    if (!ok) errors.push({ path: path || '/', message: 'no anyOf branch matched' });
  }
  if (schema.oneOf) {
    const n = schema.oneOf.filter(s => validate(s, data, path).length === 0).length;
    if (n !== 1) errors.push({ path: path || '/', message: `expected exactly one oneOf branch, got ${n}` });
  }
  return errors;
}

function inferType(schema) {
  if (schema.properties) return 'object';
  if (schema.items) return 'array';
  if (schema.enum && schema.enum.length) {
    const t = typeOf(schema.enum[0]);
    return t === 'integer' ? 'integer' : t;
  }
  return 'string';
}

export function generate(schema, depth = 0) {
  if (depth > 8) return null;
  if (schema === true) return null;
  if (schema === false) return null;
  if (typeof schema !== 'object' || schema === null) return null;
  if (schema.default !== undefined) return schema.default;
  if (schema.const !== undefined) return schema.const;
  if (schema.enum && schema.enum.length) return schema.enum[0];
  const type = Array.isArray(schema.type) ? schema.type[0] : (schema.type || inferType(schema));
  switch (type) {
    case 'string':
      if (schema.minLength) return 'a'.repeat(schema.minLength);
      return 'string';
    case 'integer':
      return schema.minimum !== undefined ? schema.minimum : 0;
    case 'number':
      return schema.minimum !== undefined ? schema.minimum : 0.5;
    case 'boolean':
      return true;
    case 'null':
      return null;
    case 'array': {
      const min = schema.minItems || 0;
      const cap = schema.maxItems !== undefined ? Math.min(schema.maxItems, 3) : 2;
      const n = Math.max(min, Math.min(cap, 2));
      const itemSchema = schema.items || {};
      return Array.from({ length: n }, () => generate(itemSchema, depth + 1));
    }
    case 'object': {
      const obj = {};
      const props = schema.properties || {};
      for (const [k, v] of Object.entries(props)) {
        obj[k] = generate(v, depth + 1);
      }
      return obj;
    }
    default:
      return null;
  }
}

function isBreakingConstraint(c, from, to) {
  if (c === 'minimum' || c === 'exclusiveMinimum' || c === 'minLength' || c === 'minItems' || c === 'minProperties') {
    if (from === undefined) return false;
    if (to === undefined) return false;
    return to > from;
  }
  if (c === 'maximum' || c === 'exclusiveMaximum' || c === 'maxLength' || c === 'maxItems' || c === 'maxProperties') {
    if (from === undefined) return false;
    if (to === undefined) return false;
    return to < from;
  }
  if (c === 'enum') {
    // breaking if new enum is subset (fewer values) — narrowing
    if (!Array.isArray(from) || !Array.isArray(to)) return true;
    return to.length < from.length && to.every(v => from.some(x => JSON.stringify(x) === JSON.stringify(v)));
  }
  if (c === 'pattern') return from !== undefined && to !== undefined && from !== to;
  if (c === 'additionalProperties') return from !== false && to === false;
  return false;
}

export function diff(a, b, path = '') {
  a = a || {}; b = b || {};
  const changes = [];
  const join = (p, seg) => p ? `${p}.${seg}` : seg;
  // type
  if ((a.type || b.type) && JSON.stringify(a.type) !== JSON.stringify(b.type)) {
    changes.push({ path: path || '/', kind: 'type-changed', from: a.type, to: b.type, breaking: true });
  }
  // required
  const ra = new Set(a.required || []);
  const rb = new Set(b.required || []);
  for (const r of rb) if (!ra.has(r)) changes.push({ path: join(path, r), kind: 'required-added', breaking: true });
  for (const r of ra) if (!rb.has(r)) changes.push({ path: join(path, r), kind: 'required-removed', breaking: false });
  // properties
  const pa = a.properties || {};
  const pb = b.properties || {};
  for (const k of Object.keys(pa)) {
    if (!(k in pb)) changes.push({ path: join(path, 'properties.' + k), kind: 'property-removed', breaking: true });
    else changes.push(...diff(pa[k], pb[k], join(path, 'properties.' + k)));
  }
  for (const k of Object.keys(pb)) {
    if (!(k in pa)) changes.push({ path: join(path, 'properties.' + k), kind: 'property-added', breaking: false });
  }
  // constraints
  const constraints = ['minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum', 'minLength', 'maxLength', 'minItems', 'maxItems', 'minProperties', 'maxProperties', 'pattern', 'enum', 'additionalProperties', 'uniqueItems'];
  for (const c of constraints) {
    if ((a[c] !== undefined || b[c] !== undefined) && JSON.stringify(a[c]) !== JSON.stringify(b[c])) {
      changes.push({ path: path || '/', kind: c + '-changed', from: a[c], to: b[c], breaking: isBreakingConstraint(c, a[c], b[c]) });
    }
  }
  return changes;
}

export function impactScore(changes) {
  const breaking = changes.filter(c => c.breaking).length;
  const nonBreaking = changes.length - breaking;
  return { breaking, nonBreaking, score: breaking * 10 + nonBreaking };
}

export function complexity(schema, depth = 0) {
  if (typeof schema !== 'object' || schema === null) return 1;
  if (schema === true || schema === false) return 1;
  let n = 1;
  if (schema.properties) for (const v of Object.values(schema.properties)) n += complexity(v, depth + 1);
  if (schema.items) n += complexity(schema.items, depth + 1);
  if (schema.allOf) for (const s of schema.allOf) n += complexity(s, depth + 1);
  if (schema.anyOf) for (const s of schema.anyOf) n += complexity(s, depth + 1);
  if (schema.oneOf) for (const s of schema.oneOf) n += complexity(s, depth + 1);
  if (schema.additionalProperties && typeof schema.additionalProperties === 'object') n += complexity(schema.additionalProperties, depth + 1);
  return n;
}

export function demoSchemas() {
  const a = {
    type: 'object',
    required: ['id', 'email'],
    properties: {
      id: { type: 'integer', minimum: 1 },
      email: { type: 'string', format: 'email' },
      age: { type: 'integer', minimum: 0, maximum: 120 },
    },
    additionalProperties: false,
  };
  const b = {
    type: 'object',
    required: ['id', 'email', 'name'],
    properties: {
      id: { type: 'integer', minimum: 1 },
      email: { type: 'string' },
      name: { type: 'string', minLength: 1 },
      age: { type: 'integer', minimum: 0, maximum: 150 },
    },
    additionalProperties: true,
  };
  return { a, b };
}
