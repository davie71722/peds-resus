// 計算核心：只做數學與格式化，不含任何畫面。
// 身高推估體重：45–110 cm 為 WHO weight-for-length 男女中位數平均；
// 115–120 cm 為 WHO weight-for-height；125 cm 以上為 CDC 該身高對應年齡之 BMI 中位數 × 身高²。
const HW = [[45,2.45],[50,3.34],[55,4.55],[60,5.93],[65,7.17],[70,8.29],[75,9.33],[80,10.3],[85,11.4],[90,12.6],[95,13.8],[100,15.1],[105,16.6],[110,18.3],[115,20.3],[120,22.4],[125,24.4],[130,27.0],[135,29.9],[140,33.2],[145,36.7],[150,40.3],[155,44.2],[160,48.7]];
// 年齡推估體重：5B p1 體重估算法（出生 3、4 月 6、1 歲 9–10、2.5 歲 12、5 歲 18、10 歲 30 kg），10 歲以上用 2×年齡+10。
const AW = [[0,3],[4,6],[12,9.5],[30,12],[60,18],[120,30],[216,46]];
// 色帶依體重分區（Broselow-Luten 2017 體重區間）
const ZONES = [
  {id:'grey',  t:'灰',lo:3, hi:5},  {id:'pink',  t:'粉紅',lo:6, hi:7}, {id:'red',   t:'紅',lo:8, hi:9},
  {id:'purple',t:'紫',lo:10,hi:11}, {id:'yellow',t:'黃',lo:12,hi:14},  {id:'white', t:'白',lo:15,hi:18},
  {id:'blue',  t:'藍',lo:19,hi:23}, {id:'orange',t:'橘',lo:24,hi:29},  {id:'green', t:'綠',lo:30,hi:36}];

function interp(tab, x, inv){
  const i = inv?1:0, j = inv?0:1;
  if (x <= tab[0][i]) return tab[0][j];
  for (let k=1;k<tab.length;k++) if (x <= tab[k][i]) {
    const a=tab[k-1], b=tab[k]; return a[j]+(b[j]-a[j])*(x-a[i])/(b[i]-a[i]);
  }
  return tab[tab.length-1][j];
}
const weightFromHeight = h => interp(HW,h);
const heightFromWeight = w => interp(HW,w,true);
const weightFromAge = m => interp(AW,m);
const ageFromWeight = w => interp(AW,w,true);
const zoneOf = w => { const r=Math.round(w); return ZONES.find(z=>r>=z.lo&&r<=z.hi)||null; };

function round(v,d){ const f=10**d; return Math.round(v*f+1e-9)/f; }
function commas(s){ const [a,b]=String(s).split('.'); return a.replace(/\B(?=(\d{3})+$)/g,',')+(b?'.'+b:''); }
// 一般劑量：不留尾端 0，小於 1 一定有前導 0
function num(v){ const a=Math.abs(v); return commas(round(v, a<0.1?3 : a<10?2 : a<100?1 : 0)); }
// 體積：對應針筒刻度（1 mL 針筒 0.01、3–10 mL 針筒 0.1–0.2）
function vol(v){ const a=Math.abs(v); return commas(round(v, a<1?2 : a<10?1 : 0)); }
const joule = v => commas(round(v, v<10?1:0));

