{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ss={get(){try{return JSON.parse(sessionStorage.getItem('pedsresus')||'null')}catch{return null}},set(v){try{sessionStorage.setItem('pedsresus',JSON.stringify(v))}catch{}}};
const S={in:{w:'',h:'',y:'',m:''},at:0,view:'home',q:'',tool:{pat:[0,0,0],gcs:[0,0,0],apgar:[-1,-1,-1,-1,-1],tbsa:'',inf:0,dose:'',mg:'',ml:''},cpr:{start:0,stop:0,cyc:0,log:[],beat:false}};
let mode='ems', P=makePatient({}), staleAsked=false;
try{if(localStorage.getItem('pedsresus-mode')==='ed')mode='ed'}catch{}
let theme='day';
try{if(localStorage.getItem('pedsresus-theme')==='night')theme='night'}catch{}
function paint(){ // 日間為預設，選過夜間會記住
  document.documentElement.dataset.theme=theme==='night'?'dark':'light';
  document.querySelectorAll('[data-th]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.th===theme));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='night'?'#0c0f12':'#ffffff');
}
paint();
const BOARD=matchMedia('(min-width:1000px) and (min-height:600px)'); // 電腦與投影：左計時、右劑量
const save=()=>ss.set(S);
const FIELDS={w:'w',h:'h',y:'ageY',m:'ageM'};
const show=i=>(!i.s||i.s===mode)&&(!i.when||i.when(P));
const DARKTXT={red:'#fff',purple:'#fff',blue:'#fff',green:'#fff'};

/* ---------- 急救尺 ---------- */
const T0=46,T1=150,tx=h=>(h-T0)/(T1-T0)*1000;
function tape(){
  const b=ZONES.map((z,i)=>i?heightFromWeight(z.lo-.5):T0).concat(T1);
  let s='';
  ZONES.forEach((z,i)=>{const x=tx(b[i]),w=tx(b[i+1])-x;s+=`<rect x="${x}" y="0" width="${w}" height="74" fill="var(--${z.id})"/>`;});
  let t='';
  for(let h=50;h<=145;h+=5) t+=`<line x1="${tx(h)}" x2="${tx(h)}" y1="0" y2="${h%10?9:16}" stroke="#101418" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
  $('tapeart').innerHTML=`<svg viewBox="0 0 1000 74" preserveAspectRatio="none" aria-hidden="true">${s}${t}</svg>`;
  $('tapetx').innerHTML=[60,80,100,120,140].map((h,i)=>`<span style="left:${tx(h)/10}%">${h}${i?'':' cm'}</span>`).join('')
    +ZONES.map((z,i)=>`<b style="left:${(tx(b[i])+tx(b[i+1]))/20}%;color:${DARKTXT[z.id]||'#101418'}">${z.lo}${i?'':'<small> kg</small>'}</b>`).join('');
}
/* ---------- 列 ---------- */
// big：要抽或要設定的數字；sub：劑量或其他濃度；cap：已達上限
function val(i){
  if(i.k==='dose'){ const d=dose(P,i); return {big:d.vol||d.amt,sub:d.vol?[d.amt]:d.vols,cap:d.capped,off:P.w==null}; }
  const v=i.f(P); return {big:v.a,sub:v.b?[v.b]:[],cap:v.cap,off:P.w==null&&P.ageM==null};
}
const cls=v=>[v.off&&'off',!/[\u4e00-\u9fff]/.test(v.big)&&v.big.length>10&&'lg',(/[\u4e00-\u9fff]/.test(v.big)||v.big.length>13)&&'tx'].filter(Boolean).join(' ');
const perkg=i=>i.k==='dose'?[dose(P,i).rule.split('，單次上限')[0],Array.isArray(i.conc)?'':i.cl].filter(Boolean).join('，'):'';
function more(i){
  const o=[]; if(i.est&&P.ageSrc==='est') o.push(`依推估年齡 ${yearsText(P.ageM)}`);
  if(i.k==='dose'){ const c=dose(P,i).rule.split('，單次上限 ')[1]; if(c) o.push(i.capT?`不超過${i.capT}`:`單次上限 ${c}`); } else if(i.rule) o.push(i.rule);
  if(i.note) o.push(i.note); return o;
}
function row(i,find,mix){
  const v=val(i), m=more(i), pk=perkg(i), tag=find&&i.s?`<i>${i.s==='ed'?'急診':'院前'}</i>`:'';
  const h=`<div class="nm"><b>${i.n}${tag}</b><span>${i.r}</span>${pk?`<span>${pk}</span>`:''}</div><div class="am"><strong class="${cls(v)}">${v.big}</strong>${v.sub.map(x=>`<span>${x}</span>`).join('')}${v.cap?'<em>已達上限</em>':''}</div>`
    +(i.key?`<p class="pre">${i.key}</p>`:'')+(i.prep&&!mix?`<p class="pre">先稀釋：1 支加 NS 9 mL，再抽</p>`:'');
  return m.length?`<details class="row" data-id="${i.id}"><summary>${h}</summary><ul>${m.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:`<div class="row" data-id="${i.id}"><div class="flat">${h}</div></div>`;
}
const note=i=>`<details class="row note" data-id="n-${esc(i.n)}"><summary><div class="nm"><b>${i.n}</b></div></summary><ul>${i.x.map(t=>`<li>${t}</li>`).join('')}</ul></details>`;
const cells=(a,c='')=>`<div class="cells ${c}">${a.join('')}</div>`;
// 可展開的一列：上半部永遠看得到，細節點了才展開
const fold=(id,h,m,c='')=>m.length?`<details class="row ${c}" data-id="${id}"><summary>${h}</summary><ul>${m.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:`<div class="row ${c}"><div class="flat">${h}</div></div>`;
function group(g){
  const it=g.m.map(([id,l])=>[item(id),l]), n=[...new Set(it.flatMap(([i])=>i.note?[i.note]:[]))];
  return fold('g-'+g.t,`<div class="nm"><b>${g.t}</b><span>${g.r}</span></div>${cells(it.map(([i,l])=>{const v=val(i);return `<div data-id="${i.id}"><span>${l}</span><strong class="${cls(v)}">${v.big}</strong>${v.sub.map(x=>`<small>${x}</small>`).join('')}${v.cap?'<em>已達上限</em>':''}</div>`;}))}${g.key?`<p class="pre">${g.key}</p>`:''}`,n,'grp');
}
function render(items){
  const mix=items.some(i=>i.tool==='epidil'), inG=new Set(items.filter(i=>i.k==='grp').flatMap(i=>i.m.map(x=>x[0]))), vis=items.filter(i=>show(i)&&!inG.has(i.id)), out=[];
  vis.forEach((i,k)=>{ if(i.k==='h'){ if(vis[k+1]&&vis[k+1].k!=='h') out.push(`<h3>${i.t}</h3>`); }
    else out.push(i.k==='note'?note(i):i.k==='tool'?TOOLS[i.tool]():i.k==='grp'?group(i):row(i,0,mix)); });
  return out.join('');
}
/* ---------- 首頁數字 ---------- */
function tiles(){
  const vr=P.ageM==null?null:vitalRow(P.ageM);
  return (vr?`<button class="vit" data-go="assess">${cells([['心跳',vr[2]],['呼吸',vr[3]],['收縮壓',vr[4]],['低血壓',`<${sbpMin(P.ageM)}`]].map(([a,b])=>`<div><span>${a}</span><strong>${esc(b)}</strong></div>`),'four')}</button>`:'')
    +`<div class="tiles">${TILES.map(([id,t,d,c,x])=>[item(id),t,d,c,x]).filter(x=>show(x[0])).map(([i,t,d,c,x])=>{const v=val(i); let sub=v.sub;
      if(i.id==='shock1'){const n=val(item('shock2'));sub=[`第 2 次 ${n.big}`];}
      if(i.id==='ett'&&!v.off) sub=[v.sub[0].replace('有囊，固定','深').replace('無囊，唇邊','深')], d=v.sub[0].startsWith('無囊')?'無囊':'有囊';
      return `<button${x?' class="bx"':''} data-go="${c}" data-id="${i.id}"><span><b>${t}</b>${d}</span><strong class="${cls(v)}">${v.big}</strong>${sub.slice(0,2).map(x=>`<small>${x.replace('：',' ')}</small>`).join('')}${v.cap?'<em>已達上限</em>':''}</button>`;}).join('')}</div>`;
}
/* ---------- 小工具 ---------- */
const pick=(t,g,opts,c)=>`<div class="pick ${c||''}">${opts.map(([v,l])=>`<button data-pick="${t}" data-g="${g}" data-v="${v}" aria-pressed="${S.tool[t][g]===v}">${l}</button>`).join('')}</div>`;
const pts=(t,g,opts,c)=>pick(t,g,opts.map(([v,l])=>[v,`<span class="n">${v}</span>${l}`]),c);
function patOut(){
  const [a,b,c]=S.tool.pat, k=`${a}${b}${c}`;
  return {'000':['尚未點選異常','確認三項都正常後，仍要完成 ABCDE'],'100':['原發性腦功能或代謝問題','驗血糖。想到受虐性腦傷、敗血症、中毒'],'010':['呼吸窘迫','舒適姿勢、給氧、噴霧'],'110':['呼吸衰竭','立刻正壓通氣，準備氣道'],
   '001':['代償性休克','給氧、建立 IV/IO、輸液'],'101':['失償性休克','立刻 IV/IO、20 mL/kg、找出血'],'011':['呼吸窘迫合併休克','同時處理呼吸與循環'],'111':['心肺衰竭','正壓通氣，摸脈搏，準備 CPR']}[k];
}
function burnOut(){
  const t=parseFloat(S.tool.tbsa); if(P.w==null||!(t>0)) return '輸入體重與面積後計算'; if(t>100) return '面積請輸入 1–100';
  const b=burn(P.w,t);
  if(P.w>=30) return '30 kg 以上請用成人燒燙傷輸液策略';
  return `${t<20?'<p>未滿 20%：通常不需要燒燙傷復甦輸液，以下供參考。</p>':''}<strong>${num(round(b.first8,0))} mL/h</strong> 前 8 小時（從受傷起算）<br><strong>${num(round(b.next16,0))} mL/h</strong> 後 16 小時<br>另加維持液 D5LR ${num(round(b.maint,0))} mL/h。24 小時總量 ${num(round(b.total,0))} mL，扣除已給的量。${P.w<10?'未滿 10 kg 用 D5LR。':'用 LR。'}`;
}
function infOut(){
  const [n,d,lo,hi]=INFUS[S.tool.inf], ds=S.tool.dose===''?d:+S.tool.dose, mg=+S.tool.mg, ml=+S.tool.ml;
  if(P.w==null) return '先輸入體重'; if(!(mg>0&&ml>0&&ds>0)) return '輸入藥量與總體積，例如 6 mg 加至 100 mL';
  const c=mg*1000/ml, w=ds>hi?`<br><b>超過 ${n} 的最高劑量 ${hi} mcg/kg/min</b>`:ds<lo?`<br><b>低於常用範圍 ${lo} mcg/kg/min</b>`:'';
  return `<strong>${num(round(infuse(ds,P.w,c),2))} mL/h</strong> = ${num(ds)} mcg/kg/min，濃度 ${num(c)} mcg/mL${w}`;
}
const TOOLS={
 epidil(){const d=P.w==null?null:dose(P,item(S.view==='neo'?'epiN':'epi')),m=epiMix(P),v=d?d.vol:'0.1 mL/kg',n=m&&S.view!=='neo'?m.times:0;
  const c=cells([`<div><span>原液 1 支</span><strong>1 mL</strong><small>1 mg</small></div>`,`<div><span>加 NS</span><strong>＋9 mL</strong><small>共 10 mL</small></div>`,`<div class="go"><span>抽</span><strong${v.length>8?' class="lg"':''}>${v}</strong><small>${d?d.amt:'0.01 mg/kg'}</small></div>`]);
  return `<div data-tool="epidil">${fold('g-mix',`<div class="nm"><b>稀釋 10 倍</b><span>變成 0.1 mg/mL，再抽</span></div>${c}<p class="pre">推完用 NS 沖管。沒稀釋就抽，劑量是 10 倍</p>`,[`每 3–5 分鐘重複${n>1?`，這 10 mL 夠給 ${n} 次`:n===1?'，這 10 mL 剛好 1 次':''}`,...(m&&m.ml<1?['用 1 mL 空針抽，刻度才準']:[]),'空針貼上「Epinephrine 0.1 mg/mL」','過敏性休克打肌肉用原液，不要拿這一筒'],'grp')}</div>`;},
 vitals(){const me=P.ageM==null?null:vitalRow(P.ageM);return `<section class="tool"><b>正常生命徵象</b><div class="scroll"><table><tr><th>年齡<th>心跳<th>呼吸<th>收縮壓</tr>${VITALS.map(v=>`<tr${v===me?' class="me"':''}><td>${v[1]}<td>${v[2]}<td>${v[3]}<td>${v[4]}</tr>`).join('')}</table></div><p class="out">${P.ageM==null?'':`低血壓下限 ${sbpMin(P.ageM)} mmHg。${P.ageSrc==='est'?`依推估年齡 ${yearsText(P.ageM)}。`:''}`}</p></section>`;},
 pat(){const o=patOut(),r=[['外觀','肌張力、互動、安撫、眼神、哭聲'],['呼吸','異常姿勢、凹陷、鼻翼、雜音'],['皮膚循環','蒼白、大理石斑、發紺']];
  return `<section class="tool"><b>兒童評估三角，點選異常項目</b><div class="pick">${r.map((x,g)=>`<button data-tog="${g}" aria-pressed="${!!S.tool.pat[g]}"><b>${x[0]}${S.tool.pat[g]?' 異常':''}</b><br>${x[1]}</button>`).join('')}</div><p class="out" id="patout" aria-live="polite"><strong class="tx">${o[0]}</strong><br>${o[1]}</p></section>`;},
 gcs(){const inf=P.ageM!=null&&P.ageM<24,g=S.tool.gcs,sum=g.every(Boolean)?g[0]+g[1]+g[2]:null;
  return `<section class="tool"><b>兒童昏迷指數，${inf?'2 歲以下版':'2 歲以上版'}</b><div class="lg">睜眼 E</div>${pts('gcs',0,[[4,'自動睜眼'],[3,'對聲音'],[2,'對痛'],[1,'無']],'c2')}
  <div class="lg">語言 V</div>${pts('gcs',1,inf?[[5,'咿呀、微笑'],[4,'哭鬧可安撫'],[3,'對痛才哭'],[2,'對痛呻吟'],[1,'無']]:[[5,'對答清楚'],[4,'答非所問'],[3,'用字不當'],[2,'只有聲音'],[1,'無']],'c2')}
  <div class="lg">動作 M</div>${pts('gcs',2,inf?[[6,'自發動作正常'],[5,'碰觸會縮'],[4,'對痛會縮'],[3,'異常屈曲'],[2,'伸直'],[1,'無']]:[[6,'聽指令'],[5,'定位痛處'],[4,'對痛縮回'],[3,'異常屈曲'],[2,'伸直'],[1,'無']],'c2')}
  <p class="out" aria-live="polite">${sum?`<strong>${sum} 分</strong> E${g[0]}V${g[1]}M${g[2]}，${sum<=8?'需要氣道支持':sum<=12?'非輕度腦傷':'持續觀察變化'}`:'三項都選後顯示總分'}</p></section>`;},
 jump(){return `<section class="tool"><b>JumpSTART 大量傷患檢傷，未滿 8 歲</b><ol class="st"><li>能走路：綠</li><li>沒有呼吸：打開呼吸道。恢復呼吸：紅</li><li>仍無呼吸：摸不到脈搏為黑；有脈搏給 5 口氣，恢復為紅，沒恢復為黑</li><li>呼吸低於 15、高於 45 或不規則：紅</li><li>摸不到周邊脈搏：紅</li><li>對痛反應異常或無反應：紅。清醒、對聲音或對痛反應適當：黃</li></ol></section>`;},
 burn(){return `<section class="tool"><b>燒燙傷輸液，未滿 30 kg</b><div class="fld"><label>二度以上面積 %TBSA<input id="tbsa" data-t="tbsa" inputmode="decimal" autocomplete="off" value="${esc(S.tool.tbsa)}" placeholder="例 25"></label></div><p class="out" id="burnout" aria-live="polite">${burnOut()}</p><p class="how">3 mL × kg × %TBSA，一半在前 8 小時</p></section>`;},
 infusion(){const f=INFUS[S.tool.inf];return `<section class="tool"><b>輸注換算，任何泡法</b><div class="fld"><label>藥物<select id="inf" data-t="inf">${INFUS.map((x,i)=>`<option value="${i}"${i===S.tool.inf?' selected':''}>${x[0]}</option>`).join('')}</select></label><label>mcg/kg/min<input id="infd" data-t="dose" inputmode="decimal" autocomplete="off" value="${esc(S.tool.dose)}" placeholder="${f[1]}"></label></div><div class="fld"><label>藥量 mg<input id="infmg" data-t="mg" inputmode="decimal" autocomplete="off" value="${esc(S.tool.mg)}"></label><label>總體積 mL<input id="infml" data-t="ml" inputmode="decimal" autocomplete="off" value="${esc(S.tool.ml)}"></label></div><p class="out" id="infout" aria-live="polite">${infOut()}</p></section>`;},
 neo(){const w=P.w,t=[[1,'2.5','5.5–6.5'],[2,'3.0','7.0–8.0'],[3,'3.5','8.0–8.5'],[99,'3.5–4.0','8.5–9.0']],me=w==null||w>6?null:t.find(r=>w<r[0]);
  return `<section class="tool"><b>氣管內管與深度</b><div class="scroll"><table><tr><th>體重<th>管徑 mm<th>唇邊深度 cm</tr>${t.map((r,i)=>`<tr${r===me?' class="me"':''}><td>${['未滿 1 kg','1–2 kg','2–3 kg','3 kg 以上'][i]}<td>${r[1]}<td>${r[2]}</tr>`).join('')}</table></div>${me?`<p class="out">${num(w)} kg：唇邊 ${num(neoDepth(w))} cm</p>`:''}</section>
  <section class="tool"><b>出生後目標 SpO₂，量右手</b><div class="scroll"><table><tr>${['2 分','3 分','4 分','5 分','10 分'].map(x=>`<th>${x}`).join('')}</tr><tr>${['65–70','70–75','75–80','80–85','85–95'].map(x=>`<td>${x}%`).join('')}</tr></table></div></section>`;},
 apgar(){const q=[['膚色',['全身紫','四肢紫','粉紅']],['心跳',['無','低於 100','100 以上']],['反射',['無','皺眉','哭、咳']],['肌張力',['軟','稍彎曲','活動好']],['呼吸',['無','慢、不規則','哭聲大']]],a=S.tool.apgar,ok=a.every(x=>x>=0);
  return `<section class="tool"><b>Apgar</b>${q.map((x,g)=>`<div class="lg">${x[0]}</div>${pts('apgar',g,x[1].map((l,v)=>[v,l]),'c3')}`).join('')}<p class="out" aria-live="polite">${ok?`<strong>${a.reduce((x,y)=>x+y)} 分</strong>`:'五項都選後顯示總分'}　出生 1 與 5 分鐘評估；5 分鐘低於 7，每 5 分鐘再評到 20 分鐘</p></section>`;},
};
/* ---------- 計時 ---------- */
const C=S.cpr, mmss=t=>{t=Math.max(0,Math.floor(t/1000));return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;};
const clock=t=>{const d=new Date(t);return [d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');};
const last=k=>[...C.log].reverse().find(l=>l.k===k), cnt=k=>C.log.filter(l=>l.k===k).length;
const item=id=>CATS.flatMap(c=>c.items).find(i=>i.id===id);
const dtext=id=>{if(P.w==null)return '未輸入體重';const d=dose(P,item(id));return d.vol?`${d.vol}（${d.amt}）`:d.amt;};
let ac=null,beatT=0,nextBeat=0,wl=null,warned=0;
function tone(f,t,len,g){ if(!ac)return; const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+len); }
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}}
function beat(on){C.beat=on;clearInterval(beatT);if(on){audio();if(!ac)return;nextBeat=ac.currentTime+.05;beatT=setInterval(()=>{while(nextBeat<ac.currentTime+.25){tone(880,nextBeat,.05,.5);nextBeat+=60/110;}},80);}}
const add=(k,t)=>{C.log.push({k,t,at:Date.now()});save();};
function shocks(){const n=cnt('shock')+1;return [n,n===1?'shock1':n===2?'shock2':'shock3'];}
function acts(){
  const run=C.start&&!C.stop, e=last('epi'), dt=e?Date.now()-e.at:0,[n,id]=shocks(),am=cnt('amio');
  const ds=id=>{if(P.w==null)return '未輸入體重';const d=dose(P,item(id));return d.vol?`${d.vol} <small>${d.amt}</small>`:d.amt;};
  return [['epi','Epinephrine',ds('epi'),e?`第 ${cnt('epi')} 劑，${mmss(dt)} 前${dt>=300000?'，該給了':dt>=180000?'，可再給':''}`:'先稀釋，1 支加 NS 9 mL',run&&(dt>=180000)],
   ['shock',`第 ${n} 次去顫`,ds(id),n>1?`上次 ${mmss(Date.now()-last('shock').at)} 前`:'可電擊心律才用'],
   ['rhythm','換手、看心律','','重新計 2 分鐘',run&&Date.now()-C.cyc>=120000],
   ['amio','Amiodarone',am<3?ds(am?'amio2':'amio1'):'已給 3 劑',am?`已給 ${am} 劑`:'第 2 次電擊後'],
   ['line','IV/IO 建立','',''],['air','氣道建立',P.w==null?'':`內管 ${ett(P).cuffed||ett(P).uncuffed} <small>喉罩 ${lma(P.w)[1]} 號</small>`,''],
   ['sugar','驗血糖或給糖',P.w==null?'':(v=>`${v.b} ${v.a}`)(item('sugar').f(P)),''],['rosc','恢復循環 ROSC','','停止計時']];
}
function timerHTML(){
  return `<h2>CPR 計時與紀錄</h2>
  <div class="clk"><p><span>總時間</span><b id="tt">00:00</b></p><p><span>距離換手</span><b id="tc">02:00</b></p><div class="prog"><i id="tp"></i></div></div>
  <div class="ctl"><button class="go" data-cpr="${C.start&&!C.stop?'stop':'start'}">${C.start&&!C.stop?'停止':C.start?'繼續 CPR':'開始 CPR'}</button><button data-cpr="beat" aria-pressed="${C.beat}">${C.beat?'關節拍':'節拍 110'}</button><button data-cpr="undo">復原</button></div>
  <div class="act" id="acts"></div><h3>紀錄</h3><ul class="log" id="log"></ul><div class="fld end"><button data-cpr="copy">複製紀錄</button><button data-cpr="wipe">清除紀錄</button></div><p id="cpmsg" class="how" aria-live="polite"></p>`;
}
const put=(el,h)=>{if(el.innerHTML!==h)el.innerHTML=h;};
// 按鈕元素保持不動，只更新裡面的字；否則按住時剛好重畫，那一下就不會被記錄
function drawActs(){
  const el=$('acts'), a=acts();
  if(!el.children.length) el.innerHTML=a.map(x=>`<button data-act="${x[0]}"><b></b><span class="n"></span><span class="s"></span></button>`).join('');
  a.forEach((x,k)=>{const b=el.children[k];b.classList.toggle('due',!!x[4]);[x[1],x[2],x[3]].forEach((t,m)=>{const c=b.children[m],h=String(t||'');put(c,h);c.hidden=!h;});});
}
function drawLog(){ $('log').innerHTML=C.log.length?[...C.log].reverse().map(l=>`<li><span class="n">${clock(l.at)}</span><span class="n">${mmss(l.at-C.start)}</span><span>${esc(l.t)}</span></li>`).join(''):'<li class="none">按「開始 CPR」後，每次按鍵都會記下時間</li>'; }
function timerUI(){ $('cpr').innerHTML=timerHTML(); drawActs(); drawLog(); tick(); }
function tick(){
  const run=C.start&&!C.stop, el=C.start?(C.stop||Date.now())-C.start:0, left=run?120000-(Date.now()-C.cyc):120000;
  $('tt').textContent=mmss(el);$('tc').textContent=left>=0?mmss(left+999):'換手';$('tc').parentElement.classList.toggle('over',left<0);$('tp').style.width=`${Math.min(100,(1-left/120000)*100)}%`;drawActs();
  $('run').hidden=!run;document.body.classList.toggle('cpr',!!run); if(run)$('run').textContent=`CPR ${mmss(el)}`;
  if(run&&left<=0&&warned!==C.cyc){warned=C.cyc;if(ac)for(let i=0;i<3;i++)tone(1400,ac.currentTime+i*.22,.16,.8);try{navigator.vibrate?.([250,120,250])}catch{}}
  if(P.w!=null&&!staleAsked&&!run&&S.at&&Date.now()-S.at>1800000){staleAsked=true;stale();}
}
async function lock(on){try{if(on)wl=await navigator.wakeLock.request('screen');else{await wl?.release();wl=null}}catch{}}
/* ---------- 畫面 ---------- */
function stale(){ $('stale').innerHTML=`<div class="warn">這筆體重是 ${Math.floor((Date.now()-S.at)/60000)} 分鐘前輸入的，還是同一位病童嗎？<br><button data-stale="y">是，繼續</button><button data-stale="n">清除重填</button></div>`; }
function patient(){
  P=makePatient(S.in);
  const src={weight:'實測體重',height:'身高推估',age:'年齡推估，誤差大'}[P.wSrc], z=P.zone;
  $('say').innerHTML=P.w==null?'不知道體重：量身高，或點色帶':`<b class="n">${num(P.w)} kg</b>　${src}${P.ageSrc==='est'?`，約 ${yearsText(P.ageM)}`:''}`;
  $('msgs').innerHTML=[...P.err,...P.msgs].map(m=>`<p class="warn">${m}</p>`).join('');
  const b=$('kg');b.style.setProperty('--z',z?`var(--${z.id})`:'var(--field)');b.style.setProperty('--zt',z?(DARKTXT[z.id]||'#101418'):'var(--ink)');
  b.innerHTML=P.w==null?'未輸入體重':`<b>${num(P.w)} kg</b><span>${P.wSrc==='weight'?'實測':'推估'}${P.ageM!=null?`，${yearsText(P.ageM)}`:''}</span>`;
  const h=P.wSrc==='height'?P.h:P.w!=null?heightFromWeight(P.w):null, mk=$('mk');
  mk.style.display=h==null?'none':'';if(h!=null)mk.style.left=`${Math.max(0,Math.min(100,tx(h)/10))}%`;
  const r=$('tapein');r.disabled=P.wSrc==='weight';if(h!=null)r.value=Math.round(h);
  if($('acts'))drawActs();
}
let lastV='';
function view(){
  const v=S.view, c=CATS.find(x=>x.id===v), m=$('view'); let h='';
  document.body.classList.toggle('home',v==='home');document.body.classList.toggle('v-timer',v==='timer');
  const op=v===lastV?[...m.querySelectorAll('details[open]')].map(d=>d.dataset.id):[]; lastV=v;
  if(v==='home'||v==='timer') h=tiles();
  else if(v==='find') h=`<input class="find" id="find" type="search" placeholder="藥名、商品名或症狀" autocomplete="off" value="${esc(S.q)}" aria-label="搜尋藥名"><div id="hits"></div>`;
  else h=`<h2>${c.t}</h2>${c.tip?`<p class="tip">${c.tip}</p>`:''}${c.id==='neo'&&P.w>6?`<p class="warn">目前體重 ${num(P.w)} kg，不是剛出生的新生兒。這一頁只適用出生時復甦</p>`:''}<div class="cols">${render(c.items)}</div>`;
  m.innerHTML=h; op.forEach(id=>{const d=m.querySelector(`details[data-id="${CSS.escape(id)}"]`);if(d)d.open=true;});
  if(v==='find')hits();
  document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-current',b.dataset.go===(BOARD.matches&&v==='timer'?'home':v)));
}
function hits(){
  const q=S.q.trim().toLowerCase(), o=$('hits'); if(!q){o.innerHTML='<p class="sub">例如 Bosmin、Keppra、哮吼</p>';return;}
  const f=CATS.map(c=>[c,c.items.filter(i=>(!i.when||i.when(P))&&(i.k==='dose'||i.k==='val')&&[i.n,i.r,i.q,i.note,i.rule].join(' ').toLowerCase().includes(q))]).filter(x=>x[1].length);
  o.innerHTML=f.length?f.map(([c,l])=>`<h3>${c.t}</h3>${l.map(i=>row(i,1)).join('')}`).join(''):'<p class="sub">找不到。試試學名、商品名或症狀</p>';
}
function go(v,push=true){
  if(!['home','timer','find'].includes(v)&&!CATS.some(c=>c.id===v)) v='home';
  S.view=v;save();view(); if(push)try{history.replaceState(null,'','#'+v)}catch{location.hash=v}
  $('view').scrollTop=0; scrollTo(0,BOARD.matches||v==='home'?0:document.querySelector('.pt').offsetHeight);
  const a=document.querySelector(`.strip [data-go="${v}"]`); if(a&&!BOARD.matches){const s=a.parentElement;s.scrollLeft=a.offsetLeft-s.clientWidth/2+a.offsetWidth/2;}
  if(v==='find')$('find').focus({preventScroll:true});
}
const seg=()=>{document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));menu();};
function setIn(k,v){S.in[k]=v;S.at=Date.now();staleAsked=false;$('stale').innerHTML='';patient();save();view();}
function clearPt(){S.in={w:'',h:'',y:'',m:''};S.at=0;Object.assign(S.tool,{pat:[0,0,0],gcs:[0,0,0],apgar:[-1,-1,-1,-1,-1],tbsa:''});for(const k in FIELDS)$(FIELDS[k]).value='';$('stale').innerHTML='';patient();save();view();}
/* ---------- 事件 ---------- */
for(const k in FIELDS)$(FIELDS[k]).addEventListener('input',e=>{const v=e.target.value.replace(/[０-９．]/g,c=>c==='．'?'.':String.fromCharCode(c.charCodeAt(0)-65248)).replace(',','.').replace(/[^\d.]/g,'');if(v!==e.target.value)e.target.value=v;setIn(k,v);});
$('tapein').addEventListener('input',e=>{$('h').value=e.target.value;setIn('h',e.target.value);});
document.addEventListener('input',e=>{
  if(e.target.id==='find'){S.q=e.target.value;save();hits();return;}
  const t=e.target.dataset?.t;if(!t)return;
  if(t==='inf'){S.tool.inf=+e.target.value;S.tool.dose='';$('infd').value='';$('infd').placeholder=INFUS[S.tool.inf][1];}else S.tool[t]=e.target.value;
  save();if(t==='tbsa')$('burnout').innerHTML=burnOut();else $('infout').innerHTML=infOut();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go)return go(d.go);
  if(d.mode){mode=d.mode;try{localStorage.setItem('pedsresus-mode',mode)}catch{}seg();const c=CATS.find(x=>x.id===S.view);if(c&&!c.items.some(i=>i.k!=='h'&&show(i)))return go('home');return view();}
  if(d.th){theme=d.th;try{localStorage.setItem('pedsresus-theme',theme)}catch{}return paint();}
  if(b.id==='fs'){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})}catch{}return;}
  if(b.id==='clear')return clearPt(),$('w').focus();
  if(b.id==='kg'){scrollTo(0,0);return $('w').focus({preventScroll:true});}
  if(d.stale){if(d.stale==='n'){clearPt();$('w').focus();}else{S.at=Date.now();staleAsked=false;$('stale').innerHTML='';save();}return;}
  if(d.tog!=null){S.tool.pat[d.tog]^=1;save();return keep(b);}
  if(d.pick){S.tool[d.pick][d.g]=+d.v;save();return keep(b);}
  if(d.cpr){const c=d.cpr;
    if(c==='start'){audio();if(C.start&&C.log.length&&C.stop){C.stop=0;add('go','繼續 CPR');}else{C.log=[];C.start=Date.now();C.stop=0;add('go',`開始 CPR，${P.w==null?'未輸入體重':`${num(P.w)} kg ${P.wSrc==='weight'?'實測':'推估'}`}`);}C.cyc=Date.now();lock(true);}
    if(c==='stop'){C.stop=Date.now();add('stop','停止計時');beat(false);lock(false);}
    if(c==='beat')beat(!C.beat);
    if(c==='undo'){const l=C.log[C.log.length-1];if(l&&l.k!=='go'){C.log.pop();if(l.k==='stop'||l.k==='rosc')C.stop=0;}}
    if(c==='wipe'){if(!d.sure){d.sure=1;b.textContent='再按一次確定清除';return;}Object.assign(C,{start:0,stop:0,cyc:0,log:[]});beat(false);lock(false);}
    if(c==='copy'){const t=`兒科急救紀錄 ${new Date(C.start||Date.now()).toLocaleDateString('zh-TW')}\n體重 ${P.w==null?'未輸入':`${num(P.w)} kg（${P.wSrc==='weight'?'實測':'推估'}）`}\n`+C.log.map(l=>`${clock(l.at)}  ${mmss(l.at-C.start)}  ${l.t}`).join('\n');
      const ok=()=>$('cpmsg').textContent='已複製，可貼到救護紀錄表或病歷',no=()=>$('cpmsg').textContent='這個瀏覽器不允許複製，請截圖保存';try{navigator.clipboard.writeText(t).then(ok,no)}catch{no()}return;}
    save();return timerUI();}
  if(d.act){if(!C.start||C.stop){audio();if(!C.start){C.log=[];C.start=Date.now();add('go','開始 CPR');}C.stop=0;C.cyc=C.cyc||Date.now();lock(true);}
    const [n,id]=shocks(),am=cnt('amio');
    ({epi:()=>add('epi',`Epinephrine 第 ${cnt('epi')+1} 劑 ${dtext('epi')}`),shock:()=>{add('shock',`第 ${n} 次去顫 ${dtext(id)}`);C.cyc=Date.now();},rhythm:()=>{add('rhythm','換手、檢查心律');C.cyc=Date.now();},
      amio:()=>add('amio',`Amiodarone 第 ${am+1} 劑 ${dtext(am?'amio2':'amio1')}`),line:()=>add('line','建立 IV/IO'),air:()=>add('air','建立氣道'),sugar:()=>add('sugar','驗血糖或給葡萄糖'),
      rosc:()=>{add('rosc','恢復自發性循環 ROSC');C.stop=Date.now();beat(false);lock(false);}})[d.act]();
    save();$('cpr').querySelector('.ctl .go').dataset.cpr===(C.start&&!C.stop?'stop':'start')?(drawActs(),drawLog(),tick()):timerUI();return;}
});
function keep(b){const y=scrollY,my=$('view').scrollTop,s=b.dataset.tog!=null?`[data-tog="${b.dataset.tog}"]`:`[data-pick="${b.dataset.pick}"][data-g="${b.dataset.g}"][data-v="${b.dataset.v}"]`;view();scrollTo(0,y);$('view').scrollTop=my;document.querySelector(s)?.focus({preventScroll:true});}
document.addEventListener('fullscreenchange',()=>{$('fs').textContent=document.fullscreenElement?'離開全螢幕':'全螢幕';});
BOARD.addEventListener?.('change',()=>view());
addEventListener('hashchange',()=>go(location.hash.slice(1),false));
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(C.start&&!C.stop)lock(true);}});
/* ---------- 啟動 ---------- */
const HOT=[['arrest','心跳停止'],['timer','CPR 計時']];
function menu(){ // 這個模式下沒有內容的分類不列
  const mid=CATS.filter(c=>c.id!=='arrest'&&c.id!=='assess'&&c.items.some(i=>i.k!=='h'&&show(i))).map(c=>[c.id,c.t]), even=mid.length%3===0;
  const key=c=>([i,t])=>`<button class="${c}" data-go="${i}">${t}</button>`;
  $('keys').innerHTML=key('bx')(['home','常用'])+HOT.map(key('hot')).join('')+mid.map(key('')).join('')+key(even?'end':'')(['assess','評估檢傷'])+key(even?'end':'full')(['find','搜尋藥物']);
  $('strip').innerHTML=[...mid,['assess','評估檢傷']].map(key('')).join('');
}
function boot(d){
  const s=d&&d.in?d:ss.get();
  if(s&&s.in){S.in=s.in;S.at=s.at||0;S.view=s.view||'home';S.q=s.q||'';Object.assign(S.tool,s.tool);Object.assign(C,s.cpr,{beat:false});}
  for(const k in FIELDS)$(FIELDS[k]).value=S.in[k]||'';
  $('fs').hidden=!document.fullscreenEnabled;
  tape();seg();paint();patient();const h=location.hash.slice(1);if(h)S.view=h;
  if(!['home','timer','find'].includes(S.view)&&!CATS.some(c=>c.id===S.view))S.view='home';
  timerUI();view();setInterval(tick,500);
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(boot):boot(hot?.data);
window.PED={S,makePatient,dose,get P(){return P}};
if(document.querySelector('link[rel=manifest]'))navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
