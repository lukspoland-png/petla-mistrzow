// Sklejanie zrodel w gra/gra.js:  npm i  &&  npm run build
import {build} from 'esbuild';import {createHash} from 'node:crypto';import {readFileSync,writeFileSync,readdirSync} from 'node:fs';import {dirname} from 'node:path';
const out=process.env.GT_OUT||'../gra/gra.js',dir=dirname(out);
await build({entryPoints:[process.env.GT_SRC||'../zrodla/main.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:out,legalComments:'eof',nodePaths:[process.env.GT_NM||'./node_modules'],logLevel:'warning'});
// numer wersji w adresach plikow: po aktualizacji przegladarka pobiera nowe pliki zamiast starych z pamieci
const h=createHash('sha1');for(const f of['gra.js','styl.css',...readdirSync(dir+'/assets').filter(f=>f.startsWith('m_')).map(f=>'assets/'+f)])h.update(readFileSync(dir+'/'+f));const v=h.digest('hex').slice(0,8);
const p=dir+'/index.html';writeFileSync(p,readFileSync(p,'utf8').replace(/(styl\.css|gra\.js)(\?v=\w+)?"/g,`$1?v=${v}"`));
