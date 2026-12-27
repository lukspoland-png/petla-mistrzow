// Sklejanie zrodel w gra/gra.js:  npm i  &&  npm run build
import {build} from 'esbuild';
await build({entryPoints:[process.env.GT_SRC||'../zrodla/main.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:process.env.GT_OUT||'../gra/gra.js',legalComments:'eof',nodePaths:[process.env.GT_NM||'./node_modules'],logLevel:'warning'});
