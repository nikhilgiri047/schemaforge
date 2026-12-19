'use strict';

function schemaDiffAnalysis(schemaA, schemaB) {
  const propsA = (schemaA && schemaA.properties) || {};
  const propsB = (schemaB && schemaB.properties) || {};
  const allKeys = new Set([...Object.keys(propsA), ...Object.keys(propsB)]);
  const changes = [];
  for (const key of allKeys) {
    if (!(key in propsA)) changes.push({ property: key, type: 'added', severity: 'info' });
    else if (!(key in propsB)) changes.push({ property: key, type: 'removed', severity: 'critical' });
    else {
      const a = propsA[key], b = propsB[key];
      if (a.type !== b.type) changes.push({ property: key, type: 'type_changed', from: a.type, to: b.type, severity: 'critical' });
      if (a.required !== b.required) changes.push({ property: key, type: 'required_changed', from: a.required, to: b.required, severity: 'high' });
      if (a.minimum !== b.minimum || a.maximum !== b.maximum) changes.push({ property: key, type: 'range_changed', severity: 'medium' });
    }
  }
  return { changes, isBreaking: changes.some(c => c.severity === 'critical' || c.severity === 'high'), stats: { total: allKeys.size, added: changes.filter(c => c.type === 'added').length, removed: changes.filter(c => c.type === 'removed').length, modified: changes.filter(c => c.type !== 'added' && c.type !== 'removed').length } };
}

function mockDataGeneration(schema, count = 5) {
  const data = [];
  const props = (schema && schema.properties) || {};
  for (let i = 0; i < count; i++) {
    const item = {};
    for (const [key, def] of Object.entries(props)) {
      if (def.type === 'string') item[key] = `sample_${i}`;
      else if (def.type === 'integer' || def.type === 'number') item[key] = Math.floor(Math.random() * 100);
      else if (def.type === 'boolean') item[key] = Math.random() > 0.5;
      else if (def.type === 'array') item[key] = [];
      else if (def.type === 'object') item[key] = {};
      else item[key] = null;
    }
    data.push(item);
  }
  return data;
}

function schemaValidationReport(schema, data) {
  const errors = [];
  const props = (schema && schema.properties) || {};
  const required = schema?.required || [];
  for (const r of required) {
    if (data[r] === undefined) errors.push({ property: r, type: 'MISSING_REQUIRED', message: `${r} is required` });
  }
  for (const [key, def] of Object.entries(props)) {
    if (data[key] !== undefined) {
      if (def.type === 'string' && typeof data[key] !== 'string') errors.push({ property: key, type: 'TYPE_MISMATCH', message: `${key} should be string` });
      if (def.type === 'integer' && !Number.isInteger(data[key])) errors.push({ property: key, type: 'TYPE_MISMATCH', message: `${key} should be integer` });
      if (def.minimum !== undefined && data[key] < def.minimum) errors.push({ property: key, type: 'MIN_VIOLATION', message: `${key} below minimum` });
      if (def.maximum !== undefined && data[key] > def.maximum) errors.push({ property: key, type: 'MAX_VIOLATION', message: `${key} above maximum` });
    }
  }
  return { valid: errors.length === 0, errors };
}

export { schemaDiffAnalysis, mockDataGeneration, schemaValidationReport };