// 由輸入（可缺）組成病童物件。優先序：實測體重 > 身高推估 > 年齡推估
function makePatient({w,h,y,m}={}){
  const has = v => v!=null && v!=='' && isFinite(+v);
  const p = {w:null,h:has(h)?+h:null,ageM:null,wSrc:null,ageSrc:null,msgs:[],err:[]};
  if (has(y)||has(m)) { p.ageM=(has(y)?+y*12:0)+(has(m)?+m:0); p.ageSrc='given'; }
  if (p.ageM!=null && (p.ageM<0||p.ageM>216)) { p.err.push('年齡請輸入 0–18 歲'); p.ageM=null; p.ageSrc=null; }
  if (p.h!=null && (p.h<45||p.h>160)) { if(!has(w)) p.err.push('身高推估只適用 45–160 cm，請直接輸入體重'); p.h=null; }
  if (has(w)) {
    if (+w>=0.5 && +w<=150) { p.w=+w; p.wSrc='weight'; } else p.err.push('體重請輸入 0.5–150 kg');
  } else if (p.h!=null) { p.w=round(weightFromHeight(p.h),1); p.wSrc='height'; }
  else if (p.ageM!=null) { p.w=round(weightFromAge(p.ageM),1); p.wSrc='age'; }
  if (p.w!=null && p.ageM==null) { p.ageM=p.h!=null?ageFromWeight(weightFromHeight(p.h)):ageFromWeight(p.w); p.ageSrc='est'; }
  if (p.w!=null && p.ageSrc==='given' && p.wSrc==='weight') {
    const r=p.w/weightFromAge(p.ageM);
    if (r<0.55||r>1.9) p.msgs.push(`體重 ${num(p.w)} kg 與年齡差距很大，請確認輸入（此年齡約 ${num(weightFromAge(p.ageM))} kg）`);
  }
  if (p.w!=null && p.h!=null && p.wSrc==='weight') {
    const e=weightFromHeight(p.h), r=p.w/e;
    if (r<0.6||r>1.6) p.msgs.push(`體重 ${num(p.w)} kg 與身高差距很大，請確認輸入（此身高約 ${num(e)} kg）`);
  }
  if (p.wSrc==='height'&&p.h>145) p.msgs.push('身高超過 145 cm，推估誤差大，請盡快取得實際體重');
  if (p.w!=null&&p.w>50) p.msgs.push('超過 50 kg：沒有標示上限的藥物請核對成人劑量');
  p.zone = p.w!=null?zoneOf(p.w):null;
  return p;
}
const yearsText = m => m<1?'新生兒':m<24?`${Math.floor(m)} 個月`:`${Math.floor(m/12)} 歲`;
const isNeo = p => p.ageM!=null&&p.ageM<1;
const isInfant = p => p.ageM!=null&&p.ageM<12;

// 依體重劑量。per 為數字或 [低,高]；max 單次上限；conc 為每 mL 含量，或 [[含量,標示],…]
function dose(p, o){
  const per=[].concat(o.per), max=o.max??Infinity;
  const perT=per.map(num).join('–');
  const rule=`${perT} ${o.u}/kg`+(max<Infinity?`，單次上限 ${num(max)} ${o.u}${o.adult?'（成人量）':''}`:'');
  const concs=o.conc==null?[]:Array.isArray(o.conc)?o.conc:[[o.conc,o.cl]];
  if (p.w==null) {
    return {rule, amt:`${perT} ${o.u}/kg`, vol:concs.length===1?`${per.map(x=>vol3(x/concs[0][0])).join('–')} mL/kg`:null, vols:[], capped:false, raw:null};
  }
  const raw=per.map(x=>Math.min(x*p.w,max)), capped=per.some(x=>x*p.w>max+1e-9);
  const f=o.u==='J'?joule:num, r=a=>{const s=a.map(f);return s[0]===s[s.length-1]?s[0]:s.join('–');};
  const v=c=>{const s=raw.map(x=>vol(x/c));return s[0]===s[s.length-1]?s[0]:s.join('–');};
  return {rule, amt:`${r(raw)} ${o.u}`, vol:concs.length===1?`${v(concs[0][0])} mL`:null,
          vols:concs.length>1?concs.map(([c,l])=>`${l}：${v(c)} mL`):[], capped, raw};
}
const vol3 = v => String(+v.toPrecision(2));

