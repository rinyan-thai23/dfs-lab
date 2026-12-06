// 駅の周り800m・10業種で「自分のサイトを持たない店」の割合を集計。個別の店は出さない。
import fs from 'fs';
const dir=new URL('./data/',import.meta.url).pathname;
const R=6371000,c0=[33.5898,130.4207];
const d=(a,b,c,e)=>{const t=x=>x*Math.PI/180;const h=Math.sin(t(c-a)/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(t(e-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
// 分類は筆者の判断
const TRADES={整体:/^(整体|鍼灸院|カイロプラクティック|接骨院|指圧・マッサージ|マッサージスパ)$/,美容室:/美容|ヘアサロン|ヘアー/,歯科医院:/歯科|デンタル/,居酒屋:/居酒屋|酒場|バー|焼き鳥|ダイニング|串|立ち飲み|ビストロ|バル/,カフェ:/カフェ|喫茶|コーヒー|ベーカリー|パン/,ネイルサロン:/ネイル/,学習塾:/塾|予備校|学習|教室|スクール/,不動産:/不動産/,税理士事務所:/税理士|会計|税務|社会保険労務|行政書士|公認会計/,動物病院:/動物|獣医|ペット/};
const PORTAL=/hotpepper|hpr\.jp|instagram|ekiten|lin\.ee|line\.me|ameblo|facebook|lit\.link|linktr|twitter|x\.com|tiktok|rakuten|epark|tabelog|gnavi|retty|google|goo\.ne|note\.com|youtube|reserve|stores\.jp|airrsv|coubic|minimo|rescu|toothpick|haisha|byoin|navitime|mapion|ekiten|jalan|yahoo|hotpepper|beauty\.|bigmama|lit\.link|peraichi\.com\/landing/;
const res={};
for(const t in TRADES){
  const files=fs.readdirSync(dir).filter(f=>f===`m_${t}.json`||(t==='整体'&&f.startsWith('x_')));
  const m=new Map();for(const f of files)for(const x of JSON.parse(fs.readFileSync(dir+f)).tasks[0].result[0].items)m.set(x.place_id,x);
  const all=[...m.values()].filter(x=>x.latitude&&d(...c0,x.latitude,x.longitude)<=800);
  const S=all.filter(x=>TRADES[t].test(x.category||''));
  const noUrl=S.filter(x=>!x.url).length,portal=S.filter(x=>x.url&&PORTAL.test(x.url)).length;
  res[t]={n:S.length,dropped:all.length-S.length,noUrl,portalOnly:portal,own:S.length-noUrl-portal,noOwn:Math.round(100*(noUrl+portal)/S.length),unclaimed:Math.round(100*S.filter(x=>x.is_claimed===false).length/S.length),capped:files.length===1&&JSON.parse(fs.readFileSync(dir+files[0])).tasks[0].result[0].items.length>=100};
}
fs.writeFileSync(new URL('./aggregated.json',import.meta.url).pathname,JSON.stringify(res,null,1));
console.log(Object.entries(res).map(([k,v])=>k+' '+JSON.stringify(v)).join('\n'));
