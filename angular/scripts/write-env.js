/**
 * Writes src/assets/env.js from OMDB_API_KEY.
 * Shell env wins, then angular/.env, then the monorepo root .env,
 * so Vercel can inject the key at build time and a single root file also works.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function readEnvFile(envPath) {
  const found = {};
  if (!fs.existsSync(envPath)) {
    return found;
  }
  const text = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }
    const eq = line.indexOf('=');
    if (eq === -1) {
      continue;
    }
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    found[key] = value;
  }
  return found;
}

const fromRoot = readEnvFile(path.join(root, '..', '.env'));
const fromLocal = readEnvFile(path.join(root, '.env'));
const apiKey = (
  process.env.OMDB_API_KEY ||
  fromLocal.OMDB_API_KEY ||
  fromRoot.OMDB_API_KEY ||
  ''
).trim();
const escaped = apiKey
  .replace(/\\/g, '\\\\')
  .replace(/'/g, "\\'")
  .replace(/\r/g, '\\r')
  .replace(/\n/g, '\\n')
  .replace(/</g, '\\u003c');

const dest = path.join(root, 'src', 'assets', 'env.js');
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, `window.__ENV = { OMDB_API_KEY: '${escaped}' };\n`);

if (apiKey) {
  console.log('OMDB_API_KEY loaded into src/assets/env.js');
} else {
  console.log('OMDB_API_KEY is empty. Search and details use the bundled sample. See .env.example.');
}
