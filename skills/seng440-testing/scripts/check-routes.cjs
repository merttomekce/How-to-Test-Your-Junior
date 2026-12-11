// Read the preview's literal scene objects without running project JavaScript.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

// Supported data: const declarations, string keys/values, arrays, objects and
// object spreads of earlier declarations. Fail explicitly on other syntax.
function readData(text, vars, file) {
  const token = /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|\.\.\.|[A-Za-z_$][\w$]*|[=;:,{}[\]]/y;
  let pos = 0, current;
  function advance() {
    while (pos < text.length) {
      token.lastIndex = pos;
      const match = token.exec(text);
      assert(match, file + ' unsupported data at offset ' + pos);
      pos = token.lastIndex;
      if (!/^(?:\s|\/)/.test(match[0])) return match[0];
    }
  }
  function take(expected) {
    const value = current;
    assert(value && (!expected || value === expected), file + ' expected ' + (expected || 'token') + ' near offset ' + pos);
    current = advance();
    return value;
  }
  function readValue() {
    if (current?.startsWith('"')) return JSON.parse(take());
    const array = current === '[';
    take(array ? '[' : '{');
    const close = array ? ']' : '}';
    const out = array ? [] : Object.create(null);
    while (current !== close) {
      if (array) out.push(readValue());
      else if (current === '...') {
        take();
        const ref = take();
        assert(vars.has(ref), 'Unknown scene collection ' + ref);
        for (const [id, scene] of Object.entries(vars.get(ref))) {
          assert(!Object.hasOwn(out, id), 'Duplicate scene ' + id);
          out[id] = scene;
        }
      } else {
        const raw = take();
        const key = raw.startsWith('"') ? JSON.parse(raw) : raw;
        assert(!Object.hasOwn(out, key), 'Duplicate key ' + key);
        take(':');
        out[key] = readValue();
      }
      if (current !== close) take(',');
    }
    take(close);
    return out;
  }
  current = advance();
  while (current) {
    take('const');
    const name = take();
    assert(!vars.has(name), 'Duplicate collection ' + name);
    take('=');
    vars.set(name, readValue());
    if (current === ';') take();
  }
}

function check({ units, scenes }) {
  const starts = units.filter(u => u.start);
  assert(starts.length, 'No playable units');
  const graph = new Map();
  for (const [id, scene] of Object.entries(scenes)) {
    const choices = scene.choices || [];
    assert(Array.isArray(choices), id + ' invalid choices');
    const next = choices.length ? choices.map(c => c.next) : (scene.next == null ? [] : [scene.next]);
    for (const dest of next) {
      assert(typeof dest === 'string' && Object.hasOwn(scenes, dest), id + ' missing destination ' + dest);
    }
    graph.set(id, next);
  }
  const exits = new Set([...graph.keys()].filter(id => !graph.get(id).length));
  const escapable = new Set(exits);
  let previous;
  do {
    previous = escapable.size;
    for (const [id, edges] of graph) if (edges.some(n => escapable.has(n))) escapable.add(id);
  } while (previous !== escapable.size);

  const reached = new Set();
  for (const { code, start } of starts) {
    assert(graph.has(start), code + ' missing start ' + start);
    const pending = [[start, 0]], seen = new Set(), endings = new Set();
    while (pending.length) {
      const [id, prev] = pending.pop();
      const stage = id === 'k2-01' && prev === 0 ? 1 : id === 'k2-02' && prev === 1 ? 2 : prev;
      const key = JSON.stringify([id, stage]);
      if (seen.has(key)) continue;
      seen.add(key);
      reached.add(id);
      assert(escapable.has(id), code + ' cannot reach an ending from ' + id);
      if (exits.has(id)) {
        assert(code !== 'K2' || stage === 2, 'K2 skips mandatory decisions on path to ' + id);
        endings.add(id);
      }
      for (const dest of graph.get(id)) pending.push([dest, stage]);
    }
    console.log(code, 'start', start, 'endings', [...endings].join(', '));
  }
  const unused = [...graph.keys()].filter(id => !reached.has(id));
  assert(!unused.length, 'Unreachable scenes ' + unused.join(', '));
  console.log('Reachable scenes:', reached.size, 'Playable units:', starts.length);
}

function main(root) {
  const folder = path.resolve(root, 'material');
  const entry = fs.existsSync(path.join(folder, 'preview.html')) ? 'preview.html' : 'index.html';
  const html = fs.readFileSync(path.join(folder, entry), 'utf8');
  const files = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(m => m[1].replace(/^\.\//, ''));
  assert(files.includes('scenario.js'), 'Missing scenario.js in entry point');
  const vars = new Map();
  for (const file of files) {
    if (!/^(k[1-6]|scenario)\.js$/.test(file)) continue;
    readData(fs.readFileSync(path.join(folder, file), 'utf8'), vars, file);
    if (file === 'scenario.js') break;
  }
  assert(vars.has('scenario'), 'Missing scenario registry');
  check(vars.get('scenario'));
}

if (require.main === module) {
  try { main(process.argv[2] || process.cwd()); }
  catch (err) { console.error(err.message); process.exitCode = 1; }
}
module.exports = { check, readData };
