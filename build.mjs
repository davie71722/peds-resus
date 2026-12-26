// 把 src/ 組成單一 HTML：index.html（可安裝、可離線）與 dist/artifact.html（單檔）
import vm from 'node:vm';
import {readFileSync as r, writeFileSync as w, mkdirSync} from 'node:fs';
const s=f=>r(new URL('src/'+f,import.meta.url),'utf8'), b=f=>r(new URL('src/'+f,import.meta.url)).toString('base64');
// 樣式裡的 24U 代表投影設計稿（1920×1080）上的 24 px
const css=s('style.css').replace(/(?<![\w#-])(-?\d*\.?\d+)U\b/g,'calc($1*var(--u))').replace('%%F500%%',()=>b('barlow-semi-condensed-latin-500-normal.woff2')).replace('%%F700%%',()=>b('barlow-semi-condensed-latin-700-normal.woff2'));
const js=['calc.js','data.js','app.js'].map(s).join('\n');
const page=head=>s('template.html').replace('%%HEAD%%',()=>head).replace('%%CSS%%',()=>css).replace('%%JS%%',()=>js);
const head='<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="theme-color" content="#101418">';
mkdirSync(new URL('dist/',import.meta.url),{recursive:true});
w(new URL('index.html',import.meta.url),page(head)); w(new URL('dist/artifact.html',import.meta.url),page(''));
// 劑量核對表
const c=vm.createContext({}); vm.runInContext(s('calc.js')+s('data.js')+';globalThis.o={CATS,SOURCES,makePatient,dose}',c);
const {CATS,SOURCES,makePatient,dose}=c.o,p=makePatient({}),e=x=>String(x).replace(/\|/g,'／');
let m='# 劑量核對表\n\n供醫師、藥師逐列核對，由 `build.mjs` 產生，請改 `src/data.js`。\n\n5B 有寫的以 5B 為準，院前 Midazolam 肌肉注射採竹縣手冊 M7；沒寫的急救內容用 2025 PALS／APLS。標「成人量」的上限是依一般成人劑量加的防呆。Amiodarone 50 mg/mL、Rocuronium 10 mg/mL、Morphine 10 mg/mL、Calcium 10% 為常見製劑濃度，請核對貴單位品項。\n\n## 來源\n\n'+SOURCES.map(x=>`- **${x[0]}**：${x[1]}`).join('\n')+'\n\n## 劑量\n';
for(const k of CATS){const l=k.items.filter(i=>i.k==='dose'||i.k==='val');if(!l.length)continue;m+=`\n### ${k.t}\n\n| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |\n| --- | --- | --- | --- | --- |\n`;for(const i of l){const r=i.k==='dose'?dose(p,i).rule+(i.cl?`（${i.cl}）`:''):(i.rule||i.f(p).a);m+=`| ${e(i.n)} | ${e(i.r)} | ${e(r)} | ${i.s==='ed'?'急診':i.s==='ems'?'院前':'共用'} | ${e(i.src)} |\n`;}}
w(new URL('docs/SOURCES.md',import.meta.url),m);
console.log('built');
