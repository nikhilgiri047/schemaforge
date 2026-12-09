#!/usr/bin/env node
import { start } from './server.js';
const args = process.argv.slice(2);
const cmd = args[0];
if (cmd === 'serve') {
  const port = parseInt(args.find((a, i) => args[i - 1] === '--port') || '8120', 10);
  const host = args.find((a, i) => args[i - 1] === '--host') || '127.0.0.1';
  start(port, host);
} else {
  console.log('SchemaForge CLI');
  console.log('  schemaforge serve [--port 8120]');
}
