const test = require('node:test'); const assert = require('node:assert/strict'); const vm = require('node:vm');
const html = require('fs').readFileSync(__dirname + '/../index.html', 'utf8');
function fn(name){ const i = html.indexOf('function ' + name + '('); let d = 0, j = html.indexOf('{', i); for (let k = j; k < html.length; k++){ if (html[k]==='{') d++; else if (html[k]==='}'){ d--; if(!d) return html.slice(i, k+1); } } }
test('busca ignora acentos e maiúsculas (nome, notas, tags e tags clínicas)', () => {
  const ctx = vm.createContext({});
  vm.runInContext('const entryClinicalTags = e => Array.isArray(e && e.clinicalTags) ? e.clinicalTags : [];\n' + fn('searchFold') + '\n' + fn('entryMatchesSearch') + '\nthis.m = entryMatchesSearch; this.f = searchFold;', ctx);
  const e = { name: 'Pneumopatia actínica', notes: 'Fibrose pulmonar após radioterapia', tags: ['vidro fosco'], clinicalTags: ['dispneia', 'pós-operatório'] };
  assert.equal(ctx.m(e, ctx.f('ACTINICA')), true);
  assert.equal(ctx.m(e, ctx.f('actínica')), true);
  assert.equal(ctx.m(e, ctx.f('apos')), true);
  assert.equal(ctx.m(e, ctx.f('pos-operatorio')), true);
  assert.equal(ctx.m(e, ctx.f('hepatica')), false);
  assert.equal(ctx.f('Coração'), 'coracao');
});
test('as 3 filtragens de busca usam entryMatchesSearch (sem toLowerCase solto)', () => {
  assert.equal((html.match(/\.filter\(e=> entryMatchesSearch\(e, q\)\)/g) || []).length, 3);
  assert.ok(!/e\.name\.toLowerCase\(\)\.includes\(q\) \|\| \(e\.notes/.test(html));
});
