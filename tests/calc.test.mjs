// 期望值由來源劑量手算，不呼叫被測程式推出來
import test from 'node:test'; import assert from 'node:assert/strict'; import vm from 'node:vm'; import {readFileSync} from 'node:fs';
const c=vm.createContext({}); const src=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
vm.runInContext(src('calc.js')+src('data.js')+';globalThis.o={CATS,TILES,SOURCES,makePatient,dose,ett,lma,igel,sbpMin,maint,burn,infuse,epiMix,fent,weightFromHeight,weightFromAge,zoneOf,num,vol,bloodPerKg}',c);
const o=c.o, items=o.CATS.flatMap(k=>k.items), it=id=>items.find(i=>i.id===id);
const D=(id,inp)=>{const d=o.dose(o.makePatient(inp),it(id));return [d.amt,d.vol,d.capped]}, F=(id,inp)=>it(id).f(o.makePatient(inp));
const eq=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);

test('心跳停止 10 kg',()=>{
  eq(D('epi',{w:10}),['0.1 mg','1 mL',false]); eq(D('epiett',{w:10}),['1 mg','1 mL',false]);
  eq(D('shock1',{w:10}),['20 J',null,false]); eq(D('shock2',{w:10}),['40 J',null,false]); eq(D('shock3',{w:10}),['40–100 J',null,false]);
  eq(D('amio1',{w:10}),['50 mg','1 mL',false]); eq(D('lido',{w:10}),['10 mg','0.5 mL',false]); eq(D('bolus',{w:10}),['200 mL',null,false]);
});
test('上限會套用',()=>{
  eq(D('epi',{w:120}),['1 mg','10 mL',true]); eq(D('epiIM',{w:40}),['0.3 mg','0.3 mL',true]); eq(D('amio1',{w:80}),['300 mg','6 mL',true]);
  eq(D('amio2',{w:40}),['150 mg','3 mL',true]); eq(D('ade1',{w:70}),['6 mg','2 mL',true]); eq(D('ade2',{w:70}),['12 mg','4 mL',true]);
  eq(D('atrB',{w:40}),['0.5 mg','0.5 mL',true]); eq(D('lor',{w:50}),['4 mg','2 mL',true]); eq(D('dexC',{w:40}),['16 mg','3.2 mL',true]);
  eq(D('nal',{w:30}),['2 mg',null,true]); eq(D('shock2',{w:60}),['200 J',null,true]); eq(D('kep',{w:60}),['1,800–2,500 mg','18–25 mL',true]);
});
test('過敏、心律、抽搐',()=>{
  eq(D('epiIM',{w:15}),['0.15 mg','0.15 mL',false]); eq(D('ade1',{w:12}),['1.2 mg','0.4 mL',false]); eq(D('ade2',{w:12}),['2.4 mg','0.8 mL',false]);
  eq(D('sync1',{w:12}),['6–12 J',null,false]); eq(D('lor',{w:20}),['2 mg','1 mL',false]);
  const m=o.dose(o.makePatient({w:20}),it('midIM')); assert.equal(m.amt,'3–4 mg'); eq(m.vols,['5 mg/mL：0.6–0.8 mL','2 mg/2 mL：3–4 mL']);
});
test('Midazolam IM：院前竹縣 M7、院內 5B p16，兩邊不混用',()=>{
  // 手冊：≥13 且 <40 kg 2.5 mg；≥40 kg 5 mg；<13 kg 不可給。5 mg/mL
  for(const [w,a,b] of [[13,'0.5 mL','2.5 mg'],[18,'0.5 mL','2.5 mg'],[39.9,'0.5 mL','2.5 mg'],[40,'1 mL','5 mg'],[70,'1 mL','5 mg']]) eq(F('midEms',{w}),{a,b});
  for(const w of [3,10,12.9]) assert.match(F('midEms',{w}).a,/不可給/);
  assert.equal(it('midEms').s,'ems'); assert.equal(it('midIM').s,'ed');
  const m=o.dose(o.makePatient({w:70,y:17}),it('midIM')); assert.equal(m.amt,'10 mg'); assert.equal(m.capped,true);
});
test('CPR Epinephrine 稀釋（5B p95）',()=>{
  // 1 mg 加到 10 mL = 0.1 mg/mL；每公斤 0.01 mg = 0.1 mL
  const m=w=>o.epiMix(o.makePatient({w})); 
  for(const [w,ml,mg,n] of [[3,.3,.03,33],[10,1,.1,10],[12,1.2,.12,8],[20,2,.2,5],[50,5,.5,2],[100,10,1,1],[140,10,1,1]]){const r=m(w);assert.ok(Math.abs(r.ml-ml)<1e-9&&Math.abs(r.mg-mg)<1e-9,w);assert.equal(r.times,n);}
  for(let w=1;w<=150;w++){const d=o.dose(o.makePatient({w}),it('epi'));assert.equal(d.vol,`${o.vol(m(w).ml)} mL`);}
  eq(D('epiN',{w:3,m:0}),['0.03–0.09 mg','0.3–0.9 mL',false]);
});
test('Fentanyl 依年齡（5B p93）',()=>{
  eq(F('fenT',{w:20,y:6}),{a:'0.4–0.8 mL',b:'20–40 mcg',cap:false}); eq(F('fenT',{w:60,y:15}),{a:'0.6–1 mL',b:'30–50 mcg',cap:true}); eq(F('fenT',{w:120,y:17}),{a:'1 mL',b:'50 mcg',cap:true});
});
test('插管用藥與標註一致，內容沒有互相矛盾的說明',()=>{
  const ids=o.CATS.find(c=>c.id==='airway').items.map(i=>i.id); for(const x of ['atrR','sucR','etoR']) assert.ok(!ids.includes(x)); 
  eq(D('lidR',{w:20}),['30 mg','1.5 mL',false]); eq(D('ketR',{w:20}),['20–40 mg','0.4–0.8 mL',false]); eq(D('rocR',{w:20}),['20 mg','2 mL',false]); assert.equal(D('midR',{w:20})[0],'4 mg');
  const all=JSON.stringify(items.map(i=>[i.n,i.r,i.note,i.rule,i.x,i.src])); assert.ok(!/另寫|(?<!病史)不一致|手冊不同|教材上限|5B 未列|5B 仍列/.test(all)); assert.ok(items.every(i=>!i.warn));
});
test('哮吼噴霧依年齡上限',()=>{
  eq(F('croup',{w:4}),{a:'2 mL',b:'2 mg',cap:false}); eq(F('croup',{w:14,y:3}),{a:'2.5 mL',b:'2.5 mg',cap:true}); eq(F('croup',{w:16,y:4}),{a:'5 mL',b:'5 mg',cap:true});
});
test('葡萄糖依年齡，換算都落在來源劑量',()=>{
  eq(F('sugar',{w:3,m:0}),{a:'6 mL',b:'D10W'}); eq(F('sugar',{w:8,m:8}),{a:'40 mL',b:'D10W'}); eq(F('sugar',{w:12,y:2}),{a:'24 mL',b:'D25W'}); eq(F('sugar',{w:50,y:14}),{a:'50 mL',b:'D50W'});
});
test('氣管內管',()=>{
  const e=q=>{const r=o.ett(o.makePatient(q));return [r.cuffed,r.uncuffed,r.depth]};
  eq(e({y:2}),['4.0','4.5','12']); eq(e({y:4}),['4.5','5.0','13.5']); eq(e({y:6}),['5.0','5.5','15']); eq(e({y:8}),['5.5','6.0','16.5']); eq(e({y:10}),['6.0','6.5','18']);
  eq(e({w:3,m:0}),[null,'3.5–4.0','8.5']); eq(e({w:3.5,m:0}),[null,'3.5–4.0','9']); eq(e({w:1.2,m:0}),[null,'3.0','7']); eq(e({w:7,m:6}),['3.5','3.5–4.0','10.5']);
  let prev=0; for(let y=1;y<=17;y++){const v=+e({y})[0];assert.ok(v>=prev&&v<=8);prev=v;}
});
test('喉罩與 i-gel',()=>{
  for(const [w,n] of [[4,'1'],[5,'1.5'],[10,'2'],[20,'2.5'],[30,'3'],[50,'4'],[70,'5']]) assert.equal(o.lma(w)[1],n);
  eq(o.igel(4),['1']); eq(o.igel(11),['1.5','2']); eq(o.igel(20),['2']); eq(o.igel(32),['2.5','3']);
});
test('血壓下限與維持輸液',()=>{
  for(const [m,v] of [[0,60],[6,70],[12,72],[60,80],[119,88],[120,90],[200,90]]) assert.equal(o.sbpMin(m),v);
  assert.equal(o.maint(8),32); assert.equal(o.maint(15),50); assert.equal(o.maint(25),65);
});
test('輸注：泡法與公式互相吻合',()=>{
  assert.equal(o.infuse(5,16,1600),3);                                   // Dopamine 預混液
  const w=12, mg=.6*w; assert.ok(Math.abs(o.infuse(.1,w,mg*1000/100)-1)<1e-9);  // 0.6×BW → 1 mL/h = 0.1
  assert.ok(Math.abs(o.infuse(1,w,6*w*1000/100)-1)<1e-9);                 // 6×BW → 1 mL/h = 1
  assert.equal(F('epiI',{w:12}).a,'7.2 mg 加至 100 mL'); assert.match(F('epiI',{w:45}).a,/成人/);
});
test('燒燙傷 20 kg 30%',()=>{const b=o.burn(20,30);assert.equal(b.total,1800);assert.equal(b.first8,112.5);assert.equal(b.next16,56.25);assert.equal(b.maint,60);});
test('創傷輸液',()=>{eq(D('bolT',{w:19}),['380 mL',null,false]);});
test('推估體重',()=>{
  for(const [h,lo,hi] of [[50,3,4],[60,5.5,6.5],[75,8.8,9.8],[90,12,13.2],[100,14.5,16],[110,17.5,19],[120,21.5,23],[140,31,35]]){const w=o.weightFromHeight(h);assert.ok(w>=lo&&w<=hi,`${h} ${w}`);}
  let p=0;for(let h=45;h<=160;h++){const w=o.weightFromHeight(h);assert.ok(w>p);p=w;}
  assert.equal(o.weightFromAge(4),6); assert.equal(o.weightFromAge(30),12); assert.equal(o.weightFromAge(60),18); assert.equal(o.weightFromAge(120),30); assert.equal(o.weightFromAge(144),34);
});
test('輸入優先序與防呆',()=>{
  assert.equal(o.makePatient({w:12,h:60}).w,12); assert.equal(o.makePatient({h:90,y:9}).wSrc,'height'); assert.equal(o.makePatient({w:'0'}).w,null); assert.equal(o.makePatient({w:300}).w,null);
  assert.ok(o.makePatient({w:5,y:5}).msgs.length); assert.ok(o.makePatient({w:30,h:80}).msgs.length); assert.equal(o.makePatient({w:18,y:5}).msgs.length,0);
  assert.equal(o.makePatient({h:40}).w,null); assert.equal(o.makePatient({}).w,null);
});
test('數字格式：沒有尾端 0、有前導 0',()=>{eq([o.num(1),o.num(.5),o.num(1.5),o.num(.035),o.num(1500),o.vol(.05),o.vol(1.26),o.vol(12.6)],['1','0.5','1.5','0.035','1,500','0.05','1.3','13']);});
test('每一列都有出處，0.5–150 kg 都不出錯',()=>{
  for(const i of items) if(['dose','val','note'].includes(i.k)) assert.ok(i.src,i.id||i.n);
  for(const q of [{},{w:.5,m:0},{w:3},{w:9},{h:73},{h:118},{y:3},{w:33},{w:60},{w:150,y:17}]){const p=o.makePatient(q);for(const i of items){const s=i.k==='dose'?JSON.stringify(o.dose(p,i)):i.k==='val'?JSON.stringify(i.f(p)):'';assert.ok(!/NaN|undefined|Infinity/.test(s),`${i.id} ${s}`);}}
  const ids=items.filter(i=>i.id).map(i=>i.id); assert.equal(new Set(ids).size,ids.length); for(const f of o.TILES) assert.ok(ids.includes(f[0])&&o.CATS.some(c=>c.id===f[3]));
  for(const c of o.CATS) for(const g of c.items.filter(i=>i.k==='grp')) for(const [i] of g.m) assert.ok(c.items.some(x=>x.id===i));
});
