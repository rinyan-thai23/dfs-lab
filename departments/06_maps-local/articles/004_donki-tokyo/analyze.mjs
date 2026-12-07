import fs from 'fs';
const base=new URL('./',import.meta.url).pathname;
const R=JSON.parse(fs.readFileSync(base+'data/review_tags.json')),S=JSON.parse(fs.readFileSync(base+'data/stores.json'));
const W=R.filter(r=>r.hasText),p=(n,d)=>Math.round(100*n/d);
const ward=S.map(x=>(x.address.match(/東京都(.+?[区市町村])/)||[])[1]);
const TH=[...new Set(W.flatMap(r=>r.themes))];
const themes=Object.fromEntries(TH.map(t=>[t,W.filter(r=>r.themes.includes(t)).length]));
const grp=w=>w==='新宿区'?'新宿区':w==='台東区'?'台東区':['足立区','大田区','江戸川区','葛飾区','江東区','墨田区','北区','板橋区','練馬区'].includes(w)?'住宅エリア（東・北・西の区）':['千代田区','中央区','港区','渋谷区','文京区','豊島区','品川区','目黒区','世田谷区','中野区','杉並区'].includes(w)?'都心・山手（新宿・台東を除く）':'多摩・その他';
const G={};W.forEach(r=>(G[grp(ward[r.s])]??=[]).push(r));
const areas=Object.entries(G).map(([g,a])=>({g,stores:new Set(a.map(r=>r.s)).size,n:a.length,cong:p(a.filter(r=>r.themes.includes('混雑・レジ待ち')).length,a.length),serv:p(a.filter(r=>r.themes.includes('店員・接客')).length,a.length),tax:p(a.filter(r=>r.themes.includes('免税の手続き')).length,a.length)}));
const fo=W.filter(r=>r.lang!=='ja'&&r.lang!=='?'),ja=W.filter(r=>r.lang==='ja');
const sh=(a,t)=>p(a.filter(r=>r.themes.includes(t)).length,a.length);
const bs={};W.forEach(r=>(bs[r.s]??=[]).push(r));
const per=Object.values(bs).filter(a=>a.length>=15).map(a=>a.filter(r=>r.themes.includes('店員・接客')).length/a.length).sort((a,b)=>a-b);
const votes=S.reduce((s,x)=>s+(x.votes||0),0),low=S.reduce((s,x)=>s+x.low,0);
const lowPer=S.map(x=>x.low/x.votes).sort((a,b)=>a-b);
const A={stores:S.length,reviews:R.length,withText:W.length,themes,areas,
 foreign:{n:fo.length,ja:ja.length,taxFo:sh(fo,'免税の手続き'),taxJa:sh(ja,'免税の手続き'),servFo:sh(fo,'店員・接客'),servJa:sh(ja,'店員・接客'),congFo:sh(fo,'混雑・レジ待ち'),congJa:sh(ja,'混雑・レジ待ち')},
 service:{stores:per.length,min:Math.round(100*per[0]),med:Math.round(100*per[Math.floor(per.length/2)]),max:Math.round(100*per[per.length-1])},
 lowShare:{votes,low,pct:Math.round(1000*low/votes)/10,medianStore:Math.round(1000*lowPer[Math.floor(lowPer.length/2)])/10},
 reply:{n:R.length,own:R.filter(r=>r.own).length},guide:p(R.filter(r=>r.guide).length,R.length),
 recent:p(R.filter(r=>r.ts>='2025').length,R.length),star1:p(R.filter(r=>r.star===1).length,R.length),none:W.filter(r=>!r.themes.length).length};
fs.writeFileSync(base+'aggregated.json',JSON.stringify(A,null,1));console.log(JSON.stringify(A));
