const assert = require('assert');
const xml = require('./main');

for (const name of ['abc_123', '_name', 'a_b_c', 'abc123']) {
  const node = xml.parse('<' + name + '>value</' + name + '>')[0];
  assert.strictEqual(node.type, 'element');
  assert.strictEqual(node.tagName, name);
  assert.strictEqual(node.innerXML, 'value');
  assert.strictEqual(node.end.founded, true);
}

assert.strictEqual(xml.parse('plain_text')[0].type, 'text');
