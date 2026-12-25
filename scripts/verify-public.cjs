const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const manifest = JSON.parse(fs.readFileSync('public-approval.json', 'utf8'));
if (process.argv.includes('--release') && manifest.pendingOwnerApproval !== false) throw Error('Public composition awaits explicit owner approval. Preview only; release blocked.');
const allowed = new Map(manifest.projects.map(p => [p.slug, p]));
if (!allowed.size || allowed.size !== manifest.projects.length) throw Error('Invalid public approval manifest');
const source = fs.readFileSync('src/projects.ts', 'utf8');
const tree = ts.createSourceFile('projects.ts', source, ts.ScriptTarget.Latest, true);
let found = 0;
function safeUrl(s) {
  if (!/^https?:\/\//i.test(s)) return;
  const u = new URL(s);
  if (u.protocol !== 'https:' || u.username || u.password || /(^localhost$|\.local$|\.internal$|\.ts\.net$)/i.test(u.hostname) || /^\d+\.\d+\.\d+\.\d+$/.test(u.hostname) || u.hostname.includes(':')) throw Error('Non-public URL in public registry');
}
function walk(node) {
  if (ts.isStringLiteral(node)) {
    safeUrl(node.text);
    if (/\b[A-Z]:[\\/]/i.test(node.text)) throw Error('Machine path in registry');
  }
  ts.forEachChild(node, walk);
}
walk(tree);
for (const statement of tree.statements) if (ts.isVariableStatement(statement)) for (const d of statement.declarationList.declarations) if (d.name.text === 'projects') {
  if (!ts.isArrayLiteralExpression(d.initializer)) throw Error('Public registry must be a static array');
  const seen = new Set();
  for (const item of d.initializer.elements) {
    if (!ts.isObjectLiteralExpression(item)) throw Error('Unexpected public registry item');
    const fields = Object.fromEntries(item.properties.map(p => [p.name.text, p.initializer]));
    const slug = fields.slug?.text;
    if (!allowed.has(slug) || seen.has(slug) || fields.visibility?.text !== 'public') throw Error('Unapproved card in public registry');
    if ((fields.siteUrl?.text || null) !== allowed.get(slug).siteUrl) throw Error('Unapproved URL change');
    seen.add(slug);
  }
  if (seen.size !== allowed.size) throw Error('Public manifest does not match registry');
  found++;
}
if (found !== 1) throw Error('Expected exactly one public registry');
const main = fs.readFileSync('src/main.ts','utf8');
if (main.includes('data-visibility=') || main.includes('visibilityMode')) throw Error('Owner toggle must not exist in public entry');
for (const name of ['owner','owner.html','catalogue.json']) if (fs.existsSync(path.join('public',name))) throw Error('Owner data cannot be a public asset');
process.stdout.write('Public boundary: manifest, cards, URLs and entry point verified.\n');