// 新生兒唇邊深度（APLS 新生兒，依體重），不可用管徑×3
const NEOD=[[.65,5.5],[.85,6],[1.05,6.5],[1.45,7],[1.85,7.5],[2.45,8],[3.15,8.5],[99,9]];
const neoDepth = w => NEOD.find(r=>w<r[0])[1];
const neoTube = w => w<1?'2.5':w<2?'3.0':w<3?'3.5':'3.5–4.0';
// 氣管內管（5B p2）。滿 1 歲用公式（年齡取整數）；1–12 個月有囊取公式 3.5、無囊取 5B 表；新生兒依體重查表、無囊
function ett(p){
  if (p.ageM==null) return null;
  if (p.ageM<1) { const w=p.w??3.3, t=neoTube(w); return {neo:true,cuffed:null,uncuffed:t,depth:num(neoDepth(w))}; }
  if (p.ageM<12) return {cuffed:'3.5',uncuffed:'3.5–4.0',depth:'10.5'};
  const y=Math.floor(p.ageM/12), half=v=>{const f=v*2; return (f%1===0?f:Math.round(v)*2)/2;};   // .25 往下、.75 往上取半號
  const c=half(Math.min(3.5+y/4,8)), u=half(Math.min(4+y/4,8));
  return {cuffed:c.toFixed(1),uncuffed:u.toFixed(1),depth:num(c*3)};
}
const midEms = w => w<13?null:w<40?2.5:5;                             // 院前 Midazolam IM，竹縣手冊 M7
// 5B p2 管徑表：[起始月齡, 標籤, ETT, 葉片, 胸管, OG/NG, 導尿管]
const TUBES=[[0,'新生兒','3.0–4.0','1','12–18','8','6'],[3,'6 個月','3.5–4.0','1','14–22','10','8'],[12,'1–2 歲','4.5','2','16–26','12','10'],
 [36,'3–4 歲','5.0','2','18–30','14','12'],[60,'5 歲','5.5','2','18–30','14','12'],[72,'6 歲','5.5 有囊','2','18–30','14','12'],[84,'7 歲','6.0 有囊','2','18–30','14','12'],
 [96,'8 歲','6.0 有囊','2','20–34','16','14'],[108,'9–10 歲','6.5 有囊','3','20–34','16','14'],[132,'11–18 歲','7.0–8.0 有囊','3','20–38','16–18','14']];
const tubeRow = m => { let r=TUBES[0]; for(const t of TUBES) if(m>=t[0]) r=t; return r; };
// APLS 呼吸道教材 LMA 表：[上限kg, 號, 充氣 mL]
const LMA=[[5,'1',4],[10,'1.5',7],[20,'2',10],[30,'2.5',14],[50,'3',20],[70,'4',30],[999,'5',40]];
const lma = w => LMA.find(r=>w<r[0]);
const IGEL=[['1',2,5],['1.5',5,12],['2',10,25],['2.5',25,35],['3',30,60],['4',50,90],['5',90,999]];
const igel = w => IGEL.filter(r=>w>=r[1]&&w<=r[2]).map(r=>r[0]);
// 5B p1 生命徵象：[起始月齡, 標籤, HR, RR, SBP]
const VITALS=[[0,'0–3 個月','100–150','35–55','65–85'],[3,'3–6 個月','90–120','30–45','70–90'],[6,'6–12 個月','80–120','25–40','80–100'],[12,'1–3 歲','70–110','20–30','90–105'],
 [36,'3–6 歲','65–110','20–25','95–110'],[72,'6–12 歲','60–95','14–22','100–120'],[144,'12 歲以上','55–85','12–18','110–135']];
const vitalRow = m => { let r=VITALS[0]; for(const t of VITALS) if(m>=t[0]) r=t; return r; };
// 低血壓下限：1–10 歲為 5B p1；新生兒 60、嬰兒 70、10 歲以上 90 為 APLS 技術與 TECC
const sbpMin = m => m<1?60:m<12?70:m<120?70+2*Math.floor(m/12):90;
const maint = w => w<=10?4*w:w<=20?40+2*(w-10):60+(w-20);            // 4-2-1，mL/h
const bloodPerKg = p => p.ageM<12?80:p.ageM<36?75:70;                 // 小兒創傷 2026.08
const infuse = (mcgKgMin,w,mcgPerMl) => mcgKgMin*w*60/mcgPerMl;       // mL/h
function glucose(p){ const m=p.ageM; if(m<1) return ['D10W',2,0.1]; if(m<12) return ['D10W',5,0.1]; if(m<144) return ['D25W',2,0.25]; return ['D50W',1,0.5]; }
function burn(w,tbsa){ const t=3*w*tbsa; return {total:t, first8:t/2/8, next16:t/2/16, maint:maint(w)}; }
