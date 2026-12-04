// Teste rápido e barato, sem navegador e sem internet: node tools/teste.mjs ['expressão JS']
// Carrega src/ como o build.py, com DOM e rede falsos (nunca toca no Firebase).
// Sem argumento: desenha todas as telas, refeições e painéis e avisa qualquer erro.
import fs from 'fs';import vm from 'vm';import path from 'path';import {fileURLToPath} from 'url';
const R=path.dirname(path.dirname(fileURLToPath(import.meta.url))),src=f=>fs.readFileSync(R+'/src/'+f,'utf8');
const store={'cardapio-sync-test':'http://127.0.0.1:1'};
const el=()=>new Proxy(function(){}, {get:(t,k)=>k==='style'||k==='dataset'||k==='classList'?{add(){},remove(){},toggle(){},contains(){return false},setProperty(){}}:k===Symbol.toPrimitive?()=>'':k==='length'?0:el(),apply:()=>el(),set:()=>true});
const ctx={console,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},Date,Math,JSON,URL,
 fetch:()=>Promise.resolve({ok:true,status:200,json:async()=>({})}),EventSource:function(){this.addEventListener=()=>{};this.close=()=>{};},
 localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:el,documentElement:el(),body:el(),visibilityState:'visible'},
 location:{hash:'',href:'',protocol:'http:',hostname:'x',reload(){}},history:{pushState(){},replaceState(){},back(){}},navigator:{onLine:true},matchMedia:()=>({matches:false,addEventListener(){}}),scrollTo(){},requestAnimationFrame(){},addEventListener(){}};
ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const code="const PHOTOS=[];"+src('data.js').split('if (typeof module')[0]+['recipes.js','logic.js','smart.js','sync.js','editor.js','ui.js'].map(src).join('\n');
try{vm.runInContext(code+"\n;globalThis.__e=s=>eval(s);",ctx);}catch(e){vm.runInContext("globalThis.__e=s=>eval(s);",ctx);}
const E=s=>{try{const v=ctx.__e(s);return typeof v==='string'?v:JSON.stringify(v);}catch(e){return 'ERRO '+e.message;}};
const arg=process.argv[2];
if(arg){console.log(E(arg));}
else console.log(E(`(()=>{const er=[];for(const m of Object.keys(MEALS)){try{V.open[m]=true;recCard(m);V.sheet={mode:'edit',mid:m,scope:'sempre'};sheetHtml();V.sheet=null;}catch(e){er.push(m+': '+e.message)}}
 for(const d of WEEK)for(const k in d.slots){try{V.open[d.d+'|'+k]=true;slotCard(d,k,'x',null);V.sheet={mode:'edit',mid:slotsOf(d)[k],key:d.d+'|'+k,scope:'dia'};sheetHtml();V.sheet=null;}catch(e){er.push(d.d+' '+k+': '+e.message)}}
 for(const v of ['hoje','semana','compras','receitas','preparo','ajustes']){try{VIEWS[v]()}catch(e){er.push(v+': '+e.message)}}
 return er.length?'ERROS: '+er.join(' | '):'ok: todas as telas, refeições e painéis desenham sem erro'})()`));
