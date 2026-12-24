const fs = require('node:fs');

// Read input and output dirs supporting both container /env and grader defaults
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const files = fs.readdirSync(inDir);
if (files.length === 0) process.exit(0);

const name = files[0];
const id = name.replace(/\.in$/, '');
const text = fs.readFileSync(`${inDir}/${name}`, 'utf8');

if (text === '') {
  fs.writeFileSync(`${outDir}/${id}.out`, '');
  process.exit(0);
}

const lines = text.split('\n');
if (text.endsWith('\n')) {
  lines.pop();
}

const out = lines.map(l => [...l].reverse().join('')).join('\n') + '\n';
fs.writeFileSync(`${outDir}/${id}.out`, out);
