const test = require('node:test'); const assert = require('node:assert/strict');
const html = require('fs').readFileSync(__dirname + '/../index.html', 'utf8');
test('fusão aprovada: união de imagens só com userApprovedImageUnion explícito (senão continua PAUSADO)', () => {
  assert.match(html, /if\(withImages\.length > 1 && g\.userApprovedImageUnion\)\{/);
  assert.match(html, /\} else if\(withImages\.length > 1\)\{\s*out\.status = 'paused'; out\.reason = 'mais_de_um_com_imagem';/);
  const flagged = html.match(/userApprovedImageUnion:true/g) || [];
  assert.equal(flagged.length, 1, 'só o grupo da pneumopatia actínica tem a aprovação explícita');
  assert.match(html, /group:"fibrose-pneumonite-actinica", userApprovedImageUnion:true/);
});
