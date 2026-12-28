// Ejecutar sobre la copia estática. La URL de destino determina la indexación.
import {cpSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const [host, out] = process.argv.slice(2);
if (!['nearcinho.github.io','jocc.mx'].includes(host) || !out || existsSync(out))
  throw Error('Indique el dominio y una carpeta de salida nueva.');
const production = host === 'jocc.mx';
const dest = resolve(out);
mkdirSync(dest, {recursive:true});
for (const name of ['assets','robots.txt','site.webmanifest','.nojekyll','404.html','sitemap.xml'])
  cpSync(join(root,name),join(dest,name),{recursive:true});
const xml = readFileSync(join(root,'sitemap.xml'),'utf8');
for (const [,route] of xml.matchAll(/<loc>https:\/\/jocc\.mx\/([^<]*)<\/loc>/g)) {
  const page = join(route,'index.html');
  if (page.startsWith('..')) throw Error(page);
  let html = readFileSync(join(root,page),'utf8');
  if (production) {
    if (html.includes('Borrador pendiente')) throw Error('Revise el sitemap de borradores');
    html = html.replace('name="robots" content="noindex, follow"', 'name="robots" content="index, follow, max-image-preview:large"');
  }
  mkdirSync(join(dest,route),{recursive:true});
  writeFileSync(join(dest,page),html);
}
// Los borradores enlazados quedan en noindex en ambos entornos.
for (const slug of ['auditoria-laboral-empresas','cobranza-extrajudicial-vs-judicial','obligaciones-patronales-imss-infonavit-sat']){
  const path = join('perspectivas', slug);
  if (!existsSync(join(dest,path))) cpSync(join(root,path),join(dest,path),{recursive:true});
}
