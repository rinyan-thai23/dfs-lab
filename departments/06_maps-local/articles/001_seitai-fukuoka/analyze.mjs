// 集計して aggregated.json と index.html を作る。data/ は公開しない（.gitignore）。
import fs from 'fs';
const dir=new URL('./data/',import.meta.url).pathname;
const m=new Map();
for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('m_')))for(const x of JSON.parse(fs.readFileSync(dir+f)).tasks[0].result[0].items)if(!m.has(x.place_id))m.set(x.place_id,x);
// 分類は筆者の判断：整体・接骨・鍼灸・マッサージ系だけ残す（エステ、ジム等は除く）
const OK=new Set(['整体','接骨院','指圧・マッサージ','鍼灸院','カイロプラクティック','オステオパス','スポーツ マッサージ セラピスト','マッサージ']);
const S=[...m.values()].filter(x=>OK.has(x.category)&&/福岡市(東|博多|中央|南|西|城南|早良)区/.test(x.address||''));
const sorted=a=>[...a].sort((x,y)=>x-y);
const q=(a,p)=>{a=sorted(a);return a[Math.min(a.length-1,Math.floor(p/100*a.length))]};
const pct=(n,d)=>Math.round(100*n/d);
const votes=S.map(x=>x.rating?.votes_count??0);
const rated=S.filter(x=>x.rating?.value);const rat=rated.map(x=>x.rating.value);
const tot=votes.reduce((a,b)=>a+b,0),top=Math.ceil(S.length*.1);
const topShare=pct([...votes].sort((a,b)=>b-a).slice(0,top).reduce((a,b)=>a+b,0),tot);
const days=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'],dn=['月','火','水','木','金','土','日'];
const H=S.filter(x=>x.work_hours?.timetable);
const open=(x,d,h)=>{const t=x.work_hours.timetable[d];return !!t&&t.some(s=>{const o=s.open.hour+s.open.minute/60;let c=s.close.hour+s.close.minute/60;if(c<=o)c+=24;return h>=o&&h<c})};
const hours=[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22];
const heat=days.map(d=>hours.map(h=>pct(H.filter(x=>open(x,d,h+0.5)).length,H.length)));
const PORTAL=/hotpepper|hpr\.jp|instagram|ekiten|lin\.ee|line\.me|ameblo|facebook|lit\.link|note\.com|rakuten|epark|google|goope|jimdo|peraichi|crayon/;
const wardNames=['博多区','中央区','東区','南区','西区','城南区','早良区'];
const wards=wardNames.map(w=>{const s=S.filter(x=>x.address.includes('福岡市'+w));const hh=s.filter(x=>x.work_hours?.timetable);return{w,n:s.length,med:q(s.map(x=>x.rating?.votes_count??0),50),sunClosed:pct(hh.filter(x=>!x.work_hours.timetable.sunday).length,hh.length)}});
const A={
 source:'Googleマップ検索「整体 福岡市○○区」×7（各上位100件まで）。重複除外・整体系に絞った。',
 stores:S.length,wards,
 votes:{median:q(votes,50),p25:q(votes,25),p75:q(votes,75),p90:q(votes,90),lt10:pct(votes.filter(v=>v<10).length,S.length),ge100:pct(votes.filter(v=>v>=100).length,S.length),top10share:topShare,topN:top},
 rating:{median:q(rat,50),ge48:pct(rat.filter(r=>r>=4.8).length,rat.length),ge45:pct(rat.filter(r=>r>=4.5).length,rat.length),lt4:pct(rat.filter(r=>r<4).length,rat.length),none:S.length-rated.length,
  avgLowVotes:+(rated.filter(x=>x.rating.votes_count<10).reduce((s,x)=>s+x.rating.value,0)/rated.filter(x=>x.rating.votes_count<10).length).toFixed(2),
  avgHighVotes:+(rated.filter(x=>x.rating.votes_count>=100).reduce((s,x)=>s+x.rating.value,0)/rated.filter(x=>x.rating.votes_count>=100).length).toFixed(2)},
 hours:{n:H.length,sunClosed:pct(H.filter(x=>!x.work_hours.timetable.sunday).length,H.length),all7:pct(H.filter(x=>days.every(d=>x.work_hours.timetable[d])).length,H.length),late21:pct(H.filter(x=>days.some(d=>open(x,d,21.5))).length,H.length),morning8:pct(H.filter(x=>days.some(d=>open(x,d,8.5))).length,H.length),heat},
 web:{claimed:pct(S.filter(x=>x.is_claimed===true).length,S.length),noUrl:pct(S.filter(x=>!x.url).length,S.length),portalOrSns:pct(S.filter(x=>x.url&&PORTAL.test(x.url)).length,S.length),photosMedian:q(S.map(x=>x.total_photos??0),50)},
 pv:Array.from({length:101},(_,i)=>q(votes,i)),pr:Array.from({length:101},(_,i)=>q(rat,i))
};
fs.writeFileSync(new URL('./aggregated.json',import.meta.url).pathname,JSON.stringify(A));
console.log(JSON.stringify({...A,heat:undefined,pv:undefined,pr:undefined,hours:{...A.hours,heat:undefined}},null,1));
console.log(heat.map((r,i)=>dn[i]+' '+r.join(' ')).join('\n'));
